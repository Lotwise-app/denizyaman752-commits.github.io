#!/usr/bin/env node
/**
 * v3.1.0 paper engine with CFD orders: bid/ask spread, slippage, commission per lot or per notional,
 * account-currency conversion, stop-out, closed market. Every expected value is worked out by hand.
 * Runs against the built paper.js / cfd-math.js (repo root, after npm run build).
 */
const path = require("path");
const root = path.resolve(__dirname, "..", process.argv[2] || ".");
const P = require(path.join(root, "paper.js"));
const C = require(path.join(root, "cfd-math.js"));
const { D } = require(path.join(root, "engine.js"));

let passed = 0, failed = 0;
function eq(a, b, msg) {
  const av = a && a.toPlain ? a.toPlain() : String(a);
  const bv = b && b.toPlain ? b.toPlain() : String(b);
  const ok = D(av).sub(bv).abs().le("1e-18");
  if (ok) passed++; else { failed++; console.error("FAIL:", msg + ": got " + av + ", want " + b); }
}
function is(a, b, msg) { if (a === b) passed++; else { failed++; console.error("FAIL:", msg + ": got " + JSON.stringify(a) + ", want " + JSON.stringify(b)); } }
function throwsCode(fn, code, msg) {
  try { fn(); failed++; console.error("FAIL:", msg + ": no error"); }
  catch (e) { if (e.message === code) passed++; else { failed++; console.error("FAIL:", msg + ": got " + e.message + ", want " + code); } }
}

const icRaw = C.paperSpec(C.resolve("icmarkets", "raw", "EURUSD"), "USD", {}, "0");
eq(icRaw.half, "0.000005", "IC Raw half spread (0.1 pip / 2)");
eq(icRaw.commUnit, "0.000035", "IC Raw 3.5 USD / 100000 units");
eq(icRaw.levMax, "5000", "IC broker maximum leverage");

// 1 ── Long 0.5 lots EURUSD, take profit on the bid
{ const st = P.newAccount("10000");
  const p = P.marketOrder(st, { side: "LONG", qty: "50000", lev: "30", sl: "1.08300", tp: "1.08900", cfd: icRaw, symbol: "EURUSD", exchange: "icmarkets" }, "1.08500", 0);
  eq(p.entry, "1.085005", "long fills at ask = mid + half spread");
  eq(p.entryFee, "1.75", "commission 50000 × 0.000035");
  eq(p.margin, D("54250.25").div("30"), "margin = 50000 × 1.085005 / 30");
  eq(st.cash, D("10000").sub(D("54250.25").div("30")).sub("1.75"), "cash after open");
  eq(p.plannedRisk, "103.75", "planned risk = (1.085005 − 1.083) × 50000 + 2 × 1.75");
  eq(P.unrealized(st, "1.08600"), "49.5", "unrealized on the bid: (1.085995 − 1.085005) × 50000");
  const ev = P.onCandle(st, { o: "1.0855", h: "1.0892", l: "1.0850", c: "1.0890" }, 60000);
  const t = ev[0].trade;
  is(t.reason, "TP", "take profit reached on the bid (1.089195 ≥ 1.089)");
  eq(t.exit, "1.089", "TP fills at the level");
  eq(t.gross, "199.75", "gross = (1.089 − 1.085005) × 50000");
  eq(t.fees, "3.5", "commission both sides");
  eq(t.net, "196.25", "net");
  eq(t.lots, "0.5", "lots in the journal");
  eq(t.spread, "0.5", "spread cost 50000 × 0.00001");
  eq(st.cash, "10196.25", "cash = start + net");
}

// 2 ── TP is NOT reached when only the mid touches it (bid is half a spread lower)
{ const st = P.newAccount("10000");
  P.marketOrder(st, { side: "LONG", qty: "50000", lev: "30", tp: "1.08900", cfd: icRaw }, "1.08500", 0);
  const ev = P.onCandle(st, { o: "1.0880", h: "1.089004", l: "1.0870", c: "1.0885" }, 60000);
  is(ev.length, 0, "bid high 1.088999 < TP → no exit");
  const tr = P.closePosition(st, "1.08600", 120000, "MANUAL");
  eq(tr.exit, "1.085995", "manual close sells at the bid");
  eq(tr.gross, "49.5", "manual close gross");
}

// 3 ── Short 1 lot USDJPY in a USD account, stop on the ask, slippage 0.5 pip, own spread 1 pip
{ const spec = C.resolve("icmarkets", "standard", "USDJPY", { overrides: { spread: "1" } });
  const cfd = C.paperSpec(spec, "USD", { USDJPY: "150" }, "0.5");
  eq(cfd.half, "0.005", "half of 1 pip (0.01)");
  eq(cfd.slip, "0.005", "0.5 pip slippage");
  eq(cfd.commUnit, "0", "IC Standard: no commission");
  const st = P.newAccount("10000");
  const p = P.marketOrder(st, { side: "SHORT", qty: "100000", lev: "30", sl: "150.300", cfd: cfd }, "150.000", 0);
  eq(p.entry, "149.99", "short fills at bid − slippage = 150 − 0.005 − 0.005");
  eq(p.margin, D("14999000").mul(D("1").div("150")).div("30"), "margin in USD = 100000 × 149.99 / 150 / 30");
  const ev = P.onCandle(st, { o: "150.1", h: "150.296", l: "150.0", c: "150.2" }, 60000);
  const t = ev[0].trade;
  is(t.reason, "SL", "stop reached on the ask (150.301 ≥ 150.3)");
  eq(t.exit, "150.305", "stop fills with slippage");
  eq(t.gross, "-210", "gross = (149.99 − 150.305) × 100000 / 150 = −210 USD");
  eq(t.r, "-1", "planned stop → −1 R");
}

// 4 ── Closed market: no exits while closed, gap fill when it opens again
{ const st = P.newAccount("10000");
  P.marketOrder(st, { side: "LONG", qty: "50000", lev: "30", sl: "1.08300", cfd: icRaw }, "1.08500", 0);
  const ev = P.onCandle(st, { o: "1.0840", h: "1.0845", l: "1.0800", c: "1.0810" }, 60000, { closed: true });
  is(ev.length === 1 && ev[0].type, "CLOSED", "closed market event");
  is(!!st.position, true, "position still open while closed");
  const ev2 = P.onCandle(st, { o: "1.0800", h: "1.0810", l: "1.0790", c: "1.0805" }, 120000);
  is(ev2[0].trade.reason, "SL", "stop at the reopening gap");
  eq(ev2[0].trade.exit, "1.079995", "gap fill at the bid open (1.08 − 0.000005)");
}

// 5 ── Limit Long fills when the ASK reaches the limit
{ const st = P.newAccount("10000");
  P.limitOrder(st, { side: "LONG", qty: "50000", lev: "30", price: "1.08400", cfd: icRaw }, 0);
  eq(st.orders[0].reserved, D("54200").div("30").add("1.75"), "reserved = margin at limit + commission");
  let ev = P.onCandle(st, { o: "1.0850", h: "1.0852", l: "1.083996", c: "1.0845" }, 60000);
  is(ev.length, 0, "ask low 1.084001 > limit → no fill");
  ev = P.onCandle(st, { o: "1.0845", h: "1.0846", l: "1.0839", c: "1.0842" }, 120000);
  is(ev[0].type, "FILL", "ask low 1.083905 ≤ limit → fill");
  eq(st.position.entry, "1.084", "fills at the limit");
}

// 6 ── XM Zero: commission per side as share of notional (3.5 USD per 100 000 USD)
{ const xm = C.paperSpec(C.resolve("xm", "zero", "EURUSD"), "USD", {}, "0");
  const st = P.newAccount("10000");
  const p = P.marketOrder(st, { side: "LONG", qty: "100000", lev: "30", cfd: xm }, "1.1", 0);
  eq(p.entryFee, "3.85", "1 lot at 1.10 = 110 000 USD → 3.85 USD");
}

// 7 ── Stop-out (cross margin, IC Markets 50 %)
{ const st = P.newAccount("1000");
  const p = P.marketOrder(st, { side: "LONG", qty: "100000", lev: "500", cfd: icRaw }, "1.1", 0);
  eq(p.margin, "220.001", "margin 110000.5 / 500");
  eq(st.cash, "776.499", "cash 1000 − 220.001 − 3.5");
  eq(p.liq, "1.091140005", "stop-out price 1.100005 − (776.499 + 220.001 − 110.0005) / 100000");
  const ev = P.onCandle(st, { o: "1.0950", h: "1.0960", l: "1.0900", c: "1.0910" }, 60000);
  const t = ev[0].trade;
  is(t.reason, "LIQ", "stopped out");
  eq(t.gross, "-886.4995", "loss down to the stop-out level");
  eq(st.cash, "106.5005", "equity = 50 % of margin − closing commission");
}

// 8 ── Validation
{ const st = P.newAccount("10000");
  throwsCode(() => P.marketOrder(st, { side: "LONG", qty: "1000", lev: "6000", cfd: icRaw }, "1.1", 0), "LEVERAGE", "above broker maximum");
  throwsCode(() => P.marketOrder(st, { side: "LONG", qty: "1000", lev: "30", sl: "1.2", cfd: icRaw }, "1.1", 0), "SL_LONG", "stop above price");
  throwsCode(() => P.marketOrder(st, { side: "LONG", qty: "1500", lev: "30", cfd: icRaw, spec: { step: "1000", minQty: "1000" } }, "1.1", 0), "STEP", "lot step");
  throwsCode(() => P.marketOrder(st, { side: "LONG", qty: "500", lev: "30", cfd: icRaw, spec: { step: "1000", minQty: "1000" } }, "1.1", 0), "MIN_QTY", "minimum lot");
  throwsCode(() => P.marketOrder(st, { side: "LONG", qty: "10000000", lev: "30", cfd: icRaw }, "1.1", 0), "CASH", "not enough margin");
}

// 9 ── Replay: closed callback and no funding for CFD
{ const st = P.newAccount("10000");
  P.marketOrder(st, { side: "LONG", qty: "50000", lev: "30", sl: "1.08300", cfd: icRaw }, "1.08500", 0);
  const r = new P.Replay([{ t: 0, o: "1.085", h: "1.085", l: "1.085", c: "1.085" }, { t: 60000, o: "1.08", h: "1.08", l: "1.07", c: "1.075" }], 0);
  const ev = r.step(st, 60000, [{ t: 90000, rate: "0.01" }], () => true);
  is(ev[0].type, "CLOSED", "replay step while closed");
  eq(st.position.funding, "0", "no funding on CFD");
  const back = r.back();
  is(!!back.position, true, "back restores the position");
}

// 10 ── Labels
P.registerCfd("testbroker", { name: "Test", cfd: true, source: () => ({ name: "Kraken" }) });
is(P.pairLabel("testbroker", "EURUSD"), "EURUSD", "CFD pair label");
is(P.chartTitle("testbroker", "EURUSD", "5m"), "Test · EURUSD CFD (Kraken) · 5m", "CFD chart title");
is(P.EXCHANGE_ORDER.indexOf("testbroker"), -1, "CFD venue not in crypto exchange order");
is(P.CFD_ORDER.indexOf("testbroker") >= 0, true, "CFD venue in CFD order");
is(P.isCfd("okx"), false, "okx is not CFD");

console.log(`cfd_paper_test: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
