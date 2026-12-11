#!/usr/bin/env node
/**
 * Strict schema for data/news.json. Feeds are third-party input: the bot writes and
 * commits news.json only when every item passes (fail closed).
 *
 * Usage: node scripts/news/validate-news.mjs [path/to/news.json]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isSafeLink } from "./parse-rss.mjs";

export const LIMITS = { items: 200, title: 300, source: 80, sourceId: 64, link: 2048, topics: 12 };
const LANGS = new Set(["en", "de", "tr", "ar", "es", "ru", "pt"]);
const ID_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;
const TOPIC_RE = /^[a-z0-9_-]{1,32}$/;
const ITEM_KEYS = new Set(["title", "source", "sourceId", "link", "publishedAt", "lang", "topics"]);

/** Plain text only: no tags, no control characters, no angle brackets, bounded length. */
export function cleanText(s, max) {
  return String(s == null ? "" : s)
    .replace(/<[^>]*>/g, " ")
    .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, " ")
    .replace(/</g, "‹")
    .replace(/>/g, "›")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function isIsoDate(s) {
  return typeof s === "string" && s.length <= 40 && /^\d{4}-\d{2}-\d{2}T/.test(s) && Number.isFinite(Date.parse(s));
}

/** Normalised copy of a news item, or null when it cannot be made safe. */
export function sanitizeNewsItem(it) {
  if (!it || typeof it !== "object") return null;
  const link = String(it.link || "").trim();
  if (link.length > LIMITS.link || !isSafeLink(link)) return null;
  const title = cleanText(it.title, LIMITS.title);
  if (!title) return null;
  const sourceId = String(it.sourceId || "");
  if (!ID_RE.test(sourceId)) return null;
  const lang = LANGS.has(it.lang) ? it.lang : "en";
  const topics = (Array.isArray(it.topics) ? it.topics : [])
    .filter((t) => typeof t === "string" && TOPIC_RE.test(t))
    .slice(0, LIMITS.topics);
  return {
    title,
    source: cleanText(it.source, LIMITS.source) || sourceId,
    sourceId,
    link,
    publishedAt: isIsoDate(it.publishedAt) ? it.publishedAt : null,
    lang,
    topics,
  };
}

/** List of problems; empty when the payload is safe to publish. */
export function validateNewsPayload(payload) {
  const errors = [];
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return ["payload is not an object"];
  if (!Array.isArray(payload.items)) return ["items is not an array"];
  if (payload.items.length > LIMITS.items) errors.push(`too many items: ${payload.items.length}`);
  if (payload.count !== payload.items.length) errors.push("count does not match items.length");
  if (!isIsoDate(payload.fetchedAt)) errors.push("fetchedAt is not an ISO date");
  payload.items.forEach((it, i) => {
    const at = `items[${i}]`;
    if (!it || typeof it !== "object" || Array.isArray(it)) { errors.push(`${at}: not an object`); return; }
    for (const k of Object.keys(it)) if (!ITEM_KEYS.has(k)) errors.push(`${at}: unexpected key ${JSON.stringify(k).slice(0, 40)}`);
    const clean = sanitizeNewsItem(it);
    if (!clean) { errors.push(`${at}: unsafe or incomplete (link/title/sourceId)`); return; }
    for (const k of ["title", "source", "link", "lang", "sourceId", "publishedAt"]) {
      if (clean[k] !== it[k]) errors.push(`${at}: ${k} is not clean`);
    }
    if (JSON.stringify(clean.topics) !== JSON.stringify(it.topics)) errors.push(`${at}: topics are not clean`);
  });
  return errors;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const file = process.argv[2] || path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../data/news.json");
  let payload;
  try {
    payload = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    console.error(`news.json unreadable: ${e.message}`);
    process.exit(1);
  }
  const errors = validateNewsPayload(payload);
  if (errors.length) {
    console.error(`news.json REJECTED (${errors.length} problems):`);
    errors.slice(0, 50).forEach((e) => console.error("  " + e));
    process.exit(1);
  }
  console.log(`news.json OK (${payload.items.length} items)`);
}
