#!/usr/bin/env node
/**
 * v3.1.0 CFD / forex maths: hand-checked values per broker profile (JPY pairs, XAU/XAG, indices,
 * lot rounding, margin, commission, notional commission, currency conversion, trading hours + DST).
 * Runs against the built cfd-math.js (repo root, after npm run build).
 */
const path = require("path");
const root = path.resolve(__dirname, "..", process.argv[2] || ".");
const C = require(path.join(root, "cfd-math.js"));

let passed = 0, failed = 0;
function check(cond, msg) {
  if (cond) passed += 1;
  else { failed += 1; console.error("FAIL:", msg); }
}
function eq(a, b, msg) {
  const av = a && typeof a.toPlain === "function" ? a.toPlain() : a;
  check(av === b, `${msg}: got ${JSON.stringify(av)}, want ${JSON.stringify(b)}`);
}
function fx(a, n, b, msg) { eq(a.toFixed(n), b, msg); }
function throwsCode(fn, code, msg) {
  try { fn(); check(false, msg + ": no error"); } catch (e) { check(e.code === code, `${msg}: code ${e.code}, want ${code}`); }
}
const base = { accCcy: "USD", balance: "10000", riskPct: "1", side: "LONG", rates: {} };
const S = (o) => C.size(Object.assign({}, base, o));

/* --- currency conversion --- */
const rates = { EURUSD: "1.25", USDJPY: "150", GBPUSD: "1.6", USDCHF: "0.8" };
eq(C.rate("USD", "USD", rates), "1", "same currency");
eq(C.rate("EUR", "USD", rates), "1.25", "direct pair");
eq(C.rate("USD", "EUR", rates), "0.8", "inverse pair");
fx(C.rate("JPY", "EUR", rates), 10, "0.0053333333", "cross via USD (1/150/1.25)");
eq(C.convert("100", "GBP", "EUR", rates), "128", "GBP→EUR via USD: 100*1.6/1.25");
throwsCode(() => C.rate("SEK", "USD", rates), "NO_RATE", "missing rate");

/* --- IC Markets Raw EURUSD: 20 pips, 1 % of 10 000 USD, costs included --- */
let r = S({ broker: "icmarkets", account: "raw", symbol: "EURUSD", entry: "1.08500", stop: "1.08300" });
eq(r.distanceUnits, "20", "EURUSD stop in pips");
eq(r.lossPerLot, "200", "EURUSD loss per lot (0.002*100000)");
eq(r.costPerLot, "8", "IC Raw cost/lot = 0.1 pip spread (1) + 2*3.5 commission");
fx(r.rawLots, 6, "0.480769", "raw lots 100/208");
eq(r.lots, "0.48", "rounded down to 0.01 step");
eq(r.actualRisk, "99.84", "risk after rounding 0.48*208");
eq(r.roundingDiff, "-0.16", "rounding changes risk by -0.16");
eq(r.stopLoss, "96", "stop loss money 0.48*200");
eq(r.spreadCost, "0.48", "spread cost money");
eq(r.commission, "3.36", "commission money 0.48*7");
eq(r.costR.toFixed(2), "0.04", "cost in R = 3.84/96");
eq(r.pipValuePerLot, "10", "EURUSD pip value per lot in USD");
eq(r.pipValue, "4.8", "pip value for 0.48 lots");
eq(r.leverage, "30", "ESMA major FX cap 30");
eq(r.margin, "1736", "margin 0.48*100000*1.085/30");
eq(r.units, "48000", "units");

/* without costs */
r = S({ broker: "icmarkets", account: "raw", symbol: "EURUSD", entry: "1.08500", stop: "1.08300", includeCosts: false });
eq(r.lots, "0.5", "without costs exactly 0.5 lots");
eq(r.actualRisk, "100", "risk exactly 100 without costs");

/* IC Standard: no commission, spread 0.8 pip (published minimum) */
r = S({ broker: "icmarkets", account: "standard", symbol: "EURUSD", entry: "1.08500", stop: "1.08300" });
eq(r.costPerLot, "8", "IC Standard: 0.8 pip * 10 = 8, no commission");
check(r.warnings.indexOf("SPREAD_IS_MINIMUM") >= 0, "IC Standard spread flagged as minimum");

/* --- JPY pair: USDJPY short, 30 pips, USD account --- */
r = S({ broker: "icmarkets", account: "standard", symbol: "USDJPY", side: "SHORT", entry: "150.000", stop: "150.300", includeCosts: false, rates });
eq(r.distanceUnits, "30", "USDJPY pips (pip 0.01)");
eq(r.lots, "0.5", "USDJPY lots: 30000 JPY/lot = 200 USD/lot");
fx(r.pipValuePerLot, 4, "6.6667", "USDJPY pip value per lot 1000 JPY / 150");
eq(r.margin.toFixed(2), "1666.67", "USDJPY margin 50000 USD / 30 (notional 7.5M JPY / 150)");
check(r.warnings.indexOf("SPREAD_NOT_VERIFIED") >= 0, "USDJPY spread not verified for IC");

/* EURJPY, EUR account (FP Markets Raw, EUR commission 2.75/side) */
r = S({ broker: "fpmarkets", account: "raw", symbol: "EURJPY", accCcy: "EUR", entry: "160.000", stop: "159.800", rates });
eq(r.lossPerLot.toFixed(6), "106.666667", "EURJPY 20 pips = 20000 JPY → EUR at 150*1.25=187.5");
eq(r.spec.comm.v, "2.75", "FP Raw commission in EUR account");
eq(r.spec.comm.ccy, "EUR", "FP Raw commission currency EUR");
eq(r.commission.div(r.lots).toPlain(), "5.5", "FP Raw round turn 2*2.75 EUR");
eq(r.leverage, "30", "EURJPY is a major (ESMA 30)");

/* AUDJPY is not a major → ESMA 20 */
r = S({ broker: "fpmarkets", account: "standard", symbol: "AUDJPY", entry: "100.000", stop: "99.500", rates: Object.assign({ AUDUSD: "0.65" }, rates) });
eq(r.leverage, "20", "AUD pair ESMA cap 20");

/* --- Gold: Pepperstone Razor, EUR account --- */
r = S({ broker: "pepperstone", account: "razor", symbol: "XAUUSD", accCcy: "EUR", balance: "5000", riskPct: "2", entry: "2400", stop: "2390", rates });
eq(r.spec.contract.v, "100", "Pepperstone XAU 100 oz (cost sheet)");
eq(r.spec.contract.basis, "broker", "XAU contract verified");
eq(r.lossPerLot, "800", "10 USD * 100 oz = 1000 USD = 800 EUR");
eq(r.costPerLot, "25.6", "spread 0.25*100=25 USD + 7 USD = 32 USD = 25.6 EUR");
eq(r.lots, "0.12", "XAU lots 100/825.6 rounded down");
eq(r.actualRisk, "99.072", "XAU risk after rounding");
eq(r.leverage, "20", "ESMA gold cap 20");
eq(r.margin, "1152", "XAU margin 0.12*100*2400*0.8/20");

/* IC Markets XAU: contract not verified → common 100 oz, flagged */
r = S({ broker: "icmarkets", account: "raw", symbol: "XAUUSD", entry: "2400", stop: "2395", includeCosts: false });
eq(r.spec.contract.v, "100", "IC XAU uses common 100 oz");
eq(r.spec.contract.basis, "common", "IC XAU contract basis common");
check(r.warnings.indexOf("CONTRACT_NOT_VERIFIED") >= 0, "IC XAU contract flagged not verified");
eq(r.lots, "0.2", "IC XAU 5 USD * 100 = 500/lot → 0.2 lots");
eq(r.spec.comm.v, "3.5", "IC Raw metals commission 3.5");

/* --- Silver: Exness 5000 oz --- */
r = S({ broker: "exness", account: "raw", symbol: "XAGUSD", entry: "30.00", stop: "29.80", includeCosts: false });
eq(r.lossPerLot, "1000", "XAG 0.2 * 5000 = 1000 USD/lot");
eq(r.lots, "0.1", "XAG lots");
eq(r.leverage, "10", "ESMA silver (other commodity) 10");
eq(r.spec.comm.v, "3.5", "Exness Raw XAG commission 3.5");

/* --- Shares: Exness 100 shares per lot → 0.01 lot steps (not verified) --- */
r = S({ broker: "exness", account: "standard", symbol: "AAPL", entry: "230", stop: "227.7", includeCosts: false });
eq(r.spec.contract.v, "100", "Exness AAPL 100 shares per lot");
eq(r.spec.minLot.v, "0.01", "Exness AAPL min lot 0.01 for block contracts");
check(r.warnings.indexOf("MINLOT_NOT_VERIFIED") >= 0, "Exness AAPL min lot flagged not verified");
eq(r.lots, "0.43", "AAPL 100 / (2.3 * 100) = 0.434 → 0.43 lots");
r = S({ broker: "icmarkets", account: "standard", symbol: "AAPL", entry: "230", stop: "227.7", includeCosts: false });
eq(r.spec.minLot.v, "1", "IC AAPL 1 share per lot keeps min lot 1");
eq(r.lots, "43", "IC AAPL 43 shares");

/* --- Indices --- */
r = S({ broker: "exness", account: "raw", symbol: "US500", entry: "7000", stop: "6990" });
eq(r.spec.minLot.v, "0.14", "Exness US500 min lot 0.14");
eq(r.spec.comm.v, "0.125", "Exness Raw US500 commission 0.125/side");
eq(r.costPerLot, "0.25", "US500 cost = 2*0.125 (spread not published)");
eq(r.lots, "9.7", "US500 100/10.25 = 9.756 → step 0.1 (common)");
r = S({ broker: "icmarkets", account: "raw", symbol: "US500", entry: "7000", stop: "6990", includeCosts: false });
eq(r.spec.spreadPrice, "0.492", "IC US500 average spread 0.492 points");
eq(r.lots, "10", "US500 10 points * 1 USD → 10 lots");
eq(r.leverage, "20", "ESMA major index 20");
eq(r.spec.alias, "US500", "IC alias US500");
eq(C.resolve("icmarkets", "raw", "NAS100").alias, "USTEC", "IC alias USTEC");

r = S({ broker: "pepperstone", account: "standard", symbol: "JP225", entry: "40000", stop: "39900", includeCosts: false, rates });
eq(r.spec.contract.v, "100", "Pepperstone JPN225 100 JPY per point");
eq(r.lossPerLot.toFixed(6), "66.666667", "100 points * 100 JPY = 10000 JPY / 150");
eq(r.lots, "1.5", "JP225 lots");

/* --- notional commission (XM Zero: 3.5 USD per side per 100 000 USD) --- */
const spec = C.resolve("xm", "zero", "EURUSD");
eq(C.commissionSide(spec, "1", "1.1", "USD", {}), "3.85", "XM 1 lot @1.10 = 110000 USD → 3.85");
eq(C.commissionSide(spec, "2", "1.25", "EUR", { EURUSD: "1.25" }), "7", "XM 2 lots @1.25 = 250000 USD = 8.75 USD = 7 EUR");

/* --- lot rounding below minimum --- */
r = S({ broker: "icmarkets", account: "raw", symbol: "EURUSD", balance: "100", riskPct: "1", entry: "1.08500", stop: "1.08300" });
eq(r.lots, "0", "below min lot → 0");
check(r.belowMin && r.warnings.indexOf("BELOW_MIN_LOT") >= 0, "below min lot flagged");
eq(r.minLotRisk, "2.08", "risk at minimum lot 0.01*208");

/* --- leverage modes --- */
r = S({ broker: "icmarkets", account: "raw", symbol: "EURUSD", entry: "1.08500", stop: "1.08300", levMode: "broker" });
eq(r.leverage, "5000", "IC broker maximum 5000");
r = S({ broker: "icmarkets", account: "raw", symbol: "EURUSD", entry: "1.08500", stop: "1.08300", levMode: "custom", lev: "100" });
eq(r.margin, "520.8", "custom 1:100 margin");
throwsCode(() => S({ broker: "xm", account: "zero", symbol: "EURUSD", entry: "1.1", stop: "1.09", levMode: "broker" }), "LEVERAGE_NOT_VERIFIED", "XM leverage not verified");

/* --- take profit, validation --- */
r = S({ broker: "icmarkets", account: "raw", symbol: "EURUSD", entry: "1.08500", stop: "1.08300", tp: "1.08900", includeCosts: false });
eq(r.rr, "2", "R:R 40/20 pips");
eq(r.reward, "200", "reward 0.5 lots * 40 pips * 10");
throwsCode(() => S({ broker: "icmarkets", account: "raw", symbol: "EURUSD", entry: "1.085", stop: "1.086" }), "INVALID_STOP_DIRECTION", "long stop above entry");
throwsCode(() => S({ broker: "icmarkets", account: "raw", symbol: "EURUSD", side: "SHORT", entry: "1.085", stop: "1.086", tp: "1.09" }), "INVALID_TAKE_PROFIT_DIRECTION", "short tp above entry");
throwsCode(() => S({ broker: "icmarkets", account: "raw", symbol: "EURUSD", balance: "0", entry: "1.085", stop: "1.084" }), "BALANCE_POSITIVE", "balance 0");
throwsCode(() => C.resolve("nobroker", "x", "EURUSD"), "UNKNOWN_BROKER", "unknown broker");
throwsCode(() => C.resolve("icmarkets", "raw", "FOO"), "UNKNOWN_SYMBOL", "unknown symbol");

/* user overrides */
r = S({ broker: "icmarkets", account: "standard", symbol: "USDJPY", entry: "150.000", stop: "149.700", rates, overrides: { spread: "1.0", comm: "2" } });
eq(r.spec.spread.basis, "user", "spread override");
fx(r.costPerLot, 4, "10.6667", "override: 1 pip (1000 JPY = 6.6667 USD) + 2*2 USD");

/* --- trading hours with New York DST --- */
eq(C.nyOffset(Date.UTC(2026, 0, 15)), -5, "NY winter offset");
eq(C.nyOffset(Date.UTC(2026, 6, 15)), -4, "NY summer offset");
eq(C.nyOffset(Date.UTC(2026, 2, 8, 6, 59)), -5, "before DST start 2026-03-08 07:00 UTC");
eq(C.nyOffset(Date.UTC(2026, 2, 8, 7, 0)), -4, "at DST start");
eq(C.nyOffset(Date.UTC(2026, 10, 1, 5, 59)), -4, "before DST end 2026-11-01 06:00 UTC");
eq(C.nyOffset(Date.UTC(2026, 10, 1, 6, 0)), -5, "at DST end");
eq(C.tzOffset("server", Date.UTC(2026, 0, 15)), 2, "server GMT+2 in winter");
eq(C.tzOffset("server", Date.UTC(2026, 6, 15)), 3, "server GMT+3 in summer");

const icfx = C.resolve("icmarkets", "raw", "EURUSD").hours;
check(C.isOpen(icfx, Date.UTC(2026, 11, 11, 21, 56)), "IC FX open Fri 21:56 UTC (23:56 server)");
check(!C.isOpen(icfx, Date.UTC(2026, 11, 11, 21, 58)), "IC FX closed Fri 21:58 UTC (23:58 server)");
check(!C.isOpen(icfx, Date.UTC(2026, 11, 12, 12, 0)), "IC FX closed Saturday");
check(!C.isOpen(icfx, Date.UTC(2026, 11, 14, 22, 0)), "IC FX daily gap 00:00–00:01 server");
check(C.isOpen(icfx, Date.UTC(2026, 11, 14, 22, 2)), "IC FX open 00:02 server");
check(!C.isOpen(icfx, Date.UTC(2026, 6, 13, 21, 0)), "IC FX summer gap 21:00 UTC = 00:00 server");
check(C.isOpen(icfx, Date.UTC(2026, 6, 13, 21, 1)), "IC FX summer open 21:01 UTC");
eq(C.nextChange(icfx, Date.UTC(2026, 11, 11, 21, 50)), Date.UTC(2026, 11, 11, 21, 57), "IC FX next change = Friday close");
const wk = C.weekUtc(icfx, Date.UTC(2026, 11, 11));
eq(wk.length, 5, "IC FX five sessions");
eq(wk[0].day + " " + wk[0].from, "0 22:01", "IC FX week opens Sunday 22:01 UTC in winter");
eq(wk[4].toDay + " " + wk[4].to, "5 21:57", "IC FX week closes Friday 21:57 UTC in winter");

const icgold = C.resolve("icmarkets", "raw", "XAUUSD").hours;
check(!C.isOpen(icgold, Date.UTC(2026, 11, 14, 23, 0)), "IC gold closed 01:00 server (opens 01:02)");
check(C.isOpen(icgold, Date.UTC(2026, 11, 14, 23, 2)), "IC gold open 01:02 server");
const icbrent = C.resolve("icmarkets", "raw", "UKOIL").hours;
check(!C.isOpen(icbrent, Date.UTC(2026, 11, 15, 23, 30)), "IC Brent Wed 01:30 server closed (opens 03:00)");
check(!C.isOpen(icbrent, Date.UTC(2026, 11, 14, 23, 30)), "IC Brent Tue 01:30 server closed");
check(C.isOpen(icbrent, Date.UTC(2026, 11, 13, 23, 30)), "IC Brent Mon 01:30 server open (Monday opens 01:00)");

const ppfx = C.resolve("pepperstone", "razor", "EURUSD");
eq(ppfx.hoursBasis, "common", "Pepperstone hours not verified → common FX week");
check(!C.isOpen(ppfx.hours, Date.UTC(2026, 11, 13, 21, 59)), "common FX closed Sun 16:59 NY");
check(C.isOpen(ppfx.hours, Date.UTC(2026, 11, 13, 22, 0)), "common FX open Sun 17:00 NY");
check(!C.isOpen(ppfx.hours, Date.UTC(2026, 11, 11, 22, 0)), "common FX closed Fri 17:00 NY");
const stk = C.resolve("exness", "standard", "AAPL").hours;
check(C.isOpen(stk, Date.UTC(2026, 11, 11, 15, 0)), "US stocks open 10:00 NY");
check(!C.isOpen(stk, Date.UTC(2026, 11, 11, 21, 30)), "US stocks closed 16:30 NY");
check(C.isOpen(stk, Date.UTC(2026, 6, 13, 13, 30)), "US stocks open 09:30 NY in summer (13:30 UTC)");

/* --- paper-engine spec --- */
const ps = C.paperSpec(C.resolve("icmarkets", "raw", "EURUSD"), "USD", {}, "0.5");
eq(ps.half, "0.000005", "half spread 0.05 pip");
eq(ps.slip, "0.00005", "slippage 0.5 pip");
eq(ps.commUnit, "0.000035", "3.5 USD / 100000 units");
eq(ps.stopOut, "0.5", "IC stop-out 50 %");
const px = C.paperSpec(C.resolve("xm", "zero", "EURUSD"), "USD", {}, "0");
eq(px.commRate, "0.000035", "XM notional commission rate");

console.log(`cfd_math_test: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
