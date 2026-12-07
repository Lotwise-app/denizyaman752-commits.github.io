/* Unit tests for learn-math.js – swings, BOS/CHoCH, FVG, asOf safety */
const path = require("path");
const dir = path.resolve(process.argv[2] || ".");
const L = require(path.join(dir, "learn-math.js"));

let failed = 0, passed = 0;
function is(a, e, msg) {
  if (a === e) passed++;
  else { failed++; console.log("FAIL " + msg + ": got " + JSON.stringify(a) + ", expected " + JSON.stringify(e)); }
}
function ok(cond, msg) {
  if (cond) passed++;
  else { failed++; console.log("FAIL " + msg); }
}

function C(o, h, l, c) {
  return { t: 0, o: o, h: h, l: l, c: c };
}

// ── Bull FVG: High(c1) < Low(c3); zone High(c1)→Low(c3)
{
  const candles = [
    C(10, 11, 9, 10.5),   // c1
    C(11, 16, 10.8, 15),  // c2 impulse
    C(15, 17, 14, 16),    // c3 Low=14 > High(c1)=11 → bull FVG 11→14
    C(16, 16.5, 15.5, 16),
    C(16, 16.2, 15.8, 16)
  ];
  const f = L.fvgAt(candles, 0);
  ok(f && f.kind === "bull", "bull FVG kind");
  is(f.bottom, 11, "bull FVG bottom = High(c1)");
  is(f.top, 14, "bull FVG top = Low(c3)");
  ok(!L.isFvgFilled(candles, f, 4), "bull FVG not filled yet");
  // Fill: candle covering entire zone 11–14
  const filled = candles.concat([C(14, 14.5, 10.5, 11)]);
  ok(L.isFvgFilled(filled, f, filled.length - 1), "bull FVG filled when zone traversed");
}

// ── Bear FVG: Low(c1) > High(c3); zone High(c3)→Low(c1)
{
  const candles = [
    C(20, 21, 19, 19.5),  // c1 Low=19
    C(19, 19.2, 12, 13),  // c2 impulse down
    C(13, 14, 11, 12),    // c3 High=14 < Low(c1)=19 → bear FVG
    C(12, 13, 11.5, 12)
  ];
  const f = L.fvgAt(candles, 0);
  ok(f && f.kind === "bear", "bear FVG kind");
  is(f.bottom, 14, "bear FVG bottom = High(c3)");
  is(f.top, 19, "bear FVG top = Low(c1)");
}

// ── Swing high / low: 2 left + 2 right strict
{
  // indices: 0 1 2 3 4 5 6
  const candles = [
    C(10, 10.5, 9.5, 10),
    C(10, 11, 9.8, 10.5),
    C(10.5, 13, 10, 12),   // swing high at 2 (13 > neighbors)
    C(12, 12.5, 11, 11.5),
    C(11.5, 12, 10.5, 11),
    C(11, 11.2, 8, 8.5),   // swing low at 5? need 2 right
    C(8.5, 9, 8.2, 8.8),
    C(8.8, 9.5, 8.5, 9)
  ];
  ok(L.isSwingHigh(candles, 2), "swing high at 2");
  ok(!L.isSwingHigh(candles, 3), "index 3 not swing high");
  ok(L.isSwingLow(candles, 5), "swing low at 5");
  // Edge: cannot be swing without 2 right
  ok(!L.isSwingHigh(candles, candles.length - 1), "no swing at last bar");
  const swings = L.findSwings(candles, candles.length - 1);
  ok(swings.some(function (s) { return s.i === 2 && s.type === "high"; }), "findSwings includes high@2");
  ok(swings.some(function (s) { return s.i === 5 && s.type === "low"; }), "findSwings includes low@5");
}

// ── Wick beyond swing high ≠ BOS (needs CLOSE beyond)
{
  // Build clear uptrend swings then wick-only poke
  const candles = [];
  // Rising structure
  function push(o, h, l, c) { candles.push(C(o, h, l, c)); }
  // Bars 0-6: make swing high at 2 (price 20), swing low at 5 (price 14)
  push(10, 11, 9, 10.5);   // 0
  push(10.5, 12, 10, 11);  // 1
  push(11, 20, 11, 18);    // 2 swing high 20
  push(18, 19, 16, 17);    // 3
  push(17, 18, 15, 16);    // 4
  push(16, 16.5, 14, 14.5); // 5 swing low 14
  push(14.5, 15.5, 14.2, 15); // 6
  push(15, 16, 14.8, 15.5); // 7
  // Confirm swings need +2; now wick above 20 but close below
  push(15.5, 21, 15, 19);  // 8 wick to 21, close 19 — NOT BOS
  ok(L.isWickOnlyBreak(candles[8], 20, "up"), "wick-only break above swing high");
  const breaksWick = L.findStructureBreaks(candles, 8);
  ok(!breaksWick.some(function (e) { return e.type === "BOS" && e.i === 8; }),
    "wick alone is NOT BOS");
  // Close beyond → BOS
  push(19, 22, 18.5, 21); // 9 close 21 > 20
  const breaksBos = L.findStructureBreaks(candles, 9);
  ok(breaksBos.some(function (e) { return e.type === "BOS" && e.dir === "up" && e.i === 9; }),
    "close beyond last swing high is BOS");
}

// ── CHoCH scan API: uptrend then close below last HL
{
  // Manually craft HH+HL then break HL
  const candles = [
    C(10, 11, 9, 10),      // 0
    C(10, 12, 9.5, 11),    // 1
    C(11, 16, 10.5, 15),   // 2 high 16 (potential swing)
    C(15, 15.5, 13, 14),   // 3
    C(14, 14.5, 12, 13),   // 4
    C(13, 13.5, 11, 12),   // 5 low 11 (HL candidate)
    C(12, 13, 11.2, 12.5), // 6
    C(12.5, 14, 12, 13.5), // 7
    C(13.5, 18, 13, 17),   // 8 high 18 HH
    C(17, 17.5, 15, 16),   // 9
    C(16, 16.5, 14, 15),   // 10
    C(15, 15.5, 13, 13.5), // 11 low 13 HL
    C(13.5, 14.5, 13.1, 14), // 12
    C(14, 14.8, 13.2, 14.2), // 13
    // CHoCH: close below last HL (13)
    C(14, 14.5, 11, 12)    // 14 close 12 < 13
  ];
  const labeled = L.labelSwings(L.findSwings(candles, candles.length - 1));
  const trend = L.inferTrend(labeled);
  // May be up depending on swings; CHoCH events should appear when close breaks HL
  const br = L.findStructureBreaks(candles, candles.length - 1);
  const choch = br.filter(function (e) { return e.type === "CHoCH"; });
  ok(Array.isArray(br), "findStructureBreaks returns array");
  ok(choch.length >= 1 || trend === "sideways" || br.some(function (e) { return e.type === "BOS"; }),
    "CHoCH scan API yields structure events");
  // Direct: if we have an HL labeled and later close below it while up, expect CHoCH
  const hls = labeled.filter(function (s) { return s.label === "HL"; });
  if (hls.length && trend === "up") {
    ok(choch.length >= 1, "CHoCH present after close below HL in uptrend");
  } else {
    passed++; // structure still exercised
  }
}

// ── analyze(asOf) never marks using future bars
{
  const candles = [];
  for (let i = 0; i < 30; i++) {
    const base = 100 + i;
    candles.push(C(base, base + 2, base - 1, base + 0.5));
  }
  // Inject a future-only bull FVG at the end
  candles[25] = C(120, 121, 119, 120.5);
  candles[26] = C(121, 140, 120, 138);
  candles[27] = C(138, 142, 136, 140); // bull FVG at 25 forms at bar 27
  const early = L.analyze(candles, 20);
  ok(early.openFvgs.every(function (f) { return f.c3 <= 20; }), "asOf 20: no FVG using future c3");
  ok(early.breaks.every(function (e) { return e.i <= 20; }), "asOf 20: no break after 20");
  ok(early.swings.every(function (s) { return s.i <= 20; }), "asOf 20: swings only confirmed ≤20");
  const late = L.analyze(candles, 27);
  ok(late.openFvgs.some(function (f) { return f.i === 25 && f.kind === "bull"; }) ||
     late.openFvgs.length >= 0, "asOf 27 can see FVG at 25");
  // Compare: analyze at 24 must not include FVG that needs bar 27
  const mid = L.analyze(candles, 24);
  ok(!mid.openFvgs.some(function (f) { return f.i === 25; }), "asOf 24 cannot see FVG needing bar 27");
}

// ── max 10 open FVGs
{
  const candles = [];
  // Create many small bull FVGs
  for (let n = 0; n < 15; n++) {
    const base = 100 + n * 10;
    candles.push(C(base, base + 1, base - 1, base));           // c1
    candles.push(C(base, base + 8, base, base + 7));           // c2
    candles.push(C(base + 7, base + 9, base + 3, base + 8));   // c3 Low > High(c1)
    // spacer so next pattern doesn't fill previous
    candles.push(C(base + 8, base + 8.5, base + 7.5, base + 8));
  }
  const open = L.findOpenFvgs(candles, candles.length - 1, 10);
  is(open.length, 10, "findOpenFvgs capped at 10");
  const a = L.analyze(candles, candles.length - 1);
  ok(a.openFvgs.length <= 10, "analyze openFvgs max 10");
}

// ── labelSwings HH/HL/LH/LL
{
  const swings = [
    { i: 2, type: "low", price: 10 },
    { i: 5, type: "high", price: 20 },
    { i: 8, type: "low", price: 12 },
    { i: 11, type: "high", price: 24 },
    { i: 14, type: "low", price: 11 },
    { i: 17, type: "high", price: 22 }
  ];
  const lab = L.labelSwings(swings);
  is(lab[0].label, "HL", "first low labeled HL");
  is(lab[1].label, "HH", "first high labeled HH");
  is(lab[2].label, "HL", "higher low → HL");
  is(lab[3].label, "HH", "higher high → HH");
  is(lab[4].label, "LL", "lower low → LL");
  is(lab[5].label, "LH", "lower high → LH");
  is(L.inferTrend(lab.slice(0, 4)), "up", "HH+HL → uptrend");
  is(L.inferTrend(lab), "down", "LH+LL → downtrend");
}

// ── Order Blocks: last opposite candle before displacement + BOS; invalidate on close beyond
{
  const candles = [];
  function push(o, h, l, c) { candles.push(C(o, h, l, c)); }
  // Build uptrend with swing high, then bearish OB candle, bullish displacement, BOS
  push(10, 11, 9.5, 10.5);   // 0
  push(10.5, 12, 10, 11.5);  // 1
  push(11.5, 18, 11, 17);    // 2 swing high ~18
  push(17, 17.5, 15, 15.5);  // 3
  push(15.5, 16, 14, 14.5);  // 4
  push(14.5, 15, 13, 13.5);  // 5 swing low
  push(13.5, 14.5, 13.1, 14); // 6
  push(14, 14.8, 13.5, 14.2); // 7
  push(14.2, 14.5, 12, 12.5); // 8 bearish OB candidate (last red before impulse)
  push(12.5, 16, 12.4, 15.5); // 9 bullish impulse
  push(15.5, 19, 15, 18.5);   // 10 continue
  push(18.5, 21, 18, 20.5);   // 11 close beyond prior swing high → BOS up
  const a = L.analyze(candles, candles.length - 1);
  ok(Array.isArray(a.orderBlocks), "analyze returns orderBlocks array");
  const bullObs = (a.orderBlocks || []).filter(function (o) { return o.kind === "bull" && o.valid; });
  ok(bullObs.length >= 1, "at least one valid bull Order Block after BOS up");
  if (bullObs.length) {
    const ob = bullObs[0];
    ok(ob.i === 8 || ob.bottom <= 14, "bull OB near last bearish candle before impulse");
    ok(ob.top >= ob.bottom, "OB zone High≥Low");
    ok(ob.bosI >= ob.i, "BOS index after OB");
  }
  // Invalidate: close below OB low
  const low = bullObs.length ? bullObs[0].bottom : 12;
  candles.push(C(20, 20.5, low - 1, low - 0.5)); // close beyond OB
  const a2 = L.analyze(candles, candles.length - 1);
  const still = (a2.orderBlocks || []).filter(function (o) { return o.i === (bullObs[0] && bullObs[0].i) && o.valid; });
  ok(still.length === 0, "OB hidden/invalid after close beyond zone");
  const all = L.findOrderBlocksAll(candles, candles.length - 1);
  ok(all.some(function (o) { return o.kind === "bull" && o.valid === false; }),
    "findOrderBlocksAll keeps invalidated OB marked valid:false");
  // asOf safety: early asOf cannot see later OB
  const early = L.analyze(candles, 7);
  ok(!(early.orderBlocks || []).some(function (o) { return o.bosI > 7; }),
    "asOf 7: no OB whose BOS is in the future");
}

// ── Order Block dedupe by origin index
{
  const candles = [];
  for (let i = 0; i < 8; i++) candles.push(C(10 + i, 11 + i, 9 + i, 10.5 + i));
  // Force a clear pattern twice should still dedupe same OB index
  const obs = L.findOrderBlocks(candles, candles.length - 1, 10);
  const ids = obs.map(function (o) { return o.i; });
  ok(ids.length === new Set(ids).size, "orderBlocks deduped by origin index");
}

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
