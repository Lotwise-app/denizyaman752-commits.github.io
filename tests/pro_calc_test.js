/* Unit tests for pro-calc.js (exact decimal math). */
const path = require("path");
const dir = path.resolve(process.argv[2] || ".");
const P = require(path.join(dir, "pro-calc.js"));

let failed = 0, passed = 0;
function is(a, e, msg) {
  if (a === e) passed++;
  else { failed++; console.log("FAIL " + msg + ": got " + JSON.stringify(a) + ", expected " + JSON.stringify(e)); }
}
function throws(fn, code, msg) {
  try { fn(); failed++; console.log("FAIL " + msg + ": no error"); }
  catch (e) { if (e.code === code) passed++; else { failed++; console.log("FAIL " + msg + ": code " + e.code + " expected " + code); } }
}

// --- take-profits ---
// Long 100, stop 90 (10 risk/unit), qty 2. TP1 110 50 %, TP2 130 50 %. No fees.
let tp = P.takeProfits({ side: "LONG", entry: "100", stop: "90", qty: "2", tps: [{ price: "110", share: "50" }, { price: "130", share: "50" }] });
is(tp.rows[0].qty, "1", "TP1 qty = 50 % of 2");
is(tp.rows[0].net, "10", "TP1 profit 10");
is(tp.rows[1].net, "30", "TP2 profit 30");
is(tp.rows[1].r, "3", "TP2 = 3R");
is(tp.weightedR, "2", "weighted R = 0.5·1 + 0.5·3 = 2");
is(tp.lossAtStop, "20", "loss at stop 20");
is(tp.netRR, "2", "net R:R 40/20 = 2");
// With fees 0.1 % in/out: exact decimals
tp = P.takeProfits({ side: "LONG", entry: "100", stop: "90", qty: "2", feeInPct: "0.1", feeOutPct: "0.1",
  tps: [{ price: "110", share: "50" }, { price: "130", share: "50" }] });
is(tp.rows[0].fees, "0.21", "TP1 fees = 1·100·0.001 + 1·110·0.001 = 0.21");
is(tp.rows[0].net, "9.79", "TP1 net after fees");
is(tp.rows[1].net, "29.77", "TP2 net after fees");
is(tp.lossAtStop, "20.38", "loss at stop incl. fees = 20 + 0.2 + 0.18");
is(tp.totalNet, "39.56", "total net after fees");
// Short with 3 TPs, thirds that are not representable in binary floats
tp = P.takeProfits({ side: "SHORT", entry: "0.3", stop: "0.4", qty: "10", tps: [{ price: "0.2", share: "33.3" }, { price: "0.1", share: "33.3" }, { price: "0.05", share: "33.4" }] });
is(tp.rows[0].net, "0.333", "short TP1 exact 0.1 × 3.33");
is(tp.totalNet, "1.834", "short total exact (0.333 + 0.666 + 0.835)");
throws(() => P.takeProfits({ side: "LONG", entry: "100", stop: "90", qty: "1", tps: [{ price: "110", share: "60" }, { price: "120", share: "30" }] }), "SHARE_SUM", "shares must sum to 100");
throws(() => P.takeProfits({ side: "LONG", entry: "100", stop: "110", qty: "1", tps: [{ price: "120", share: "100" }] }), "STOP_SIDE", "long stop above entry");
throws(() => P.takeProfits({ side: "LONG", entry: "100", stop: "90", qty: "1", tps: [{ price: "95", share: "100" }] }), "TP_SIDE", "long TP below entry");
throws(() => P.takeProfits({ side: "LONG", entry: "100", stop: "90", qty: "1", tps: [1, 2, 3, 4, 5].map(i => ({ price: String(100 + i), share: "20" })) }), "TOO_MANY", "max 4 TPs");

// --- scaled entries ---
// Long, stop 90, risk 30, entries 100 (50 %) and 95 (50 %), no fees: per unit 0.5·10 + 0.5·5 = 7.5 → Q = 4
let sc = P.scaledEntries({ side: "LONG", stop: "90", risk: "30", levels: [{ price: "100", share: "50" }, { price: "95", share: "50" }] });
is(sc.totalQty, "4", "total qty 4");
is(sc.rows[0].qty, "2", "level 1 qty 2");
is(sc.avgPrice, "97.5", "average price 97.5");
is(sc.totalRisk, "30", "total risk = budget");
is(sc.notional, "390", "notional 200 + 190");
// Short, 4 levels, fees, qty step 0.001 → risk never above budget
sc = P.scaledEntries({ side: "SHORT", stop: "110", risk: "100", feeInPct: "0.05", feeOutPct: "0.05", qtyStep: "0.001",
  levels: [{ price: "100", share: "25" }, { price: "102", share: "25" }, { price: "104", share: "25" }, { price: "106", share: "25" }] });
is(sc.rows.length, 4, "4 levels");
is(Number(sc.totalRisk) <= 100, true, "rounded risk not above budget");
is(Number(sc.totalRisk) > 99, true, "rounded risk close to budget");
is(/^\d+(\.\d{1,3})?$/.test(sc.rows[0].qty), true, "qty rounded to step 0.001");
throws(() => P.scaledEntries({ side: "LONG", stop: "100", risk: "10", levels: [{ price: "99", share: "100" }] }), "STOP_SIDE", "entry below stop for long");

// --- ATR stop ---
let as = P.atrStop({ side: "LONG", entry: "100", atr: "2.5", mult: "1.5" });
is(as.stop, "96.25", "long stop = 100 − 1.5 × 2.5");
is(as.pct, "3.75", "distance 3.75 %");
as = P.atrStop({ side: "SHORT", entry: "0.1", atr: "0.01", mult: "2" });
is(as.stop, "0.12", "short stop exact 0.1 + 0.02");
throws(() => P.atrStop({ side: "LONG", entry: "1", atr: "1", mult: "2" }), "STOP_NEG", "stop below zero");

// --- portfolio risk ---
const pr = P.portfolioRisk({ account: "10000", corr: { "BTC|ETH": 0.85, "BTC|XAU": 0.1 }, positions: [
  { market: "BTC", side: "LONG", entry: "50000", stop: "49000", qty: "0.05" },
  { market: "ETH", side: "LONG", entry: "3000", stop: "2900", qty: "0.5" },
  { market: "XAU", side: "LONG", entry: "2000", stop: "1990", qty: "1" },
  { market: "SOL", side: "SHORT", entry: "100", qty: "1" }
] });
is(pr.rows[0].risk, "50", "BTC risk 50");
is(pr.rows[1].risk, "50", "ETH risk 50");
is(pr.total, "110", "total risk 110");
is(pr.pct, "1.1", "1.1 % of account");
is(pr.noStop.length, 1, "position without stop flagged");
is(pr.warnings.length, 1, "one correlation warning");
is(pr.warnings[0].a + pr.warnings[0].b, "BTCETH", "warning BTC/ETH (same side, r > 0.7)");
const pr2 = P.portfolioRisk({ account: "1000", corr: { "BTC|ETH": 0.9 }, positions: [
  { market: "BTC", side: "LONG", entry: "100", stop: "99", qty: "1" },
  { market: "ETH", side: "SHORT", entry: "100", stop: "101", qty: "1" }
] });
is(pr2.warnings.length, 0, "opposite sides → no warning");

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
