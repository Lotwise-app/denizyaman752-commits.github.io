#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

let failed = 0;
function check(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    failed += 1;
  }
}

const { parseFeed, normalizeLink } = await import(
  pathToFileURL(path.join(ROOT, "scripts/news/parse-rss.mjs")).href
);
const { assignTopics, itemMatchesMarket } = await import(
  pathToFileURL(path.join(ROOT, "scripts/news/topics.mjs")).href
);
const { mergeItems, buildItem, collectFromSources, selectItems, isFreshItem, isAcceptableWgcItem, acceptNewsItem, retagItem } = await import(
  pathToFileURL(path.join(ROOT, "scripts/news/fetch-news.mjs")).href
);

const sampleRss = `<?xml version="1.0"?>
<rss version="2.0"><channel>
<title>Sample</title>
<item>
  <title>Bitcoin ETF sees inflows as Fed holds rates</title>
  <link>https://example.com/a</link>
  <pubDate>Mon, 07 Dec 2026 10:00:00 GMT</pubDate>
</item>
<item>
  <title><![CDATA[Ethereum upgrade and SEC lawsuit update]]></title>
  <link>https://example.com/b/</link>
  <pubDate>Mon, 07 Dec 2026 11:00:00 GMT</pubDate>
</item>
<item>
  <title>Dogecoin memecoin rally</title>
  <guid>https://example.com/c</guid>
  <pubDate>not-a-date</pubDate>
</item>
</channel></rss>`;

const parsed = parseFeed(sampleRss);
check(parsed.length === 3, "parse 3 items");
check(parsed[0].title.includes("Bitcoin"), "title 0");
check(parsed[0].link === "https://example.com/a", "link 0");
check(parsed[0].publishedAt && parsed[0].publishedAt.startsWith("2026-12-07"), "pubDate");
check(parsed[1].title.includes("Ethereum"), "cdata title");
check(parsed[2].link === "https://example.com/c", "guid link");
check(parsed[2].publishedAt == null, "bad date → null");

check(parseFeed("").length === 0, "empty feed");
check(parseFeed("<html>not xml").length === 0, "broken feed");
check(parseFeed("<<<").length === 0, "garbage feed");

const atom = `<?xml version="1.0"?><feed xmlns="http://www.w3.org/2005/Atom">
<entry><title>Gold jumps on inflation data</title>
<link href="https://example.com/gold"/>
<updated>2026-12-07T12:00:00Z</updated></entry></feed>`;
const atomParsed = parseFeed(atom);
check(atomParsed.length === 1 && atomParsed[0].link.includes("gold"), "atom link href");

check(normalizeLink("https://ex.com/a/#x") === "https://ex.com/a", "normalize hash");
check(normalizeLink("https://ex.com/a/") === "https://ex.com/a", "normalize slash");

check(assignTopics("Bitcoin hits ATH").includes("btc"), "topic btc");
check(assignTopics("ETH staking yields").includes("eth"), "topic eth");
check(assignTopics("PEPE and DOGE surge").includes("memecoins"), "topic meme");
check(assignTopics("Solana and XRP rebound").includes("altcoins"), "topic alts");
check(assignTopics("Gold price after CPI").includes("gold"), "topic gold");
check(assignTopics("Gold price after CPI").includes("macro"), "topic macro");
check(assignTopics("SEC sues exchange after hack").includes("regulation"), "topic regulation");
check(assignTopics("SEC sues exchange after hack").includes("exchanges"), "topic exchanges");
check(assignTopics("Dollar softens ahead of Fed").includes("macro"), "topic dollar macro");
check(assignTopics("Silver jumps as XAG/USD rallies").includes("silver"), "topic silver");
check(!assignTopics("Silver jumps as XAG/USD rallies").includes("gold"), "silver not auto-gold");
check(assignTopics("Gümüş rekor kırdı").includes("silver"), "TR gümüş is silver");

const btcDump = { title: "Smarter Web sells 805 BTC", topics: assignTopics("Smarter Web sells 805 BTC"), lang: "en" };
check(btcDump.topics.includes("btc"), "btc dump tagged btc");
check(!itemMatchesMarket(btcDump, "XAU"), "BTC dump must not appear on gold");
check(!itemMatchesMarket(btcDump, "XAG"), "BTC dump must not appear on silver");
check(itemMatchesMarket(btcDump, "BTC"), "BTC dump ok on BTC card");

const goldOnly = { topics: ["gold"], lang: "en" };
check(itemMatchesMarket(goldOnly, "XAU"), "gold topic on gold card");
check(!itemMatchesMarket(goldOnly, "XAG"), "gold topic not on silver card");
const silverOnly = { topics: ["silver"], lang: "en" };
check(itemMatchesMarket(silverOnly, "XAG"), "silver topic on silver card");
check(!itemMatchesMarket(silverOnly, "XAU"), "silver topic not on gold card");
const macroCrypto = { topics: ["macro", "btc"], lang: "en" };
check(!itemMatchesMarket(macroCrypto, "XAU"), "macro+btc excluded from gold");
const macroOnly = { topics: ["macro"], lang: "en" };
check(!itemMatchesMarket(macroOnly, "XAU"), "macro-only not on gold");
check(!itemMatchesMarket(macroOnly, "XAG"), "macro-only not on silver");
check(itemMatchesMarket({ topics: ["eth"] }, "ETH"), "eth on eth card");
check(!itemMatchesMarket({ topics: ["btc"] }, "ETH"), "btc not on eth card");

const src = { id: "t", name: "Test", lang: "en", topicsHint: ["btc"] };
const a = buildItem(parsed[0], src);
const dup = buildItem({ ...parsed[0], title: "Bitcoin ETF sees inflows as Fed holds rates (update)" }, src);
const merged = mergeItems([a], [dup, buildItem(parsed[1], src)]);
check(merged.length === 2, "dedupe by link");
check(merged[0].link.includes("example.com"), "merged link");

const brokenSources = [
  { id: "bad", name: "Bad", lang: "en", url: "https://invalid.example" },
  { id: "ok", name: "Ok", lang: "en", url: "https://ok.example" },
];
const { items, errors } = await collectFromSources(brokenSources, async (url) => {
  if (url.includes("invalid")) throw new Error("network fail");
  if (url.includes("ok")) return sampleRss;
  return "";
});
check(errors.some((e) => e.id === "bad"), "broken feed recorded");
check(items.length >= 1, "good feed still collected");
check(items.every((it) => it.title && it.link && it.source && it.lang), "item shape");

const sourcesFile = path.join(ROOT, "data", "news-sources.json");
check(fs.existsSync(sourcesFile), "news-sources.json present");
const cfg = JSON.parse(fs.readFileSync(sourcesFile, "utf8"));
check(Array.isArray(cfg.sources) && cfg.sources.length >= 8, "enough sources");
check(cfg.notes.some((n) => /Kitco/i.test(n)), "Kitco status documented");
check(cfg.sources.some((s) => s.id === "kitco-news"), "Kitco source entry present");
check(cfg.sources.some((s) => /kitco\.com/i.test(s.url)), "Kitco URL present");
check(cfg.sources.some((s) => s.id === "world-gold-council"), "World Gold Council source present");
check(cfg.sources.some((s) => /gold\.org\/rss\.xml/i.test(s.url)), "WGC RSS URL present");
check(!assignTopics("Quarterly update", ["gold", "macro"]).includes("gold"), "topicsHint array ignored");
check(assignTopics("Bitcoin hits ATH", ["gold"]).includes("btc") && !assignTopics("Bitcoin hits ATH", ["gold"]).includes("gold"), "hints ignored; title wins");
check(!assignTopics("fiyatın altında kaldı").includes("gold"), "TR altında is not gold");
check(!assignTopics("altına baskı").includes("gold"), "TR altına is not gold");
check(!assignTopics("Doların altını gördü").includes("gold"), "TR altını idiom is not gold");
check(assignTopics("ons altın rekor").includes("gold"), "TR ons altın is gold");
check(assignTopics("altın fiyatı yükseldi").includes("gold"), "TR bare altın is gold");
check(assignTopics("Goldpreis steigt").includes("gold"), "DE Goldpreis is gold");
check(assignTopics("XAU/USD").includes("gold"), "XAU/USD is gold");
check(assignTopics("XAG futures climb").includes("silver"), "XAG is silver");
{
  const yahooNoise = assignTopics("Most Active Options: key stock movers and ETF flows");
  check(yahooNoise.length === 0, "Yahoo noise title → no topics");
}
{
  const fromDesc = assignTopics("Market wrap", "Silver and XAG bounce after CPI");
  check(fromDesc.includes("silver"), "description can tag silver");
  check(fromDesc.includes("macro"), "description can tag macro");
}
{
  const fork = assignTopics("Tesla merger", ["btc", "eth", "exchanges", "regulation"]);
  check(!fork.includes("btc") && !fork.includes("eth"), "crypto hints ignored without title hits");
  check(fork.length === 0, "ForkLog-style Tesla merger → empty topics");
}
{
  const stale = retagItem({
    title: "Doların altını gördü",
    link: "https://ex.com/tr-altini",
    topics: ["gold"],
    publishedAt: "2026-12-07T12:00:00.000Z",
  });
  check(!stale.topics.includes("gold"), "retagItem drops false-gold TR altını");
  const sil = retagItem({
    title: "Silver ETF inflows surge",
    link: "https://ex.com/sil",
    topics: ["gold"],
    publishedAt: "2026-12-07T12:00:00.000Z",
  });
  check(sil.topics.includes("silver") && !sil.topics.includes("gold"), "retagItem silver not gold");
}
check(cfg.sources.some((s) => s.id === "goldreporter"), "Goldreporter source present");
check(cfg.sources.some((s) => s.id === "investing-commodities"), "Investing commodities source present");
check(cfg.sources.some((s) => s.id === "yahoo-gcf"), "Yahoo GC=F source present");
check(
  !acceptNewsItem({
    title: "Company picnic photos",
    link: "https://ex.com/picnic",
    publishedAt: "2026-12-07T12:00:00.000Z",
    topics: [],
    sourceId: "forklog",
  }, Date.parse("2026-12-07T16:00:00.000Z")),
  "item without topics filtered out"
);

{
  const flood = [];
  for (let i = 0; i < 40; i++) {
    flood.push({
      title: "BTC move " + i,
      link: "https://ex.com/btc-" + i,
      publishedAt: "2026-12-07T12:00:00.000Z",
      topics: ["btc"],
      sourceId: "coindesk",
    });
  }
  flood.push({
    title: "Gold mining update",
    link: "https://www.gold.org/goldhub/research/gold-mining-update",
    publishedAt: "2026-12-01T12:00:00.000Z",
    topics: ["gold"],
    sourceId: "world-gold-council",
  });
  flood.push({
    title: "Thank you",
    link: "https://www.gold.org/invitations/gdt-q3-2026-thanks",
    publishedAt: "2026-12-06T12:00:00.000Z",
    topics: ["gold"],
    sourceId: "world-gold-council",
  });
  for (let i = 0; i < 10; i++) {
    flood.push({
      title: "Fed note " + i,
      link: "https://ex.com/fed-" + i,
      publishedAt: "2026-12-07T15:00:00.000Z",
      topics: ["gold", "macro"],
      sourceId: "fed-monetary",
    });
  }
  const now = Date.parse("2026-12-07T16:00:00.000Z");
  check(isFreshItem({ publishedAt: "2026-12-01T00:00:00.000Z" }, now), "fresh within 14d");
  check(!isFreshItem({ publishedAt: "2026-10-14T00:00:00.000Z" }, now), "stale >14d dropped");
  check(!isAcceptableWgcItem({ title: "Thank you", link: "https://www.gold.org/invitations/x" }), "WGC invitation rejected");
  check(isAcceptableWgcItem({ title: "Gold mining update", link: "https://www.gold.org/goldhub/research/x" }), "WGC research kept");
  check(!acceptNewsItem(flood.find((x) => x.title === "Thank you"), now), "acceptNewsItem drops invitation");
  const filtered = flood.filter((it) => acceptNewsItem(it, now));
  check(!filtered.some((x) => /thank you/i.test(x.title)), "filtered has no thank-you");
  const picked = selectItems(filtered.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)), 20, 5);
  check(picked.some((x) => x.sourceId === "world-gold-council" && /mining/i.test(x.title)), "selectItems prefers WGC research");
  check(picked.length <= 20, "selectItems respects max");
}
// Feed content is untrusted: only absolute http(s) links may survive the pipeline.
{
  const { isSafeLink } = await import(pathToFileURL(path.join(ROOT, "scripts/news/parse-rss.mjs")).href);
  const now = new Date().toUTCString();
  const hostile = `<rss><channel>
<item><title>Bitcoin a</title><link>x&quot;&gt;&lt;img src=x onerror=alert(1)&gt;</link><pubDate>${now}</pubDate></item>
<item><title>Bitcoin b</title><link>javascript:alert(1)</link><pubDate>${now}</pubDate></item>
<item><title>Bitcoin c</title><link>data:text/html,&lt;script&gt;alert(1)&lt;/script&gt;</link><pubDate>${now}</pubDate></item>
<item><title>Bitcoin d</title><link>https://example.com/ok</link><pubDate>${now}</pubDate></item>
</channel></rss>`;
  const got = parseFeed(hostile).map((r) => buildItem(r, { id: "t", name: "T", lang: "en" })).filter((it) => acceptNewsItem(it));
  check(got.length === 1 && got[0].link === "https://example.com/ok", `hostile feed: only the https item survives (${JSON.stringify(got.map((x) => x.link))})`);
  check(!acceptNewsItem({ title: "Bitcoin", link: "javascript:alert(1)", topics: ["btc"] }), "acceptNewsItem rejects javascript: links");
  check(!isSafeLink('https://a.example/"><img src=x>'), "isSafeLink rejects quotes/brackets");
  const stored = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "news.json"), "utf8"));
  const bad = (stored.items || []).filter((it) => !isSafeLink(it.link));
  check(bad.length === 0, `data/news.json: every link is http(s) (${bad.length} bad)`);

  globalThis.document = { documentElement: { getAttribute: () => "en" }, getElementById: () => null };
  await import(pathToFileURL(path.join(ROOT, "news.js")).href);
  const N = globalThis.LotwiseNews;
  check(N.linkHtml({ title: "t", link: "javascript:alert(1)" }) === "<span>t</span>", "news.js: unsafe link rendered as text");
  check(/^<a href="https:\/\/example\.com\/ok" /.test(N.linkHtml({ title: "t", link: "https://example.com/ok" })), "news.js: https link kept");
  delete globalThis.document;
}

{
  const V = await import(pathToFileURL(path.join(ROOT, "scripts/news/validate-news.mjs")).href);
  const live = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "news.json"), "utf8"));
  check(V.validateNewsPayload(live).length === 0, "validate-news: published data/news.json passes the strict schema");
  const ok = { title: "Bitcoin up", source: "S", sourceId: "s-1", link: "https://example.com/a", publishedAt: "2026-12-11T10:00:00.000Z", lang: "en", topics: ["btc"] };
  const pay = (items) => ({ fetchedAt: "2026-12-11T10:00:00.000Z", count: items.length, items });
  check(V.validateNewsPayload(pay([ok])).length === 0, "validate-news: clean item accepted");
  check(V.validateNewsPayload(pay([{ ...ok, title: "<img src=x onerror=alert(1)>BTC" }])).length > 0, "validate-news: HTML in title rejected");
  check(V.validateNewsPayload(pay([{ ...ok, link: "javascript:alert(1)" }])).length > 0, "validate-news: javascript: link rejected");
  check(V.validateNewsPayload(pay([{ ...ok, extra: 1 }])).length > 0, "validate-news: unexpected key rejected");
  check(V.validateNewsPayload(pay([{ ...ok, title: "x".repeat(301) }])).length > 0, "validate-news: overlong title rejected");
  check(V.validateNewsPayload({ ...pay([ok]), count: 5 }).length > 0, "validate-news: count mismatch rejected");
  check(V.cleanText("a <b>bold</b> \u0007 < 5", 300) === "a bold ‹ 5", "validate-news: cleanText strips tags/control chars");
  const evil = parseFeed(`<rss><channel><item><title>Bitcoin &lt;img src=x onerror=alert(1)&gt; up</title><link>https://example.org/b</link></item></channel></rss>`);
  check(evil.length === 1 && !/[<>]/.test(buildItem(evil[0], src).title), "parse-rss: HTML stripped from feed titles");
}

for (const s of cfg.sources) {
  check(s.id && s.name && s.lang && s.url, `source fields ${s.id}`);
  check(/^https:\/\//.test(s.url), `https url ${s.id}`);
}

console.log(failed === 0 ? "0 failed" : `${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
