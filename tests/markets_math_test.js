/* Unit tests for markets-math.js + calendar-data.js */
const path = require("path");
const dir = path.resolve(process.argv[2] || ".");
const M = require(path.join(dir, "markets-math.js"));
const C = require(path.join(dir, "calendar-data.js"));

let failed = 0, passed = 0;
function is(a, e, msg) {
  if (a === e) passed++;
  else { failed++; console.log("FAIL " + msg + ": got " + JSON.stringify(a) + ", expected " + JSON.stringify(e)); }
}
function ok(cond, msg) {
  if (cond) passed++;
  else { failed++; console.log("FAIL " + msg); }
}
function close(a, e, msg) {
  if (a != null && Math.abs(a - e) < 1e-9) passed++;
  else { failed++; console.log("FAIL " + msg + ": got " + a + ", expected " + e); }
}

// Fixed candles: hourly for a known week
// Wednesday 2026-12-09 12:00 UTC as "now"
const now = Date.UTC(2026, 11, 9, 12, 0, 0); // Dec 9 2026 12:00 UTC (Wed)
function candle(dayOffset, hour, o, h, l, c) {
  const t = Date.UTC(2026, 11, 7 + dayOffset, hour, 0, 0); // from Dec 7
  return { t: t, o: o, h: h, l: l, c: c };
}

// Build dense 1h candles Mon Dec 7 → Wed Dec 9 noon
const candles = [];
for (let d = 0; d <= 2; d++) {
  for (let h = 0; h < 24; h++) {
    if (d === 2 && h > 12) break;
    const base = 100 + d * 10 + h * 0.1;
    candles.push(candle(d, h, base, base + 2, base - 1, base + 0.5));
  }
}
// Boost Monday Asia high and Tuesday London low for assertions
candles.forEach(function (c) {
  const p = M.utcParts(c.t);
  if (p.day === 7 && p.h >= 0 && p.h < 8) { c.h = 200; } // Mon Asia
  if (p.day === 8 && p.h >= 7 && p.h < 16) { c.l = 50; } // Tue London
});

// Day bounds
is(M.dayStartUtc(now), Date.UTC(2026, 11, 9), "day start Wed");
is(M.prevDayStartUtc(now), Date.UTC(2026, 11, 8), "prev day Tue");
is(M.weekStartUtc(now), Date.UTC(2026, 11, 7), "week start Mon Dec 7");
is(M.monthStartUtc(now), Date.UTC(2026, 11, 1), "month start Dec 1");

// Prev day = Tuesday Dec 8
const prev = M.prevDayStats(candles, now);
ok(prev && prev.high >= 100, "prev day high exists");
ok(prev && prev.low <= 50, "prev day includes London low 50");

// Week includes Monday Asia high 200
const week = M.weekStats(candles, now);
ok(week && week.high >= 200, "week high includes Mon Asia 200");
ok(week && week.low <= 50, "week low includes Tue London 50");

// Sessions at Wed 12:00 UTC → Asia done, London+NY active
const sess = M.sessionStats(candles, now);
const byId = {};
sess.forEach(function (s) { byId[s.id] = s; });
is(byId.asia.active, false, "Asia not active at 12");
is(byId.london.active, true, "London active at 12");
is(byId.newyork.active, false, "NY not yet at 12"); // 13–22
const sessNy = M.sessionStats(candles, Date.UTC(2026, 11, 9, 14, 0, 0));
ok(sessNy.filter(function (s) { return s.active; }).map(function (s) { return s.id; }).indexOf("newyork") >= 0, "NY active at 14");
ok(sessNy.filter(function (s) { return s.active; }).map(function (s) { return s.id; }).indexOf("london") >= 0, "London still active at 14");

// Change since midnight: first Wed candle open vs last
const last = candles[candles.length - 1].c;
const chg = M.changeSinceUtcMidnight(candles, last, now);
ok(chg != null && isFinite(chg), "change since midnight computed");

// Calendar: only file entries; FOMC Dec 9 2026 present
ok(C.events.length > 20, "calendar has many official entries");
ok(C.events.every(function (e) { return e.utc && e.sourceUrl && e.kind; }), "calendar shape");
const fomcDec = C.events.filter(function (e) { return e.kind === "fomc" && e.utc.indexOf("2026-12-09") === 0; });
is(fomcDec.length, 1, "FOMC 2026-12-09 decision in file");
const today = C.filterToday(Date.UTC(2026, 11, 10, 12, 0, 0)); // Dec 10 → CPI
ok(today.some(function (e) { return e.kind === "cpi"; }), "Dec 10 filter includes CPI");
const weekEv = C.filterThisWeek(now);
ok(weekEv.every(function (e) {
  return C.events.some(function (x) { return x.utc === e.utc; });
}), "week filter only uses file entries");
const next = C.nextImportant(Date.UTC(2026, 11, 7, 0, 0, 0));
ok(next && Date.parse(next.utc) >= Date.UTC(2026, 11, 7), "next event in future");

// ET→UTC: winter FOMC 14:00 EST = 19:00Z; summer 14:00 EDT = 18:00Z
is(C.etToUtcIso(2026, 12, 9, 14, 0), "2026-12-09T19:00:00Z", "Dec FOMC 14:00 EST→19Z");
is(C.etToUtcIso(2026, 6, 17, 14, 0), "2026-06-17T18:00:00Z", "Jun FOMC 14:00 EDT→18Z");
is(C.etToUtcIso(2026, 12, 10, 8, 30), "2026-12-10T13:30:00Z", "CPI 08:30 EST→13:30Z");

// Correlation / beta with fixed return series
{
  const btc = [];
  const twin = [];
  const double = [];
  let px = 100;
  let py = 100;
  let pz = 100;
  // 10 synthetic daily candles with known moves
  const moves = [1, -2, 3, -1, 2, 0.5, -0.5, 1.5, -3, 2];
  for (let i = 0; i < moves.length; i++) {
    const t = Date.UTC(2026, 0, i + 1);
    const m = moves[i];
    px = px * (1 + m / 100);
    py = py * (1 + m / 100); // identical → corr 1, beta 1
    pz = pz * (1 + (2 * m) / 100); // double → beta 2
    btc.push({ t: t, o: px, h: px, l: px, c: px });
    twin.push({ t: t, o: py, h: py, l: py, c: py });
    double.push({ t: t, o: pz, h: pz, l: pz, c: pz });
  }
  const same = M.btcFollowStats(btc, twin, 30);
  close(same.corr, 1, "identical series corr≈1");
  close(same.beta, 1, "identical series beta≈1");
  is(same.corrWord, "strong", "identical → strong");
  const dbl = M.btcFollowStats(btc, double, 30);
  close(dbl.beta, 2, "double series beta≈2");
  close(dbl.corr, 1, "double series still corr≈1");
  // Upside / downside separation: BTC +1 then coin +2; BTC −1 then coin −3
  const b2 = [
    { t: 1, o: 100, h: 100, l: 100, c: 100 },
    { t: 2, o: 101, h: 101, l: 101, c: 101 },
    { t: 3, o: 99.99, h: 99.99, l: 99.99, c: 99.99 }
  ];
  const c2 = [
    { t: 1, o: 50, h: 50, l: 50, c: 50 },
    { t: 2, o: 51, h: 51, l: 51, c: 51 }, // +2%
    { t: 3, o: 49.47, h: 49.47, l: 49.47, c: 49.47 } // ≈ -3% from 51
  ];
  const ud = M.btcFollowStats(b2, c2, 30);
  ok(ud.avgUp != null && ud.avgUp > 0, "avg on BTC-up days positive");
  ok(ud.avgDown != null && ud.avgDown < 0, "avg on BTC-down days negative");
  ok(Math.abs(ud.avgUp - 2) < 0.05, "up-day ≈ +2%");
  ok(Math.abs(ud.avgDown + 3) < 0.1, "down-day ≈ −3%");
  ok(ud.avgUpBtc != null && ud.avgUpBtc > 0, "BTC avg on up days present");
  ok(ud.avgDownBtc != null && ud.avgDownBtc < 0, "BTC avg on down days present");
  ok(Math.abs(ud.avgUpBtc - 1) < 0.05, "BTC up-day ≈ +1%");
  is(M.corrWord(0.8), "strong", "corrWord strong");
  is(M.corrWord(0.5), "medium", "corrWord medium");
  is(M.corrWord(0.2), "weak", "corrWord weak");
  is(M.betaStrength(1.5), "stronger", "beta > 1.1 → stronger");
  is(M.betaStrength(1.0), "similar", "beta ~1 → similar");
  is(M.betaStrength(0.5), "weaker", "beta < 0.9 → weaker");
  is(M.betaStrength(null), "na", "beta null → na");
}

console.log(passed + " passed, " + failed + " failed");
if (failed) process.exit(1);
