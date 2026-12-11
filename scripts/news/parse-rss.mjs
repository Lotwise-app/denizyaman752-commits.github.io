/**
 * Minimal RSS 2.0 / Atom parser for headlines only (no full HTML body extraction).
 * Captures a short plain-text description when present (for topic tagging only).
 */

function decodeEntities(s) {
  return String(s || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .trim();
}

function stripHtml(s) {
  return decodeEntities(String(s || "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function tagText(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i");
  const m = block.match(re);
  return m ? decodeEntities(m[1]) : "";
}

function descriptionFromItem(block) {
  const raw =
    tagText(block, "description") ||
    tagText(block, "summary") ||
    tagText(block, "content") ||
    tagText(block, "content:encoded") ||
    "";
  if (!raw) return "";
  // Keep a short plain snippet for tagging — never store full article HTML in news.json.
  return stripHtml(raw).slice(0, 400);
}

function linkFromItem(block) {
  // RSS <link>text</link> or Atom <link href="…"/>
  const textLink = tagText(block, "link");
  if (textLink && /^https?:\/\//i.test(textLink)) return textLink;
  const href = block.match(/<link[^>]*\bhref=["']([^"']+)["'][^>]*\/?>/i);
  if (href && /^https?:\/\//i.test(href[1])) return href[1];
  const guid = tagText(block, "guid");
  if (guid && /^https?:\/\//i.test(guid)) return guid;
  const id = tagText(block, "id");
  if (id && /^https?:\/\//i.test(id)) return id;
  return "";
}

/** Only absolute http(s) URLs without quotes/brackets/whitespace may reach data/news.json. */
export function isSafeLink(url) {
  const s = String(url || "");
  if (!/^https?:\/\/[^\s"'<>]+$/i.test(s)) return false;
  try {
    return /^https?:$/.test(new URL(s).protocol);
  } catch {
    return false;
  }
}

function pubDateFromItem(block) {
  const raw =
    tagText(block, "pubDate") ||
    tagText(block, "published") ||
    tagText(block, "updated") ||
    tagText(block, "dc:date") ||
    "";
  if (!raw) return null;
  const t = Date.parse(raw);
  return Number.isFinite(t) ? new Date(t).toISOString() : null;
}

/**
 * Parse RSS/Atom XML into { title, link, publishedAt, description }[].
 * Never throws on malformed input — returns [].
 */
export function parseFeed(xml) {
  try {
    const text = String(xml || "");
    if (!text.trim()) return [];
    const items = [];
    const itemRe = /<item\b[\s\S]*?<\/item>/gi;
    const entryRe = /<entry\b[\s\S]*?<\/entry>/gi;
    let m;
    while ((m = itemRe.exec(text))) items.push(m[0]);
    while ((m = entryRe.exec(text))) items.push(m[0]);
    const out = [];
    for (const block of items) {
      const title = stripHtml(tagText(block, "title"));
      const link = linkFromItem(block);
      if (!title || !link) continue;
      const description = descriptionFromItem(block);
      out.push({
        title: title.replace(/\s+/g, " ").trim(),
        link: link.trim(),
        publishedAt: pubDateFromItem(block),
        description: description || undefined,
      });
    }
    return out;
  } catch {
    return [];
  }
}

/** Normalize URL for dedupe (strip fragment, trailing slash variance lightly). */
export function normalizeLink(url) {
  try {
    const u = new URL(url);
    u.hash = "";
    let s = u.toString();
    if (s.endsWith("/") && u.pathname !== "/") s = s.slice(0, -1);
    return s;
  } catch {
    return String(url || "").trim();
  }
}
