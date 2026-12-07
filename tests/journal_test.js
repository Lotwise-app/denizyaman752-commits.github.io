/* Journal metrics & rule-break cost tests. Run: node tests/journal_test.js */
const path = require("path");
const J = require(path.join(__dirname, "..", "src", "journal.js"));
const ENG = require(path.join(__dirname, "..", "src", "engine.js"));
const D = ENG.D;

let failed = 0, passed = 0;
function eq(actual, expected, msg) {
  if (actual && typeof actual === "object" && actual.toPlain) actual = actual.toPlain();
  const ok = (actual === null || expected === null)
    ? actual === expected
    : D(String(actual)).sub(String(expected)).abs().le("1e-12");
  if (ok) passed++; else { failed++; console.log("FAIL " + msg + ": got " + actual + ", expected " + expected); }
}
function is(actual, expected, msg) {
  if (actual === expected) passed++; else { failed++; console.log("FAIL " + msg + ": got " + JSON.stringify(actual) + ", expected " + JSON.stringify(expected)); }
}

/* Gold Short example (hand-calculated, fees 0.05 %, no slippage in journal prices):
   Entry 3769.8, SL 3783.2, qty 0.094 XAU, lev 20, equity 10000, TP 3740, exit = SL.
   stopDist = 3783.2 − 3769.8 = 13.4
   grossRisk = 13.4 × 0.094 = 1.2596
   feeRisk = 3769.8×0.094×0.0005 + 3783.2×0.094×0.0005
           = 0.1771806 + 0.1778104 = 0.354991
   riskUsdt = 1.2596 + 0.354991 = 1.614591
   risk% = 1.614591 / 10000 × 100 = 0.01614591
   Liq Short: 3769.8 × (1 + 1/20 − 0.005) = 3769.8 × 1.045 = 3939.441  (SL 3783.2 < liq → OK)
   Result at exit=SL via tradePnl = −1.614591 USDT = −1 R (initialRisk = riskUsdt)
   Planned CRV gross with TP 3740:
     rewardDist = 3769.8 − 3740 = 29.8 ; grossRR = 29.8 / 13.4 ≈ 2.223880597…
*/
{
  const m = J.computeMetrics({
    side: "SHORT", entry: "3769.8", stop: "3783.2", tp: "3740", exit: "3783.2",
    qty: "0.094", lev: "20", feeIn: "0.05", feeOut: "0.05", equity: "10000", mmr: "0.5"
  });
  eq(m.stopDistance, "13.4", "XAU journal: stop distance");
  eq(m.riskUsdt, "1.614591", "XAU journal: risk USDT incl. fees");
  eq(m.riskPercent, "0.01614591", "XAU journal: risk % of 10k");
  eq(m.liq, "3939.441", "XAU journal: liq price");
  is(m.liqBeforeSl, false, "XAU journal: SL is before liquidation (short)");
  eq(m.resultUsdt, "-1.614591", "XAU journal: result at SL");
  eq(m.resultR, "-1", "XAU journal: result in R vs planned risk");
  eq(m.plannedRR, "2.223880597014925373134328358208", "XAU journal: planned gross CRV");
}

/* Liquidation before SL warning (very high leverage) */
{
  const m = J.computeMetrics({
    side: "SHORT", entry: "3769.8", stop: "3783.2", qty: "0.094", lev: "125",
    feeIn: "0.05", feeOut: "0.05", equity: "10000", mmr: "0.5"
  });
  // liq = 3769.8 × (1 + 1/125 − 0.005) = 3769.8 × 1.003 = 3781.1094 ; SL 3783.2 >= liq → warn
  is(m.liqBeforeSl, true, "high lev: liquidation before SL warned");
}

/* Cost of rule breaks – sample book */
{
  const trades = [
    { resultUsdt: "10", resultR: "1", ruleBreaks: [] },
    { resultUsdt: "-8", resultR: "-1", ruleBreaks: ["highLev"] },
    { resultUsdt: "6", resultR: "0.8", ruleBreaks: [] },
    { resultUsdt: "-12", resultR: "-1.5", ruleBreaks: ["highLev", "chase"] }
  ];
  /* actual total = 10 − 8 + 6 − 12 = −4
     without highLev trades: 10 + 6 = 16
     with highLev sum = −8 + −12 = −20 ; avgR = (−1 + −1.5)/2 = −1.25 */
  const c = J.ruleBreakCost(trades, "highLev");
  eq(c.actualTotal, "-4", "rule-break: actual total");
  eq(c.withSum, "-20", "rule-break: sum WITH highLev");
  eq(c.withoutSum, "16", "rule-break: sum WITHOUT highLev (= counterfactual)");
  eq(c.counterfactualTotal, "16", "rule-break: counterfactual total");
  eq(c.withAvgR, "-1.25", "rule-break: avg R with highLev");
  eq(c.withoutAvgR, "0.9", "rule-break: avg R without highLev");
  is(c.withCount, 2, "rule-break: two trades with highLev");
}

/* Checklist fidelity */
{
  const checklist = J.DEFAULT_CHECKLIST;
  const full = { resultUsdt: "5", resultR: "1", checklist: {} };
  checklist.forEach(c => { full.checklist[c.id] = true; });
  const part = { resultUsdt: "-3", resultR: "-1", checklist: { trend: true } };
  const f = J.checklistFidelity([full, part], checklist);
  eq(f.full.total, "5", "checklist full total");
  eq(f.partial.total, "-3", "checklist partial total");
  is(f.full.count, 1, "one full checklist trade");
}

/* Backup reminder: ≥5 trades AND backup missing/old */
{
  const store = J.emptyStore();
  is(J.needsBackupReminder(store), false, "backup: 0 trades → no banner");
  store.trades = [{}, {}, {}, {}];
  is(J.needsBackupReminder(store), false, "backup: 4 trades → no banner");
  store.trades.push({});
  is(J.needsBackupReminder(store), true, "backup: 5 trades, no backup → banner");
  J.markBackup(store, Date.now());
  is(J.needsBackupReminder(store, Date.now()), false, "backup: fresh backup → no banner");
  store.lastBackupAt = Date.now() - 8 * 86400000;
  is(J.needsBackupReminder(store, Date.now()), true, "backup: 8 days old → banner");
}

/* Custom setups */
{
  const store = J.emptyStore();
  const row = J.addCustomSetup(store, "  My Sweep  ");
  is(!!row && row.name === "My Sweep", true, "custom setup created");
  is(J.setupName(store, row.id), "My Sweep", "custom setup name lookup");
  store.trades.push({ setup: row.id, resultUsdt: "1" });
  is(J.removeCustomSetup(store, row.id).ok, false, "custom setup in use → cannot delete");
  store.trades = [];
  is(J.removeCustomSetup(store, row.id).ok, true, "custom setup unused → deleted");
  is((store.customSetups || []).length, 0, "custom setups empty after delete");
}

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
