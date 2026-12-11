/* Unit tests for pro-journal.js: CSV import (Binance/Bybit/OKX + manual mapping), duplicates, analyses. */
const fs = require("fs");
const path = require("path");
const dir = path.resolve(process.argv[2] || ".");
const J = require(path.join(dir, "pro-journal.js"));
const FIX = path.join(__dirname, "fixtures");
const read = f => fs.readFileSync(path.join(FIX, f), "utf8");

let failed = 0, passed = 0;
function is(a, e, msg) {
  if (a === e) passed++;
  else { failed++; console.log("FAIL " + msg + ": got " + JSON.stringify(a) + ", expected " + JSON.stringify(e)); }
}
function ok(c, msg) { if (c) passed++; else { failed++; console.log("FAIL " + msg); } }
function close(a, e, msg) { if (a != null && Math.abs(a - e) < 1e-9) passed++; else { failed++; console.log("FAIL " + msg + ": got " + a + ", expected " + e); } }

// --- parsing primitives ---
is(J.parseCSV('a,b\n"x, y","say ""hi"""\n').rows[1][0], "x, y", "quoted comma");
is(J.parseCSV('a,b\n"x, y","say ""hi"""\n').rows[1][1], 'say "hi"', "escaped quote");
is(J.parseCSV("a;b\r\n1;2\r\n").delimiter, ";", "semicolon detected");
is(J.parseNum("1,234.5"), "1234.5", "thousands comma");
is(J.parseNum("1.234,5"), "1234.5", "decimal comma with thousands dot");
is(J.parseNum("600,5"), "600.5", "decimal comma");
is(J.parseNum("-12.3 USDT"), "-12.3", "unit suffix stripped");
is(J.parseNum("abc"), null, "not a number");
is(J.parseTime("2026-11-02 08:15:00"), Date.UTC(2026, 10, 2, 8, 15), "time UTC");
is(J.parseTime("10.11.2026 09:00"), Date.UTC(2026, 10, 10, 9, 0), "DD.MM.YYYY time");
is(J.parseTime("1793606400000"), 1793606400000, "epoch ms");
is(J.parseTime("2026-11-02T08:15:00+02:00"), Date.UTC(2026, 10, 2, 6, 15), "offset applied");
is(J.baseOf("BTC-USDT-SWAP"), "BTC", "OKX symbol");
is(J.baseOf("1000PEPEUSDT"), "1000PEPE", "Binance numeric prefix symbol");
is(J.sideOf("Close Short"), "SHORT", "Bybit closing direction");
is(J.sideOf("SELL", true), "LONG", "closing SELL fill → long position");

// --- Binance Futures fills ---
const bin = J.importText(read("binance_futures_trades.csv"));
is(bin.preset, "binance", "Binance detected");
is(bin.trades.length, 4, "4 closed trades from 8 fills");
is(bin.opening, 4, "4 opening fills skipped");
is(bin.trades[0].side, "LONG", "BTC long");
is(bin.trades[0].entry, "60000", "entry derived from exit − PnL/qty");
is(bin.trades[0].openTime, Date.UTC(2026, 10, 2, 8, 15), "open time = opening fill");
is(bin.trades[1].side, "SHORT", "ETH short (closing BUY)");
is(bin.trades[1].entry, "3000", "short entry derived");
is(bin.trades[3].side, "SHORT", "BTC short");

// --- Bybit closed P&L ---
const by = J.importText(read("bybit_closed_pnl.csv"));
is(by.preset, "bybit", "Bybit detected");
is(by.trades.length, 4, "4 Bybit trades");
is(by.trades[1].side, "SHORT", "Close Short → SHORT");
is(by.trades[3].market, "DOGE", "quoted symbol parsed");
is(by.trades[0].pnl, "19.5", "closed P&L kept");

// --- OKX position history ---
const ok1 = J.importText(read("okx_position_history.csv"));
is(ok1.preset, "okx", "OKX detected");
is(ok1.trades.length, 3, "3 OKX trades");
is(ok1.trades[2].market, "XAU", "gold market");
is(ok1.trades[1].pnl, "-49.03", "realized PnL (after fees) used");
is(ok1.trades[0].openTime, Date.UTC(2026, 10, 9, 8, 0), "OKX open time");

// --- unknown → manual mapping ---
const cu = J.importText(read("custom_trades.csv"));
is(cu.error, "UNKNOWN_FORMAT", "custom CSV needs manual mapping");
const man = J.importText(read("custom_trades.csv"), { preset: "manual", mapping: { market: 0, side: 1, qty: 2, entry: 3, exit: 4, pnl: 5, closeTime: 6 }, exchange: "Other" });
is(man.trades.length, 2, "manual mapping imports 2 trades");
is(man.trades[0].entry, "600.5", "decimal comma in manual import");
is(man.trades[1].side, "SHORT", "manual side");

// --- duplicates ---
let m = J.merge([], bin.trades);
is(m.added, 4, "first import adds 4");
m = J.merge(m.merged, J.importText(read("binance_futures_trades.csv")).trades);
is(m.added, 0, "re-import adds nothing");
is(m.duplicates, 4, "4 duplicates detected");
m = J.merge(m.merged, by.trades.concat(ok1.trades));
is(m.merged.length, 11, "11 trades after 3 exchanges");
ok(m.merged.every((t, i, a) => i === 0 || a[i - 1].closeTime <= t.closeTime), "merged sorted by close time");

// --- analyses (1R = 10 USDT) ---
const all = m.merged;
const hist = J.rHistogram(all, 10, 0.5, -3, 5);
is(hist.reduce((s, b) => s + b.count, 0), 11, "histogram counts all trades");
const binOf = r => hist.findIndex(b => r >= b.from - 1e-9 && r < b.to - 1e-9);
is(hist[binOf(1.2)].count >= 1, true, "+1.2R in its bin");
is(hist[hist.length - 1].count, 1, "+4.92R lands in the last bin (4.5..5)");
is(hist[0].count, 1, "−4.9R clipped into the first bin");
const hm = J.heatmap(all, 10);
is(hm[0][10].count, 1, "Monday 10:00 UTC (Nov 2) has 1 trade");
is(hm.reduce((s, row) => s + row.reduce((x, c) => x + c.count, 0), 0), 11, "heatmap counts all trades");
const bySide = J.groupBy(all, t => t.side, 10);
is(bySide.length, 2, "two sides");
const byMarket = J.groupBy(all, t => t.market, 10);
is(byMarket.find(g => g.key === "BTC").count, 4, "BTC 4 trades");
const eq = J.equityCurve(all, 1000);
close(eq.end, 1000 + all.reduce((s, t) => s + Number(t.pnl), 0), "equity end = start + sum PnL");
ok(eq.maxDd > 0, "drawdown > 0");
const st = J.streaks([{ closeTime: 1, pnl: "1" }, { closeTime: 2, pnl: "2" }, { closeTime: 3, pnl: "-1" }, { closeTime: 4, pnl: "-1" }, { closeTime: 5, pnl: "-3" }, { closeTime: 6, pnl: "4" }]);
is(st.win, 2, "longest win streak 2");
is(st.loss, 3, "longest loss streak 3");
const sum = J.summary(all, 10);
is(sum.trades, 11, "summary trades");

// --- MAE / MFE ---
const tr = { side: "LONG", entry: "100", qty: "2", openTime: 1000, closeTime: 5000 };
const candles = [
  { t: 0, h: 101, l: 99, c: 100 },     // overlaps open (t + tf > open)
  { t: 2000, h: 104, l: 97, c: 103 },
  { t: 4000, h: 106, l: 98, c: 105 },
  { t: 6000, h: 200, l: 1, c: 100 }    // after close → ignored
];
const mm = J.maeMfe(tr, candles, 10, 2000);
close(mm.mae, 0.6, "MAE (100 − 97) × 2 / 10 = 0.6R");
close(mm.mfe, 1.2, "MFE (106 − 100) × 2 / 10 = 1.2R");
const ms = J.maeMfe({ side: "SHORT", entry: "100", qty: "1", openTime: 1000, closeTime: 5000 }, candles, 10, 2000);
close(ms.mae, 0.6, "short MAE (106 − 100) / 10");
close(ms.mfe, 0.3, "short MFE (100 − 97) / 10");
is(J.maeMfe({ side: "LONG", entry: "1", qty: "1", openTime: null, closeTime: 1 }, candles, 10), null, "no open time → no MAE/MFE");

// --- CSV export ---
const csv = J.toCSV(all, 10, false);
ok(csv.split("\r\n")[0].indexOf("close_time_utc") > 0, "export header");
is(csv.trim().split("\r\n").length, 12, "header + 11 rows");
const csvDe = J.toCSV([{ exchange: "=HYPERLINK(1)", market: "BTC", side: "LONG", closeTime: 0, entry: "1.5", exit: "2", qty: "1", pnl: "0.5" }], 1, true);
ok(csvDe.indexOf("'=HYPERLINK") >= 0, "formula injection neutralized");
ok(csvDe.indexOf(";1,5;") >= 0, "decimal comma export");
// re-import of our own export works (manual mapping not needed: has entry/exit/qty/pnl columns)
const back = J.importText(J.toCSV(all, 10, false), { preset: "manual", mapping: { exchange: 0, market: 1, side: 2, openTime: 3, closeTime: 4, entry: 5, exit: 6, qty: 7, pnl: 8, fee: 9 } });
is(back.trades.length, 11, "own export can be imported again");

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
