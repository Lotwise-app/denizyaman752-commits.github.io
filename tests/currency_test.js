#!/usr/bin/env node
/**
 * v2.2.0 own currency: exact round-trip, rounding, stale/off rates, gram conversion,
 * default per language, source fallback order, sessionStorage cache + rate limit.
 * Runs against the built lotwise-currency.js (repo root, after npm run build).
 */
const path = require("path");
const root = path.resolve(__dirname, "..", process.argv[2] || ".");
const FX = require(path.join(root, "lotwise-currency.js"));
const { D } = require(path.join(root, "engine.js"));

let passed = 0, failed = 0;
function check(cond, msg) {
  if (cond) passed += 1;
  else { failed += 1; console.error("FAIL:", msg); }
}
function eq(a, b, msg) { check(a === b, `${msg}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`); }

function memStorage() {
  const m = {};
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, _m: m };
}
function res(status, body) {
  return Promise.resolve({ ok: status >= 200 && status < 300, status, json: () => Promise.resolve(body) });
}
const BIN_OK = [
  { symbol: "USDTTRY", price: "34.12000000" }, { symbol: "USDTBRL", price: "5.80000000" },
  { symbol: "EURUSDT", price: "1.25000000" }, { symbol: "GBPUSDT", price: "1.25000000" },
  { symbol: "USDTPLN", price: "4.00000000" }, { symbol: "USDTRUB", price: "90.00000000" },
  { symbol: "USDTAED", price: "3.67000000" }
];
const OKX_RATES = { "USDT-TRY": "34.2", "USDT-BRL": "5.81", "USDT-EUR": "0.81", "USDT-AED": "3.671", "USDT-USD": "0.9995" };
const ECB_OK = { amount: 1, base: "USD", date: "2026-12-10", rates: { EUR: "0.8", TRY: "34.0", GBP: "0.79", CHF: "0.86", BRL: "5.7", PLN: "4.1", INR: "92.5" } };
function fakeFetch(opts) {
  const calls = [];
  const f = url => {
    calls.push(url);
    if (url.indexOf("data-api.binance.vision") >= 0) return opts.binance ? res(200, BIN_OK) : res(451, { code: 0 });
    if (url.indexOf("www.okx.com") >= 0) {
      if (!opts.okx) return Promise.reject(new TypeError("Failed to fetch"));
      const inst = decodeURIComponent(url.split("instId=")[1]);
      return res(200, { code: "0", data: [{ instId: inst, last: OKX_RATES[inst] }] });
    }
    if (url.indexOf("api.frankfurter.dev") >= 0) return opts.ecb ? res(200, ECB_OK) : res(503, {});
    return res(404, {});
  };
  f.calls = calls;
  return f;
}

(async function main() {
  // --- exact decimal round-trip ---
  eq(FX.toFiat("1000", "34.12").toPlain(), "34120", "1000 USDT → TRY");
  eq(FX.toUsdt("34120", "34.12").toPlain(), "1000", "34120 TRY → USDT exact");
  for (const amt of ["1000", "1234.56", "0.01", "987654.321"]) {
    for (const rate of ["34.12", "0.8", "91.1", "3.67", "1.0784"]) {
      eq(FX.toUsdt(FX.toFiat(amt, rate), rate).toPlain(), D(amt).toPlain(), `round-trip ${amt} @ ${rate}`);
    }
  }
  const binEur = FX.parseBinance([{ symbol: "EURUSDT", price: "1.25000000" }]);
  eq(binEur.EUR.rate, "0.8", "EURUSDT 1.25 inverted → 0.8 EUR per USDT");
  eq(FX.toUsdt(FX.toFiat("1234.56", binEur.EUR.rate), binEur.EUR.rate).toPlain(), "1234.56", "round-trip with inverted rate");
  check(FX.parseBinance([{ symbol: "EURUSDT", price: "1.0784" }]).EUR.rate.split(".")[1].length <= 10, "inverted rate stored with ≤ 10 decimals");

  // --- rounding per currency ---
  FX.CURRENCIES.forEach(c => eq(FX.decimalsFor(c), 2, `${c} has 2 minor units`));
  eq(FX.roundFor("TRY", "1.005"), "1.01", "half-up 1.005 → 1.01 (no float error)");
  eq(FX.roundFor("EUR", "2.675"), "2.68", "half-up 2.675 → 2.68");
  eq(FX.roundFor("USDT", "-0.005"), "-0.01", "negative half-up");
  const de = FX.formatMoney("1234.56", "TRY", "de");
  check(/1\.234,56/.test(de) && /₺|TRY/.test(de), `de TRY format "${de}"`);
  const en = FX.formatMoney("1234.56", "EUR", "en");
  check(en === "€1,234.56", `en EUR format "${en}"`);
  const tr = FX.formatMoney("1234.555", "TRY", "tr");
  check(/1\.234,56/.test(tr) && /₺/.test(tr), `tr TRY format rounds "${tr}"`);
  const ar = FX.formatMoney("1234.5", "SAR", "ar");
  check(/1,234\.50/.test(ar) && !/[٠-٩]/.test(ar), `ar keeps Latin digits "${ar}"`);
  eq(FX.formatMoney("1234.5", "USDT", "de"), "1.234,50 USDT", "USDT plain format");

  // --- stale > 15 min, off > 24 h ---
  const now = Date.UTC(2026, 11, 11, 10, 42);
  const e = ts => ({ rate: "34.12", source: "binance", pair: "USDTTRY", ts });
  eq(FX.rateState(e(now - 14 * 60000), now), "fresh", "14 min → fresh");
  eq(FX.rateState(e(now - 15 * 60000), now), "fresh", "exactly 15 min → fresh");
  eq(FX.rateState(e(now - 16 * 60000), now), "stale", "16 min → stale");
  eq(FX.rateState(e(now - 24 * 3600000), now), "stale", "exactly 24 h → stale");
  eq(FX.rateState(e(now - 24 * 3600000 - 1), now), "off", "> 24 h → off");
  eq(FX.rateState(null, now), "off", "missing → off");
  const lineFresh = FX.rateLine("TRY", e(now - 60000), "de", now);
  check(/^1 USDT ≈ 34,12 TRY · Binance · \d\d:\d\d$/.test(lineFresh), `rate line "${lineFresh}"`);
  check(/Kurs veraltet/.test(FX.rateLine("TRY", e(now - 20 * 60000), "de", now)), "stale line says Kurs veraltet");
  const ecbLine = FX.rateLine("CHF", { rate: "0.86", source: "ecb", ts: now, assumed: true }, "de", now);
  check(/EZB/.test(ecbLine) && /USDT ≈ USD angenommen/.test(ecbLine) && /0,8600 CHF/.test(ecbLine), `ECB line "${ecbLine}"`);

  // --- gold per gram ---
  eq(FX.gramPrice("3110.34768").toPlain(), "100", "31.1034768 g per troy ounce");
  eq(FX.gramPrice("3110.34768", "34.12").toPlain(), "3412", "gram in TRY");
  eq(FX.GRAMS_PER_OUNCE, "31.1034768", "gram constant");

  // --- default currency per language ---
  const yes = () => true, no = () => false;
  eq(FX.defaultCurrency("de", yes), "EUR", "de → EUR");
  eq(FX.defaultCurrency("tr", yes), "TRY", "tr → TRY");
  eq(FX.defaultCurrency("pt", yes), "BRL", "pt → BRL");
  eq(FX.defaultCurrency("es", yes), "EUR", "es → EUR");
  eq(FX.defaultCurrency("en", yes), "USD", "en → USD");
  eq(FX.defaultCurrency("ar", yes), null, "ar → ask (no guess)");
  eq(FX.defaultCurrency("ru", c => c === "RUB"), "RUB", "ru → RUB when a RUB source works");
  eq(FX.defaultCurrency("ru", no), "USD", "ru → USD without RUB source");

  // --- sources and fallback order ---
  eq(FX.SOURCE_ORDER.join(">"), "binance>okx>ecb", "fallback order");
  check(!FX.hasAnySource("SAR") && !FX.hasAnySource("EGP"), "SAR/EGP have no source (greyed out)");
  ["USD", "EUR", "TRY", "GBP", "CHF", "BRL", "AED", "RUB", "PLN", "INR"].forEach(c => check(FX.hasAnySource(c), `${c} has a source`));
  const picked = FX.pickRates({
    binance: FX.parseBinance(BIN_OK),
    okx: { TRY: { rate: "34.2", pair: "USDT-TRY" }, USD: { rate: "0.9995", pair: "USDT-USD" } },
    ecb: FX.parseEcb(ECB_OK)
  }, now);
  eq(picked.TRY.source, "binance", "TRY from Binance first");
  eq(picked.USD.source, "okx", "USD from OKX (no Binance pair)");
  eq(picked.CHF.source, "ecb", "CHF from ECB");
  check(picked.CHF.assumed === true && picked.TRY.assumed === false, "ECB marks USDT ≈ USD assumption");
  check(!picked.SAR && !picked.EGP, "no SAR/EGP rate");
  const noBin = FX.pickRates({ binance: null, okx: { TRY: { rate: "34.2", pair: "USDT-TRY" } }, ecb: FX.parseEcb(ECB_OK) }, now);
  eq(noBin.TRY.source, "okx", "Binance blocked → TRY from OKX");
  eq(noBin.GBP.source, "ecb", "Binance blocked → GBP from ECB");
  eq(Object.keys(FX.pickRates({ binance: null, okx: {}, ecb: null }, now)).length, 0, "all fail → no rates");
  eq(FX.parseOkx("TRY", { code: "51001", data: [] }), null, "OKX unknown instrument → null");
  eq(FX.parseEcb({ base: "EUR", rates: {} }).USD, undefined, "ECB must be USD based");

  // refresh(): Binance 451 → OKX → ECB
  {
    const st = memStorage();
    const f = fakeFetch({ binance: false, okx: true, ecb: true });
    const r = await FX.refresh({ storage: st, fetch: f, now });
    check(r.fetched && r.gotAny, "refresh with Binance blocked still gets rates");
    eq(r.rates.TRY.source, "okx", "refresh: TRY via OKX");
    eq(r.rates.EUR.rate, "0.81", "refresh: EUR via OKX USDT-EUR");
    eq(r.rates.GBP.source, "ecb", "refresh: GBP via ECB");
    eq(r.rates.RUB, undefined, "refresh: RUB only via Binance → missing");
    check(f.calls[0].indexOf("data-api.binance.vision") >= 0, "Binance asked first");
    check(f.calls[f.calls.length - 1].indexOf("frankfurter") >= 0, "ECB asked last");
    check(f.calls.indexOf(f.calls.filter(u => u.indexOf("okx") >= 0)[0]) > 0, "OKX after Binance");
  }
  // all sources fail → no throw, empty
  {
    const st = memStorage();
    const r = await FX.refresh({ storage: st, fetch: fakeFetch({}), now });
    eq(Object.keys(r.rates).length, 0, "all sources down → no rates, no throw");
  }
  // a throwing fetch never breaks
  {
    const st = memStorage();
    const r = await FX.refresh({ storage: st, fetch: () => { throw new Error("boom"); }, now });
    eq(Object.keys(r.rates).length, 0, "synchronous fetch error is swallowed");
  }

  // --- cache (10 min) and rate limit (1 round / minute) ---
  {
    const st = memStorage();
    let f = fakeFetch({ binance: true, okx: true, ecb: true });
    const r1 = await FX.refresh({ storage: st, fetch: f, now });
    eq(r1.rates.TRY.rate, "34.12", "first refresh fetched TRY");
    const n1 = f.calls.length;
    check(n1 <= 3, `one round = at most one request per source (${n1})`);
    const r2 = await FX.refresh({ storage: st, fetch: f, now: now + 5 * 60000 });
    check(!r2.fetched && f.calls.length === n1, "within 10 min → served from sessionStorage cache");
    eq(r2.rates.TRY.rate, "34.12", "cached rate returned");
    const r3 = await FX.refresh({ storage: st, fetch: f, now: now + 11 * 60000 });
    check(r3.fetched && f.calls.length > n1, "after 10 min → refresh");
  }
  {
    const st = memStorage();
    const down = fakeFetch({});
    await FX.refresh({ storage: st, fetch: down, now });
    const n = down.calls.length;
    await FX.refresh({ storage: st, fetch: down, now: now + 30000 });
    eq(down.calls.length, n, "failed round → no new request within 60 s");
    await FX.refresh({ storage: st, fetch: down, now: now + 61000 });
    check(down.calls.length > n, "retry allowed after 60 s");
    check(!FX.shouldFetch(st, now + 61000 + 1000, false), "rate limit after the retry");
  }
  {
    // old rates are kept but age into stale/off instead of looking current
    const st = memStorage();
    await FX.refresh({ storage: st, fetch: fakeFetch({ binance: true, okx: true, ecb: true }), now });
    const later = now + 25 * 3600000;
    const r = await FX.refresh({ storage: st, fetch: fakeFetch({}), now: later });
    eq(r.rates.TRY.ts, now, "failed refresh keeps the old timestamp");
    eq(FX.rateState(r.rates.TRY, later), "off", "kept rate older than 24 h is off");
    eq(FX.rateState(r.rates.TRY, now + 20 * 60000), "stale", "kept rate after 20 min is stale");
  }
  {
    const st = memStorage();
    st.setItem(FX.CACHE_KEY, "{broken");
    eq(FX.readCache(st), null, "corrupt cache ignored");
  }

  // --- i18n: every key in all 7 languages, non-en not English ---
  const keys = Object.keys(FX.I18N.en);
  ["de", "tr", "ar", "es", "ru", "pt"].forEach(l => {
    keys.forEach(k => check(typeof FX.I18N[l][k] === "string" && FX.I18N[l][k].length > 0, `${l}.${k} present`));
    ["pick", "usdtOnly", "unavailable", "stale", "notice", "gram", "choose", "lossStop", "showMarkets"].forEach(k =>
      check(FX.I18N[l][k] !== FX.I18N.en[k], `${l}.${k} translated`));
  });
  eq(FX.I18N.de.notice, "Umrechnung ist ungefähr; deine Börse rechnet in USDT.", "de notice text");
  eq(FX.I18N.de.gram, "Gramm Gold (rechnerisch aus XAU/USDT, nicht Juwelier-/Bankpreis)", "de gram label");
  eq(FX.I18N.de.pick, "Meine Währung", "de picker label");

  // v2.1 one-file backup carries the currency settings
  {
    const G = require(path.join(root, "lotwise-guide-core.js"));
    const keys = [];
    const store = {};
    const st = {
      get length() { return keys.length; }, key: i => keys[i],
      getItem: k => (k in store ? store[k] : null),
      setItem: (k, v) => { if (!(k in store)) keys.push(k); store[k] = String(v); },
      removeItem: k => { delete store[k]; const i = keys.indexOf(k); if (i >= 0) keys.splice(i, 1); }
    };
    st.setItem("lw_currency", "TRY"); st.setItem("lw_calc_input_cur", "fiat"); st.setItem("lw_fx_markets", "1"); st.setItem("lw_journal", "{\"trades\":[]}");
    const b = G.collect(st, Date.UTC(2026, 11, 11), "2.2.0");
    eq(b.keys.lw_currency, "TRY", "backup contains lw_currency");
    eq(b.keys.lw_calc_input_cur, "fiat", "backup contains calculator input unit");
    const keys2 = [], store2 = {};
    const dst = {
      get length() { return keys2.length; }, key: i => keys2[i],
      getItem: k => (k in store2 ? store2[k] : null),
      setItem: (k, v) => { if (!(k in store2)) keys2.push(k); store2[k] = String(v); },
      removeItem: k => { delete store2[k]; const i = keys2.indexOf(k); if (i >= 0) keys2.splice(i, 1); }
    };
    dst.setItem("lw_currency", "EUR");
    const r = G.restore(JSON.parse(JSON.stringify(b)), dst);
    check(r.ok, "backup restore ok");
    eq(dst.getItem("lw_currency"), "TRY", "restore brings back lw_currency");
    eq(dst.getItem("lw_fx_markets"), "1", "restore brings back markets toggle");
  }

  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch(err => { console.error(err); console.log("0 passed, 1 failed"); process.exit(1); });
