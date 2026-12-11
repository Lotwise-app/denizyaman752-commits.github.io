#!/usr/bin/env node
/**
 * Fetch configured RSS feeds → data/news.json (headlines only).
 * Broken/empty feeds are skipped. Fails closed: if the result does not pass
 * validate-news.mjs, nothing is written and the process exits 1.
 *
 * Usage:
 *   node scripts/news/fetch-news.mjs [--dry-run]
 *   node scripts/news/fetch-news.mjs --retag-only
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseFeed, normalizeLink, isSafeLink } from "./parse-rss.mjs";
import { assignTopics } from "./topics.mjs";
import { cleanText, sanitizeNewsItem, validateNewsPayload, LIMITS } from "./validate-news.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../..");
const SOURCES_PATH = path.join(ROOT, "data", "news-sources.json");
const OUT_PATH = path.join(ROOT, "data", "news.json");
const MAX_ITEMS = 100;
const MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000;
const UA = "LotwiseNewsBot/1.0 (+https://lotwise-app.github.io; headlines only)";

/** Drop items older than 14 days (keep undated). */
export function isFreshItem(it, nowMs = Date.now()) {
  if (!it) return false;
  if (!it.publishedAt) return true;
  const t = Date.parse(it.publishedAt);
  if (!Number.isFinite(t)) return true;
  return (nowMs - t) <= MAX_AGE_MS;
}

/** World Gold Council: keep research/articles; skip thank-you / invitation pages. */
export function isAcceptableWgcItem(it) {
  if (!it) return false;
  const link = String(it.link || "").toLowerCase();
  const title = String(it.title || "").trim();
  if (/\/invitations\//.test(link)) return false;
  if (/\/thanks?\b/.test(link) || /thanks?\b/.test(link.split("/").pop() || "")) return false;
  if (/^thank you\b/i.test(title)) return false;
  if (/^danke\b/i.test(title)) return false;
  return true;
}

export function acceptNewsItem(it, nowMs = Date.now()) {
  if (!it || !isSafeLink(it.link) || !sanitizeNewsItem(it)) return false;
  if (!isFreshItem(it, nowMs)) return false;
  if (it.sourceId === "world-gold-council" && !isAcceptableWgcItem(it)) return false;
  // Drop items that got no topic tags after assignTopics (noise / unrelated headlines).
  if (!it.topics || !it.topics.length) return false;
  return true;
}

/** Re-assign topics from title (+ optional description). Never uses source hints. */
export function retagItem(it) {
  if (!it) return it;
  const topics = assignTopics(it.title, it.description || "");
  return { ...it, topics };
}

export function mergeItems(existing, incoming) {
  const map = new Map();
  for (const row of [...existing, ...incoming]) {
    if (!row || !row.link || !row.title) continue;
    const key = normalizeLink(row.link);
    if (!key) continue;
    const prev = map.get(key);
    if (!prev) {
      map.set(key, { ...row, link: key });
      continue;
    }
    // Keep newer publishedAt when both have dates
    const a = prev.publishedAt ? Date.parse(prev.publishedAt) : 0;
    const b = row.publishedAt ? Date.parse(row.publishedAt) : 0;
    if (b >= a) map.set(key, { ...prev, ...row, link: key });
  }
  return [...map.values()].sort((x, y) => {
    const tx = x.publishedAt ? Date.parse(x.publishedAt) : 0;
    const ty = y.publishedAt ? Date.parse(y.publishedAt) : 0;
    return ty - tx;
  });
}

const GOLD_RESERVE = 12;

function isGoldItem(it) {
  if (!it) return false;
  if (it.sourceId === "world-gold-council" || it.sourceId === "kitco-news") return true;
  return Array.isArray(it.topics) && it.topics.indexOf("gold") >= 0;
}

function isPrimaryGoldSource(it) {
  return it && (it.sourceId === "world-gold-council" || it.sourceId === "kitco-news");
}

/** Keep newest items but reserve slots so gold sources are not crowded out by crypto RSS. */
export function selectItems(sorted, max = MAX_ITEMS, goldReserve = GOLD_RESERVE) {
  const list = sorted || [];
  if (list.length <= max) return list.slice();
  const reserve = Math.min(goldReserve, max);
  // Prefer dedicated gold publishers first (even if older than Fed/BBC rows).
  const primary = list.filter(isPrimaryGoldSource);
  const secondary = list.filter((it) => isGoldItem(it) && !isPrimaryGoldSource(it));
  const pickedGold = primary.concat(secondary).slice(0, reserve);
  const goldLinks = new Set(pickedGold.map((x) => x.link));
  const rest = [];
  for (const it of list) {
    if (goldLinks.has(it.link)) continue;
    rest.push(it);
    if (rest.length >= max - pickedGold.length) break;
  }
  return mergeItems([], pickedGold.concat(rest));
}

export function buildItem(raw, source) {
  // Topics from title + RSS description only — never source.topicsHint.
  const description = raw.description ? String(raw.description).slice(0, 400) : "";
  return {
    title: cleanText(raw.title, LIMITS.title),
    source: cleanText(source.name, LIMITS.source),
    sourceId: source.id,
    link: normalizeLink(raw.link),
    publishedAt: raw.publishedAt,
    lang: source.lang,
    topics: assignTopics(raw.title, description),
  };
}

async function fetchText(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { "User-Agent": UA, Accept: "application/rss+xml, application/atom+xml, application/xml, text/xml, */*" },
      redirect: "follow",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(t);
  }
}

export async function collectFromSources(sources, fetchFn = fetchText) {
  const errors = [];
  const incoming = [];
  for (const source of sources) {
    try {
      const xml = await fetchFn(source.url);
      const parsed = parseFeed(xml);
      if (!parsed.length) {
        errors.push({ id: source.id, error: "empty or unparsable feed" });
        continue;
      }
      for (const raw of parsed) incoming.push(buildItem(raw, source));
    } catch (e) {
      errors.push({ id: source.id, error: String(e && e.message ? e.message : e) });
    }
  }
  const nowMs = Date.now();
  const filtered = mergeItems([], incoming.map(sanitizeNewsItem).filter(Boolean)).filter((it) => acceptNewsItem(it, nowMs));
  return { items: selectItems(filtered, MAX_ITEMS), errors };
}

function loadExisting() {
  if (!fs.existsSync(OUT_PATH)) return [];
  try {
    const payload = JSON.parse(fs.readFileSync(OUT_PATH, "utf8"));
    return Array.isArray(payload.items) ? payload.items.map(sanitizeNewsItem).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function writePayload(items) {
  const payload = {
    fetchedAt: new Date().toISOString(),
    count: items.length,
    items: items.map(sanitizeNewsItem),
  };
  const errors = validateNewsPayload(payload);
  if (errors.length) throw new Error("news.json rejected: " + errors.slice(0, 5).join("; "));
  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + "\n");
  return payload;
}

async function main() {
  const dry = process.argv.includes("--dry-run");
  const retagOnly = process.argv.includes("--retag-only");

  if (retagOnly) {
    const existing = loadExisting().map(retagItem).filter((it) => acceptNewsItem(it));
    const items = selectItems(mergeItems([], existing), MAX_ITEMS);
    if (dry) {
      console.log(JSON.stringify({ retagOnly: true, count: items.length }, null, 2));
      return;
    }
    writePayload(items);
    console.log(`Retagged ${items.length} items in data/news.json`);
    return;
  }

  if (!fs.existsSync(SOURCES_PATH)) {
    console.error("Missing", SOURCES_PATH);
    process.exit(1);
  }
  const cfg = JSON.parse(fs.readFileSync(SOURCES_PATH, "utf8"));
  const sources = cfg.sources || [];

  // Retag previously stored headlines so rule changes apply without waiting for RSS.
  const existingRetagged = loadExisting().map(retagItem);

  const { items: fetched, errors } = await collectFromSources(sources);
  for (const err of errors) {
    console.warn(`skip ${err.id}: ${err.error}`);
  }

  const nowMs = Date.now();
  const merged = mergeItems(existingRetagged, fetched)
    .map(retagItem)
    .filter((it) => acceptNewsItem(it, nowMs));
  const items = selectItems(merged, MAX_ITEMS);

  if (dry) {
    console.log(JSON.stringify({ fetchedAt: new Date().toISOString(), count: items.length, errors }, null, 2));
    return;
  }
  writePayload(items);
  console.log(`Wrote ${items.length} items to data/news.json (${errors.length} feed errors skipped)`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((e) => {
    console.error(e);
    // Fail closed: keep the last published news.json and let the workflow stop before commit.
    process.exit(1);
  });
}
