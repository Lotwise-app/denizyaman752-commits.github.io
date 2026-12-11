/* Unit tests for pro-math.js: funding annualization per interval, basis, ATR, realized vol, correlation, indicators. */
const path = require("path");
const dir = path.resolve(process.argv[2] || ".");
const M = require(path.join(dir, "pro-math.js"));

let failed = 0, passed = 0;
function ok(cond, msg) {
  if (cond) passed++;
  else { failed++; console.log("FAIL " + msg); }
}
function close(a, e, msg, eps) {
  if (a != null && Math.abs(a - e) < (eps || 1e-9)) passed++;
  else { failed++; console.log("FAIL " + msg + ": got " + a + ", expected " + e); }
}

// --- funding annualization per interval ---
close(M.paymentsPerYear(8), 1095, "8h → 1095 payments/year");
close(M.paymentsPerYear(4), 2190, "4h → 2190 payments/year");
close(M.paymentsPerYear(1), 8760, "1h → 8760 payments/year");
close(M.annualizeFunding(0.0001, 8), 10.95, "0.01 % per 8h → 10.95 % p.a.");
close(M.annualizeFunding(0.0001, 4), 21.9, "0.01 % per 4h → 21.9 % p.a. (not 10.95)");
close(M.annualizeFunding(0.0001, 1), 87.6, "0.01 % per 1h (Hyperliquid) → 87.6 % p.a.");
close(M.annualizeFunding(-0.00005, 8), -5.475, "negative funding stays negative");
close(M.annualizeFunding("0.0002", "2"), 0.0002 * 12 * 365 * 100, "string inputs, 2h interval");
ok(M.annualizeFunding(0.0001, 0) === null, "interval 0 → null");
ok(M.annualizeFunding(null, 8) === null, "missing rate → null");
close(M.intervalFromTimes(1796976000000, 1797004800000), 8, "OKX fundingTime → nextFundingTime = 8h");
close(M.intervalFromTimes(0, 4 * 3600000), 4, "4h gap");
close(M.intervalFromHistory([0, 8, 16, 24, 28].map(h => h * 3600000)), 8, "most common history gap = 8h");
close(M.nextFundingOnGrid(Date.UTC(2026, 0, 1, 5, 30), 8), Date.UTC(2026, 0, 1, 8), "next 8h grid slot");
close(M.nextFundingOnGrid(Date.UTC(2026, 0, 1, 5, 30), 1), Date.UTC(2026, 0, 1, 6), "next hourly slot");

// --- basis ---
close(M.basisPct(101, 100), 1, "basis +1 %");
close(M.basisPct(99.5, 100), -0.5, "basis −0.5 %");
ok(M.basisPct(100, 0) === null, "spot 0 → null");
const now = Date.UTC(2026, 0, 1);
close(M.annualizedBasis(102, 100, now + 73 * 86400000, now), 2 * 365 / 73, "2 % over 73 days → 10 % p.a.");
close(M.annualizedBasis(102, 100, now + 73 * 86400000, now), 10, "annualized basis exact value");
ok(M.annualizedBasis(102, 100, now - 1, now) === null, "expired future → null");

// --- ATR (Wilder) ---
// Constant range candles: h−l = 2, no gaps → ATR = 2
const flat = [];
for (let i = 0; i < 30; i++) flat.push({ t: i * 3600000, o: 100, h: 101, l: 99, c: 100, v: 1 });
close(M.atr(flat, 14), 2, "ATR of constant 2-point range = 2");
ok(M.atrSeries(flat, 14)[12] === null && M.atrSeries(flat, 14)[13] != null, "ATR series starts at candle 14");
// Gap: true range uses previous close
const gap = [{ t: 0, o: 100, h: 101, l: 99, c: 100 }, { t: 1, o: 110, h: 111, l: 109, c: 110 }];
close(M.trueRanges(gap)[1], 11, "true range includes gap from previous close (111 − 100)");
// Known hand-computed Wilder ATR(3)
const c3 = [
  { t: 0, h: 10, l: 8, c: 9 },   // TR 2
  { t: 1, h: 11, l: 9, c: 10 },  // TR max(2, 2, 0) = 2
  { t: 2, h: 13, l: 10, c: 12 }, // TR max(3, 3, 0) = 3 → seed (2+2+3)/3 = 7/3
  { t: 3, h: 12, l: 11, c: 11 }  // TR max(1, 0, 1) = 1 → (7/3·2 + 1)/3 = 17/9
];
close(M.atr(c3, 3), 17 / 9, "Wilder ATR(3) hand example = 17/9");
ok(M.atr(flat.slice(0, 5), 14) === null, "too few candles → null");

// --- realized volatility ---
// Alternating ±1 % log returns: stdev known
const closes = [100];
for (let i = 0; i < 30; i++) closes.push(closes[closes.length - 1] * Math.exp(i % 2 ? -0.01 : 0.01));
const lr = M.logReturns(closes);
close(lr[0], 0.01, "first log return 0.01", 1e-12);
const sd = M.stdev(lr);
close(M.realizedVol(closes, 30), sd * Math.sqrt(365) * 100, "RV = stdev × √365 × 100");
// 30 returns alternating +0.01/−0.01: mean 0, sample var = 30·0.0001/29
close(M.realizedVol(closes, 30), Math.sqrt(30 * 0.0001 / 29) * Math.sqrt(365) * 100, "RV exact for alternating returns", 1e-9);
close(M.realizedVol(closes, 7), Math.sqrt(7 * 0.0001 / 6 - (0.01 * 0.01) / (7 * 6)) * Math.sqrt(365) * 100, "RV over last 7 days uses last 7 returns", 1e-9);
ok(M.realizedVol([100], 7) === null, "one close → null");
const constant = new Array(10).fill(100);
close(M.realizedVol(constant, 7), 0, "constant price → 0 vol");

// --- correlation ---
function daily(arr) { return arr.map((c, i) => ({ t: i * 86400000, o: c, h: c, l: c, c: c })); }
const a = [100], b = [50], cneg = [80];
for (let i = 0; i < 40; i++) {
  const r = Math.sin(i * 1.3) * 0.02;
  a.push(a[a.length - 1] * (1 + r));
  b.push(b[b.length - 1] * (1 + 2 * r));      // same direction, double size
  cneg.push(cneg[cneg.length - 1] * (1 - r));  // mirror
}
close(M.pearson([1, 2, 3, 4], [2, 4, 6, 8]), 1, "pearson perfect +1");
close(M.pearson([1, 2, 3, 4], [8, 6, 4, 2]), -1, "pearson perfect −1");
ok(M.pearson([1, 2], [1, 2]) === null, "pearson needs ≥ 3 points");
ok(M.pearson([1, 1, 1], [1, 2, 3]) === null, "pearson zero variance → null");
const cm = M.correlationMatrix({ A: daily(a), B: daily(b), C: daily(cneg) }, ["A", "B", "C"], 30);
close(cm.m[0][1], 1, "A vs B (same returns × 2) → +1", 1e-9);
close(cm.m[0][2], -1, "A vs mirror → −1", 1e-9);
close(cm.m[1][0], cm.m[0][1], "matrix symmetric");
ok(cm.m[0][0] === 1, "diagonal = 1");
ok(cm.n[0][1] === 30, "30-day window uses 30 aligned returns");
const cmShort = M.correlationMatrix({ A: daily(a.slice(0, 5)), B: daily(b.slice(0, 5)) }, ["A", "B"], 30);
ok(cmShort.m[0][1] === null, "too few common days → null (not shown)");
const al = M.alignedReturns(daily(a), daily(b).filter((_, i) => i !== 10), 90);
ok(al.x.length === 38, "alignment drops days missing in one series (and the day after the gap)");

// --- indicators ---
const e = M.ema([1, 2, 3, 4, 5], 3);
ok(e[0] === null && e[1] === null, "EMA null before n");
close(e[2], 2, "EMA seed = SMA");
close(e[3], 3, "EMA step k=0.5");
close(e[4], 4, "EMA step 2");
const up = []; for (let i = 0; i < 20; i++) up.push(100 + i);
close(M.rsi(up, 14)[19], 100, "RSI only gains = 100");
const mix = [44.34, 44.09, 44.15, 43.61, 44.33, 44.83, 45.10, 45.42, 45.84, 46.08, 45.89, 46.03, 45.61, 46.28, 46.28];
close(M.rsi(mix, 14)[14], 70.464, "RSI(14) classic Wilder example ≈ 70.46", 0.01);
const vw = M.vwap([
  { t: Date.UTC(2026, 0, 1, 22), h: 11, l: 9, c: 10, v: 1 },
  { t: Date.UTC(2026, 0, 1, 23), h: 21, l: 19, c: 20, v: 3 },
  { t: Date.UTC(2026, 0, 2, 0), h: 31, l: 29, c: 30, v: 2 }
]);
close(vw[1], (10 * 1 + 20 * 3) / 4, "VWAP volume-weighted");
close(vw[2], 30, "VWAP resets at 00:00 UTC");
const fib = M.fibLevels(100, 200);
ok(fib.length === 8, "8 Fibonacci levels");
close(fib[4].price, 161.8, "0.618 level", 1e-9);
close(fib[5].price, 170.5, "0.705 level", 1e-9);
close(fib[6].price, 179, "0.79 level", 1e-9);

// --- OI change, liquidations ---
const H = 3600000;
const oi = [{ t: 0, v: 100 }, { t: 23 * H, v: 110 }, { t: 24 * H, v: 121 }];
close(M.changeOver(oi, 1), 10, "OI change 1h");
close(M.changeOver(oi, 24), 21, "OI change 24h");
const liq = [
  { t: 10 * H, side: "long", usd: 1000 },
  { t: 23.5 * H, side: "short", usd: 500 },
  { t: 23.9 * H, side: "long", usd: 250 }
];
const ls = M.liqSums(liq, 24 * H, 9 * H);
close(ls.h1.long, 250, "liq 1h long sum");
close(ls.h1.short, 500, "liq 1h short sum");
close(ls.h24.long, 1250, "liq 24h long sum");
ok(ls.h1.complete === true && ls.h24.complete === false, "24h window marked incomplete when source covers less");

// --- second chart: no future data ---
const m5 = [];
for (let i = 0; i < 36; i++) m5.push({ t: i * 300000, o: i, h: i + 1, l: i - 1, c: i + 0.5, v: 1 });
const h1 = M.aggregate(m5, H, null);
ok(h1.length === 3, "aggregate 36×5m → 3×1h");
const asOf = 26 * 300000; // 2h10m: two 5m candles of hour 3 visible
const syn = M.syncedCandles(h1, H, m5.filter(c => c.t < asOf), asOf);
ok(syn.length === 3 && syn[2].partial === true, "second chart: 2 completed + 1 partial");
close(syn[2].h, 26, "partial candle uses only visible candles (max high of 24,25 → 26)");
ok(syn.every(c => c.t < asOf), "no candle starts after asOf");

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
