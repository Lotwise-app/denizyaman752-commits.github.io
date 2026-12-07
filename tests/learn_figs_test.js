/* Each Learn diagram's candle array must run through the SAME detection
 * functions as the Practice overlay and find exactly the pattern it shows. */
const path = require("path");
const root = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const L = require(path.join(root, "learn-math.js"));
globalThis.LearnMath = L;
const F = require(path.join(root, "learn-figs.js"));

let passed = 0, failed = 0;
function ok(c, m) { if (c) passed++; else { failed++; console.error("FAIL:", m); } }
function is(a, b, m) { ok(a === b, m + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); }

// Colour rule: green iff close > open, red iff close < open – check rendered SVG
for (const name of F.names) {
  for (const side of ["long", "short"]) {
    const cs = F.candles(name, side);
    const svg = F.render(name, side, {});
    ok(typeof svg === "string" && svg.indexOf("<svg") === 0, name + "/" + side + " renders");
    const rects = [...svg.matchAll(/<rect x="[^"]+" y="[^"]+" width="[^"]+" height="[^"]+" fill="(#[0-9A-F]+)" rx="1" data-i="(\d+)" data-dir="(\w+)"/g)];
    is(rects.length, cs.length, name + "/" + side + " one body per candle");
    rects.forEach(m => {
      const c = cs[Number(m[2])];
      const want = name === "noBos" && Number(m[2]) === 6 ? "#94A3B8" : c.c > c.o ? "#22C55E" : c.c < c.o ? "#EF4444" : "#CBD5E1";
      is(m[1], want, name + "/" + side + " candle " + m[2] + " colour");
    });
    cs.forEach((c, i) => ok(c.h >= Math.max(c.o, c.c) && c.l <= Math.min(c.o, c.c), name + "/" + side + " candle " + i + " valid OHLC"));
  }
}
// Mirrored short candles flip colour
ok(F.candles("bos", "short").every((c, i) => (c.c > c.o) === (F.DATA.bos[i].c < F.DATA.bos[i].o)), "short mirror flips colours");

function dirOf(side) { return side === "short" ? "down" : "up"; }

for (const side of ["long", "short"]) {
  const d = dirOf(side);
  // a) BOS: exactly one, at #6, body close beyond the swing
  {
    const a = F.analyzeFig("bos", side);
    is(a.breaks.length, 1, "bos/" + side + " exactly one structure event");
    const e = a.breaks[0];
    is(e.type, "BOS", "bos/" + side + " type");
    is(e.dir, d, "bos/" + side + " dir");
    is(e.i, 6, "bos/" + side + " index");
    const c = a.candles[6];
    ok(side === "long" ? (c.c > e.level && c.c > c.o) : (c.c < e.level && c.c < c.o), "bos/" + side + " candle BODY closes beyond swing, right colour");
    const sw = a.swings.find(s => s.i === e.swingI);
    ok(sw && L[side === "long" ? "isSwingHigh" : "isSwingLow"](a.candles, sw.i), "bos/" + side + " level is a 2/2 swing");
  }
  // b) No BOS: wick beyond, close inside
  {
    const a = F.analyzeFig("noBos", side);
    is(a.breaks.filter(e => e.type === "BOS").length, 0, "noBos/" + side + " no BOS detected");
    ok(a.wickOnly && a.wickOnly.ok, "noBos/" + side + " wick-only break detected");
  }
  // c) CHoCH: up after LH/LL (long), down after HH/HL (short)
  {
    const a = F.analyzeFig("choch", side);
    const ch = a.breaks.filter(e => e.type === "CHoCH");
    is(ch.length, 1, "choch/" + side + " exactly one CHoCH");
    is(ch[0].dir, d, "choch/" + side + " direction");
    is(ch[0].i, 11, "choch/" + side + " index");
    const sw = a.swings.find(s => s.i === ch[0].swingI);
    is(sw && sw.label, side === "long" ? "LH" : "HL", "choch/" + side + " breaks last " + (side === "long" ? "LH" : "HL"));
    const labels = a.swings.filter(s => s.ref).map(s => s.label).join(",");
    is(labels, side === "long" ? "LH,LL" : "HL,HH", "choch/" + side + " prior structure labels");
    ok(side === "long" ? a.candles[11].c > sw.price : a.candles[11].c < sw.price, "choch/" + side + " close beyond");
  }
  // d) FVG: exactly one, zone c1/c3
  {
    const a = F.analyzeFig("fvg", side);
    is(a.fvgs.length, 1, "fvg/" + side + " exactly one open FVG");
    const f = a.fvgs[0], cs = a.candles;
    is(f.kind, side === "long" ? "bull" : "bear", "fvg/" + side + " kind");
    if (side === "long") { is(f.bottom, cs[f.c1].h, "fvg bull bottom = High(c1)"); is(f.top, cs[f.c3].l, "fvg bull top = Low(c3)"); }
    else { is(f.top, cs[f.c1].l, "fvg bear top = Low(c1)"); is(f.bottom, cs[f.c3].h, "fvg bear bottom = High(c3)"); }
    ok(F.render("fvg", side, {}).indexOf(">FVG<") > 0, "fvg/" + side + " FVG box drawn (not empty)");
  }
  // e) Sweep: exactly one, wick through, close back
  {
    const a = F.analyzeFig("liq", side);
    is(a.sweeps.length, 1, "liq/" + side + " exactly one sweep");
    const s = a.sweeps[0], c = a.candles[s.i];
    is(s.dir, d, "liq/" + side + " dir");
    ok(side === "long" ? (c.l < s.level && c.c > s.level) : (c.h > s.level && c.c < s.level), "liq/" + side + " wick beyond, close back");
    is(a.breaks.length, 0, "liq/" + side + " sweep is not a structure break");
  }
  // f) Order Block: opposite colour OB, 2–3 impulse candles, FVG + BOS
  {
    const a = F.analyzeFig("ob", side);
    is(a.orderBlocks.length, 1, "ob/" + side + " exactly one OB");
    const b = a.orderBlocks[0], cs = a.candles;
    is(b.i, 4, "ob/" + side + " OB candle index");
    ok(side === "long" ? cs[4].c < cs[4].o : cs[4].c > cs[4].o, "ob/" + side + " OB candle is opposite colour");
    const imp = cs.slice(5);
    ok(imp.length >= 2 && imp.length <= 3 && imp.every(c => side === "long" ? c.c > c.o : c.c < c.o), "ob/" + side + " 2–3 impulse candles in direction");
    is(a.breaks.filter(e => e.type === "BOS" && e.dir === d).length, 1, "ob/" + side + " BOS present");
    is(a.fvgs.length, 1, "ob/" + side + " FVG present in impulse");
    ok(a.fvgs[0].c1 >= 4, "ob/" + side + " FVG after OB");
  }
  // g) Flow: 1 sweep → 2 CHoCH → 3 retest → 4 stop beyond sweep extreme
  {
    const a = F.analyzeFig("flow", side);
    const fl = a.flow;
    ok(fl.sweep && fl.choch && fl.zone && fl.retest != null, "flow/" + side + " all steps found");
    is(fl.sweep.i, 12, "flow/" + side + " 1 at sweep candle");
    is(fl.choch.i, 13, "flow/" + side + " 2 at CHoCH candle");
    is(fl.retest, 16, "flow/" + side + " 3 at retest candle");
    ok(fl.sweep.i < fl.choch.i && fl.choch.i < fl.retest, "flow/" + side + " order 1<2<3");
    is(a.sweeps.length, 1, "flow/" + side + " exactly one sweep");
    const c = a.candles[fl.retest];
    ok(side === "long" ? c.l <= fl.zone.top && c.l >= fl.zone.bottom : c.h >= fl.zone.bottom && c.h <= fl.zone.top, "flow/" + side + " retest enters FVG");
    ok(side === "long" ? fl.stop < fl.sweep.level : fl.stop > fl.sweep.level, "flow/" + side + " stop beyond sweep");
    const svg = F.render("flow", side, {});
    ["1", "2", "3", "4"].forEach(nm => ok(svg.indexOf(">" + nm + "</text>") > 0, "flow/" + side + " badge " + nm));
  }
  // swings: HH/HL labels (long), LH/LL (short)
  {
    const a = F.analyzeFig("swings", side);
    const labels = a.swings.filter(s => s.ref).map(s => s.label);
    ok(labels.length >= 3, "swings/" + side + " ≥3 referenced labels");
    ok(labels.every(x => side === "long" ? (x === "HH" || x === "HL") : (x === "LH" || x === "LL")), "swings/" + side + " only trend labels " + labels);
  }
}

// h) Candle patterns against definitions
{
  const want = { bullEngulfing: "bullEngulfing", bullPin: "bullPin", doji: "doji", insideBar: "insideBar" };
  const wantShort = { bullEngulfing: "bearEngulfing", bullPin: "bearPin", doji: "doji", insideBar: "insideBar" };
  for (const name of Object.keys(want)) {
    is(F.analyzeFig(name, "long").patterns.join(","), want[name], "pattern " + name + " long exactly");
    is(F.analyzeFig(name, "short").patterns.join(","), wantShort[name], "pattern " + name + " short exactly");
  }
  const cs = F.candles("candle", "long");
  ok(cs[0].c > cs[0].o, "single candle long is rising");
}

// Definitions sanity
ok(L.isDoji({ o: 1, h: 2, l: 0, c: 1.05 }), "doji def");
ok(!L.isDoji({ o: 0.2, h: 2, l: 0, c: 1.5 }), "not doji");
is(L.pinBar({ o: 9, h: 10, l: 0, c: 9.6 }), "bull", "hammer = bull pin");
is(L.engulfing({ o: 2, h: 2.1, l: 0.9, c: 1 }, { o: 0.9, h: 2.4, l: 0.8, c: 2.3 }), "bull", "engulf def");
ok(L.isInsideBar({ h: 5, l: 1 }, { h: 4, l: 2 }), "inside bar def");

// BOS fires once per level (no duplicates)
{
  const a = F.analyzeFig("bos", "long");
  const cs = a.candles.concat([{ o: 111.5, h: 113, l: 111, c: 112.5 }, { o: 112.5, h: 114, l: 112, c: 113.5 }]);
  is(L.findStructureBreaks(cs, cs.length - 1).length, 1, "one BOS per broken level");
}

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
