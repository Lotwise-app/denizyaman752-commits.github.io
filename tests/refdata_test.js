#!/usr/bin/env node
/**
 * v3.1.0 reference data: Kraken / Hyperliquid xyz request building and parsing (recorded payload shapes),
 * conversion-rate parsing, symbol search across providers, CFD strings in 7 languages.
 * Runs against the built files (repo root, after npm run build).
 */
const path = require("path");
const root = path.resolve(__dirname, "..", process.argv[2] || ".");
global.D = require(path.join(root, "engine.js")).D;
const R = require(path.join(root, "refdata.js"));
const P = require(path.join(root, "paper.js"));
const { LOTWISE_CFD_I18N: S, LotwiseCfdI18n: I } = require(path.join(root, "cfd-i18n.js"));

let passed = 0, failed = 0;
function check(cond, msg) { if (cond) passed++; else { failed++; console.error("FAIL:", msg); } }
function is(a, b, msg) { check(a === b, `${msg}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`); }
const A = R.adapter;

/* requests */
is(A.klinesUrl("EURUSD", "1h", {}), "https://api.kraken.com/0/public/OHLC?pair=EURUSD&interval=60", "Kraken OHLC url");
is(A.klinesUrl("USDJPY", "1d", {}), "https://api.kraken.com/0/public/OHLC?pair=USDJPY&interval=1440", "Kraken daily");
const hl = A.klinesUrl("XAUUSD", "5m", { start: 1000, end: 2000 });
is(hl.url, "https://api.hyperliquid.xyz/info", "HL url");
is(hl.method, "POST", "HL POST");
is(JSON.parse(hl.body).req.coin, "xyz:GOLD", "HL coin xyz:GOLD");
is(JSON.parse(hl.body).req.interval, "5m", "HL interval");
is(A.rangeStyleFor("EURUSD"), "kraken_last", "Kraken range style");
is(A.rangeStyleFor("US500"), "hl_snapshot", "HL range style");
is(A.wsUrl("GBPUSD"), "wss://ws.kraken.com/v2", "Kraken ws");
is(A.wsUrl("TSLA"), "wss://api.hyperliquid.xyz/ws", "HL ws");
is(A.wsSubscribe("EURUSD", "15m"), '{"method":"subscribe","params":{"channel":"ohlc","symbol":["EUR/USD"],"interval":15}}', "Kraken subscribe");
is(JSON.parse(A.wsSubscribe("NAS100", "1m")).subscription.coin, "xyz:XYZ100", "HL subscribe coin");
is(A.wsPing(), '{"method":"ping"}', "ping");
is(A.depth("EURUSD"), 720, "Kraken depth");
is(A.depth("XAUUSD"), 5000, "HL depth");
is(A.klinesUrl("NOPE", "1m", {}), null, "unknown symbol → no request");

/* parsing (payload shapes recorded from the live APIs on 2026-12-11) */
const kr = { error: [], result: { ZEURZUSD: [[1765443600, "1.16950", "1.16990", "1.16920", "1.16980", "1.16960", "12.5", 9], [1765440000, "1.16900", "1.16960", "1.16880", "1.16950", "1.1692", "3.1", 4]], last: 1765440000 } };
const ks = A.parseKlines(kr);
is(ks.length, 2, "Kraken rows");
is(ks[0].t, 1765440000000, "sorted ascending, seconds → ms");
is(ks[1].c, "1.16980", "close as string");
is(ks[1].v, "12.5", "volume");
let threw = false; try { A.parseKlines({ error: ["EQuery:Unknown asset pair"] }); } catch (e) { threw = true; }
check(threw, "Kraken error throws");
const hk = A.parseKlines([{ t: 1765443600000, T: 1765443899999, s: "xyz:GOLD", i: "5m", o: "3730.1", c: "3731.0", h: "3732.5", l: "3729.0", v: "12.3", n: 40 }]);
is(hk[0].h, "3732.5", "HL candle");
const wk = A.parseWs({ channel: "ohlc", type: "update", data: [{ symbol: "EUR/USD", open: 1.1695, high: 1.1699, low: 1.1692, close: 1.1698, vwap: 1.1696, trades: 9, volume: 12.5, interval_begin: "2026-12-11T09:00:00.000000000Z", interval: 60, timestamp: "2026-12-11T09:31:02.123456Z" }] });
is(wk.t, Date.UTC(2026, 11, 11, 9, 0, 0), "Kraken ws interval_begin (nanoseconds) → ms");
is(wk.c, "1.1698", "Kraken ws close");
is(A.parseWs({ channel: "heartbeat" }), null, "heartbeat ignored");
is(A.parseWs({ method: "pong" }), null, "pong ignored");
const wh = A.parseWs({ channel: "candle", data: { t: 1765443600000, o: "7044", h: "7050", l: "7040", c: "7048", v: "3" } });
is(wh.c, "7048", "HL ws candle");
is(A.parseTicker({ error: [], result: { ZUSDZJPY: { c: ["155.123", "1"], a: ["155.13", "1", "1"], b: ["155.11", "1", "1"] } } }, "USDJPY").price, "155.123", "Kraken ticker");
is(A.parseTicker({ "xyz:SILVER": "44.1" }, "XAGUSD").price, "44.1", "HL mids ticker");
is(A.parseSpec(null, "USDJPY").tick, "0.001", "tick from digits (3)");
is(A.parseSpec(null, "JP225").tick, "1", "tick for 0 digits");
is(A.parseSpec(null, "EURUSD").tick, "0.00001", "tick 5 digits");

/* conversion rates */
const rates = R.parseKrakenRates({ error: [], result: { ZEURZUSD: { a: ["1.17", "1", "1"], b: ["1.16", "1", "1"] }, USDCHF: { a: ["0.8", "1", "1"], b: ["0.8", "1", "1"] }, ZUSDZJPY: { a: ["150.02"], b: ["149.98"] } } });
is(rates.EURUSD, "1.165", "mid EURUSD");
is(rates.USDJPY, "150", "X/Z prefixes removed");
is(rates.USDCHF, "0.8", "plain pair name");
const fr = R.parseFrankfurter({ amount: 1, base: "USD", date: "2026-12-10", rates: { EUR: 0.86, HKD: 7.8 } });
is(fr.USDHKD, "7.8", "Frankfurter USDHKD");
check(R.ratesKrakenUrl().indexOf("pair=EURUSD,GBPUSD,USDJPY") > 0, "Kraken rates url");
async function ratesFallback() {
  const calls = [];
  const fake = (url) => { calls.push(url); return url.indexOf("kraken") >= 0 ? Promise.reject(new Error("x")) : Promise.resolve({ rates: { EUR: 0.8, JPY: 150 } }); };
  const r = await R.loadRates(fake);
  is(r.rates.USDEUR, "0.8", "fallback fills rates from Frankfurter");
  is(r.sources.join(","), "Frankfurter (ECB)", "only Frankfurter used");
  const fake2 = (url) => url.indexOf("kraken") >= 0 ? Promise.resolve({ error: [], result: { ZEURZUSD: { a: ["1.2"], b: ["1.2"] } } }) : Promise.resolve({ rates: { EUR: 0.9, SGD: 1.3 } });
  const r2 = await R.loadRates(fake2);
  is(r2.rates.EURUSD, "1.2", "Kraken wins");
  is(r2.rates.USDEUR, undefined, "no duplicate inverse from Frankfurter");
  is(r2.rates.USDSGD, "1.3", "gaps filled");
}

/* search across providers */
const names = (id) => I.symName({ id: id }, "de");
let res = R.search("gold", { markets: P.MARKETS, names: names });
check(res.some(r => r.kind === "cfd" && r.id === "XAUUSD"), "gold → XAUUSD CFD");
check(res.some(r => r.kind === "crypto" && r.id === "XAU"), "gold → XAU on crypto venues");
res = R.search("eurusd", { markets: P.MARKETS });
is(res[0].id, "EURUSD", "exact symbol first");
is(res[0].providers.length, 6, "all six brokers");
is(R.search("ustec", {})[0].id, "NAS100", "broker alias USTEC");
is(R.search("XTIUSD", {})[0].id, "USOIL", "broker alias XTIUSD");
is(R.search("btc", { markets: P.MARKETS })[0].kind, "crypto", "BTC → crypto");
is(R.search("tesla", {})[0].id, "TSLA", "stock name");
is(R.search("jpy", {}).filter(r => r.group === "fx").length, 3, "JPY pairs (USDJPY, EURJPY, AUDJPY)");
is(R.search("", {}).length, 0, "empty query");
is(R.search("zzzz", {}).length, 0, "no match");
check(R.search("silber", { names: names }).some(r => r.id === "XAGUSD"), "localized name search (de)");

/* strings */
const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
const keys = Object.keys(S.en);
check(keys.length > 100, "cfd dictionary has >100 keys (" + keys.length + ")");
function vars(s) { return (String(s).match(/\{\w+\}/g) || []).sort().join(","); }
LANGS.forEach(l => {
  keys.forEach(k => {
    const v = S[l][k];
    check(v != null && (Array.isArray(v) ? v.length === S.en[k].length : String(v).trim() !== ""), l + "." + k + " present");
    if (typeof v === "string") check(vars(v) === vars(S.en[k]), l + "." + k + " placeholders");
  });
  Object.keys(S[l]).forEach(k => check(k in S.en, l + "." + k + " has an EN counterpart"));
});
const SAME_OK = /^(Long|Short|Broker|Symbol|Margin|Spread .*|Gold|CFD .*|Lots|Slippage .*|.{0,8})$/;
LANGS.slice(1).forEach(l => {
  const same = keys.filter(k => typeof S.en[k] === "string" && S[l][k] === S.en[k] && !SAME_OK.test(S.en[k]));
  check(same.length <= 4, l + ": at most 4 strings identical to EN (" + same.join(",") + ")");
});
const BAD = /bullish|bearish|bullisch|bärisch|buy now|sell now|jetzt kaufen|guaranteed|garantiert|sure profit|sicherer Gewinn|signal/i;
LANGS.forEach(l => keys.forEach(k => { const v = S[l][k]; if (typeof v === "string") check(!BAD.test(v), l + "." + k + " has no signal/promise wording"); }));
is(S.de.refLabel, "Referenzkurs (Quelle {src}), nicht der Feed deines Brokers – Spread/Kommission werden nach Broker-Profil simuliert", "DE reference label as agreed");
is(I.t("lotIs", { n: "100000", sym: "EURUSD" }, "en"), "1 lot = 100000 units of EURUSD", "t() vars");
is(I.symName({ id: "EURJPY" }, "en"), "EUR/JPY", "FX name");
is(I.symName({ id: "XAUUSD" }, "tr"), "Altın", "gold in TR");
is(I.symName({ id: "AAPL", name: "Apple" }, "ar"), "Apple", "stock keeps its name");

ratesFallback().then(() => {
  console.log(`refdata_test: ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
});
