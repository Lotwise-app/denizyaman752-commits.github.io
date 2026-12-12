#!/usr/bin/env node
/**
 * v3.4.0 timeframes: one list everywhere (1m 3m 5m 15m 30m 1h 2h 4h 1d 1w), per-exchange plans
 * (native or built from smaller candles), OHLCV aggregation, Monday-aligned weeks, live aggregation,
 * teacher-task validation and the CFD reference sources.
 * Runs against the built files (repo root, after npm run build).
 */
const path = require("path");
const root = path.resolve(__dirname, "..", process.argv[2] || ".");
global.D = require(path.join(root, "engine.js")).D;
const P = require(path.join(root, "paper.js"));
const R = require(path.join(root, "refdata.js"));
const LT = require(path.join(root, "teacher-core.js"));
const M = require(path.join(root, "pro-math.js"));

let passed = 0, failed = 0;
function check(cond, msg) { if (cond) passed++; else { failed++; console.error("FAIL:", msg); } }
function is(a, b, msg) { check(JSON.stringify(a) === JSON.stringify(b), `${msg}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`); }

const WANT = ["1m", "3m", "5m", "15m", "30m", "1h", "2h", "4h", "1d", "1w"];
is(P.TF_LIST, WANT, "Paper.TF_LIST");
is(Object.keys(P.TF_MS), WANT, "Paper.TF_MS keys");
is(Object.keys(LT.TFS), WANT, "teacher TFS keys (task menu)");
is(Object.keys(R.TF_MS), WANT, "refdata TF_MS keys");
WANT.forEach(tf => is(LT.TFS[tf], P.TF_MS[tf], "teacher ms " + tf));
is(P.TF_MS["1w"], 7 * 86400000, "1w ms");

/* every exchange can show every timeframe (native or built) */
P.EXCHANGE_ORDER.forEach(id => {
  const E = P.EXCHANGES[id];
  WANT.forEach(tf => {
    const pl = P.tfPlan(E, "BTC", tf);
    check(!!pl, id + " " + tf + " has a plan");
    if (pl && !pl.native) check(P.nativeTfs(E, "BTC").indexOf(pl.tf) >= 0, id + " " + tf + " built from native " + pl.tf);
    if (pl) is(pl.factor, P.TF_MS[tf] / P.TF_MS[pl.tf], id + " " + tf + " factor");
  });
});
is(P.tfPlan(P.EXCHANGES.gate, "BTC", "3m"), { tf: "1m", native: false, factor: 3 }, "Gate 3m from 1m");
is(P.tfPlan(P.EXCHANGES.gate, "BTC", "2h"), { tf: "1h", native: false, factor: 2 }, "Gate 2h from 1h");
is(P.tfPlan(P.EXCHANGES.gate, "BTC", "1w"), { tf: "1d", native: false, factor: 7 }, "Gate 1w from 1d");
is(P.tfPlan(P.EXCHANGES.bitget, "BTC", "2h"), { tf: "1h", native: false, factor: 2 }, "Bitget 2h from 1h");
is(P.tfPlan(P.EXCHANGES.mexc, "BTC", "3m"), { tf: "1m", native: false, factor: 3 }, "MEXC 3m from 1m");
is(P.tfPlan(P.EXCHANGES.okx, "BTC", "2h").native, true, "OKX 2h native");
is(P.tfPlan(P.EXCHANGES.binance, "BTC", "1w").native, true, "Binance 1w native");
is(P.tfPlan(P.EXCHANGES.okx, "BTC", "7m"), null, "unknown tf → null");

/* request codes for native timeframes */
check(P.EXCHANGES.okx.klinesUrl("BTC", "2h", {}).indexOf("bar=2H") > 0, "OKX bar=2H");
check(P.EXCHANGES.okx.klinesUrl("BTC", "1w", {}).indexOf("bar=1Wutc") > 0, "OKX bar=1Wutc");
check(P.EXCHANGES.okx.klinesUrl("BTC", "30m", {}).indexOf("bar=30m") > 0, "OKX bar=30m");
check(P.EXCHANGES.binance.klinesUrl("BTC", "3m", {}).indexOf("interval=3m") > 0, "Binance 3m");
check(P.EXCHANGES.bitget.klinesUrl("BTC", "1w", {}).indexOf("granularity=1W") > 0, "Bitget 1W");
check(P.EXCHANGES.gate.klinesUrl("BTC", "30m", {}).indexOf("interval=30m") > 0, "Gate 30m");
is(JSON.parse(P.EXCHANGES.bybit.wsSubscribe("BTC", "2h")).args[0], "kline.120.BTCUSDT", "Bybit 2h = 120");
is(JSON.parse(P.EXCHANGES.bybit.wsSubscribe("BTC", "1w")).args[0], "kline.W.BTCUSDT", "Bybit 1w = W");
is(JSON.parse(P.EXCHANGES.mexc.wsSubscribe("BTC", "30m")).param.interval, "Min30", "MEXC Min30");
is(JSON.parse(P.EXCHANGES.mexc.wsSubscribe("BTC", "1w")).param.interval, "Week1", "MEXC Week1");
is(JSON.parse(P.EXCHANGES.bitget.wsSubscribe("BTC", "30m")).args[0].channel, "candle30m", "Bitget ws 30m");
is(JSON.parse(P.EXCHANGES.hyperliquid.klinesReq("BTC", "2h", { end: 7200000 * 10, limit: 3 }).body).req,
  { coin: "BTC", interval: "2h", startTime: 7200000 * 7, endTime: 7200000 * 10 }, "Hyperliquid 2h window");

/* aggregation (hand-checked) */
const ones = [
  { t: 0, o: "100", h: "105", l: "99", c: "104", v: "1.5", closed: true },
  { t: 60000, o: "104", h: "110", l: "103", c: "108", v: "2.25", closed: true },
  { t: 120000, o: "108", h: "109", l: "95.5", c: "97", v: "0.25", closed: true },
  { t: 180000, o: "97", h: "98", l: "96", c: "97.5", v: "3", closed: true },
  { t: 240000, o: "97.5", h: "99", l: "97", c: "98", v: "1", closed: false }
];
const three = P.aggregateCandles(ones.slice().reverse(), "3m", "1m");
is(three.length, 2, "3m bucket count");
is([three[0].t, three[0].o, three[0].h, three[0].l, three[0].c, three[0].v], [0, "100", "110", "95.5", "97", "4"], "3m OHLCV #1");
is([three[0].complete, three[0].closed], [true, true], "3m #1 complete + closed");
is([three[1].t, three[1].o, three[1].h, three[1].l, three[1].c, three[1].v], [180000, "97", "99", "96", "98", "4"], "3m OHLCV #2 (partial)");
is([three[1].complete, three[1].closed, three[1].n], [false, false, 2], "3m #2 partial, not closed");
is(P.aggregateCandles(ones.concat([ones[0]]), "3m", "1m")[0].v, "4", "duplicate small candle counted once");
is(P.aggregateCandles([], "3m", "1m"), [], "empty input");

/* weeks start Monday 00:00 UTC */
const mon = Date.UTC(2026, 11, 7), sun = Date.UTC(2026, 11, 13, 23, 59);
is(P.tfFloor(sun, "1w"), mon, "Sunday → Monday of that week");
is(P.tfFloor(mon, "1w"), mon, "Monday stays");
is(P.tfFloor(mon - 1, "1w"), mon - 7 * 86400000, "one ms before Monday → previous week");
is(P.tfFloor(Date.UTC(2026, 11, 10, 13, 7), "2h"), Date.UTC(2026, 11, 10, 12), "2h floor");
is(M.bucketStart(sun, P.TF_MS["1w"]), mon, "pro-math weeks agree with Paper.tfFloor");
const days = [];
for (let i = 0; i < 10; i++) days.push({ t: Date.UTC(2026, 11, 4) + i * 86400000, o: String(10 + i), h: String(20 + i), l: String(i), c: String(11 + i), v: "1", closed: true });
const weeks = P.aggregateCandles(days, "1w", "1d");
is(weeks.map(w => [new Date(w.t).toISOString().slice(0, 10), w.n, w.complete]),
  [["2026-11-30", 3, false], ["2026-12-07", 7, true]], "Fri..Sun = partial week, Mon..Sun = full week");
is([weeks[1].o, weeks[1].h, weeks[1].l, weeks[1].c, weeks[1].v], ["13", "29", "3", "20", "7"], "1w OHLCV from 1d");
const proW = M.aggregate(days, P.TF_MS["1w"], null);
is(proW.map(w => w.t), weeks.map(w => w.t), "second-chart weeks = paper weeks");

/* live aggregation: repeated updates of the same small candle replace it; a new bucket starts fresh */
const live = P.liveAggregator("3m", "1m");
live.push({ t: 0, o: "1", h: "2", l: "1", c: "2", v: "1", closed: false });
live.push({ t: 0, o: "1", h: "3", l: "0.5", c: "2.5", v: "2", closed: true });
let k = live.push({ t: 60000, o: "2.5", h: "2.6", l: "2.4", c: "2.4", v: "1", closed: false });
is([k.t, k.o, k.h, k.l, k.c, k.v, k.closed], [0, "1", "3", "0.5", "2.4", "3", false], "live 3m from 1m updates");
k = live.push({ t: 120000, o: "2.4", h: "2.5", l: "2.3", c: "2.45", v: "1", closed: true });
is([k.c, k.closed], ["2.45", true], "last 1m closed → 3m closed");
k = live.push({ t: 180000, o: "2.45", h: "2.45", l: "2.45", c: "2.45", v: "0", closed: false });
is([k.t, k.o, k.v], [180000, "2.45", "0"], "new 3m bucket");
is(live.push({ t: 60000, o: "9", h: "9", l: "9", c: "9", v: "9" }), null, "late update of an old bucket ignored");

/* loadKlines: requests the small timeframe and returns built candles */
(async () => {
  const E = P.EXCHANGES.gate;
  let asked = null;
  const rows = await P.loadKlines(E, "BTC", "3m", { limit: 6 }, req => { asked = req; return ones.map(c => ({ t: c.t / 1000, o: c.o, h: c.h, l: c.l, c: c.c, v: c.v })); });
  check(/interval=1m/.test(asked) && /limit=6/.test(asked), "loadKlines asks Gate for 1m: " + asked);
  is(rows.map(r => r.t), [0, 180000], "loadKlines builds 3m");
  const nat = await P.loadKlines(P.EXCHANGES.okx, "BTC", "2h", { limit: 2 }, req => { asked = req; return { code: "0", data: [["7200000", "1", "2", "0.5", "1.5", "0", "3", "0", "1"]] }; });
  check(/bar=2H/.test(asked), "loadKlines OKX native 2H");
  is(nat.length, 1, "native rows passed through");
  let rejected = false;
  try { await P.loadKlines(E, "BTC", "7m", {}, () => []); } catch (e) { rejected = e.message === "TF_UNSUPPORTED"; }
  check(rejected, "unsupported tf rejected");

  /* teacher tasks accept every timeframe in the list */
  const base = { v: 1, title: "T", instr: "", school: "", color: Object.keys(LT.COLORS)[0], ex: "okx", sym: "BTC",
    start: Date.UTC(2024, 0, 1), n: 50, cap: 10000, risk: 1, lev: 5, slReq: true, overlay: false };
  WANT.forEach(tf => {
    const r = LT.validateTask(Object.assign({}, base, { tf }), { now: Date.UTC(2026, 0, 1) });
    check(r.ok === true, "teacher task tf " + tf + " accepted (got " + r.error + ")");
  });
  is(LT.validateTask(Object.assign({}, base, { tf: "7m" }), { now: Date.UTC(2026, 0, 1) }).error, "TIMEFRAME", "teacher rejects 7m");

  /* CFD reference sources: Kraken builds 3m / 2h / 1w; Hyperliquid xyz has all */
  is(P.tfPlan(R.adapter, "EURUSD", "1w"), { tf: "1d", native: false, factor: 7 }, "Kraken 1w from 1d");
  is(P.tfPlan(R.adapter, "EURUSD", "30m").native, true, "Kraken 30m native");
  is(P.tfPlan(R.adapter, "XAUUSD", "2h").native, true, "HL xyz 2h native");
  check(R.adapter.klinesUrl("EURUSD", "30m", {}).indexOf("interval=30") > 0, "Kraken interval=30");
  is(R.depthSpanMs("EURUSD", "1w"), 720 * 86400000, "Kraken 1w depth = 720 daily candles");

  console.log(`timeframe_test: ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
