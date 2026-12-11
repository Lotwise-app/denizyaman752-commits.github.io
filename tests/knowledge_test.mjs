#!/usr/bin/env node
/* v3.3.0 knowledge centre: content validator, every example/widget/quiz number recomputed with exact decimals,
 * supply & demand detector on the lesson figures, zone comparison for the Replay exercise, terms, rendered pages. */
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as G from "../scripts/gen-knowledge.mjs";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const L = require(path.join(SRC, "learn-math.js"));
globalThis.LearnMath = L;
const F = require(path.join(SRC, "learn-figs.js"));
const KC = require(path.join(SRC, "knowledge-calc.js"));
const Core = require(path.join(SRC, "lotwise-guide-core.js"));

let passed = 0, failed = 0;
function ok(c, m) { if (c) passed++; else { failed++; console.error("FAIL:", m); } }
function is(a, b, m) { ok(a === b, m + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); }
const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
const SECTIONS = ["def", "core", "types", "chart", "steps", "examples", "phases", "combine", "mistakes", "risks", "sources"];
const clone = (o) => JSON.parse(JSON.stringify(o));
const calc = (fn, args, key, d) => { const r = KC.run(fn, args); return r.ok ? KC.fmt(r.out[key], d) : "ERR " + r.error; };

const model = await G.loadModel();

/* ── 1. validator: clean content, and it catches each kind of broken content ── */
is(G.validate(model).length, 0, "content validator: no errors");
is(model.lessons.length, 24, "24 lessons");
const byArea = {};
model.lessons.forEach((l) => { byArea[l.area] = (byArea[l.area] || 0) + 1; });
is(JSON.stringify(byArea), JSON.stringify({ basics: 7, risk: 9, costs: 7, sd: 1 }), "lessons per area");
const sd = model.lessons.find((l) => l.slug === "supply-demand-zones");
is(sd.sections.map((s) => s.k).join(","), SECTIONS.join(","), "S&D lesson: all 11 sections in template order");
model.lessons.forEach((l) => {
  ok(["beginner", "intermediate", "expert"].includes(l.level), l.slug + ": difficulty tag");
  const src = l.sections.find((s) => s.k === "sources");
  ok(src && src.src.length >= 1 && src.src.every((s) => /^https:\/\//.test(s.url) && s.org), l.slug + ": sources with https URL and organisation");
});
{
  const m = clone(model); m.lessons[0].title.de = "";
  ok(G.validate(m).some((e) => /empty de/.test(e)), "validator: catches an empty translation");
}
{
  const m = clone(model); m.lessons[1].sections[0].b[0].p.en += " This setup is guaranteed.";
  ok(G.validate(m).some((e) => /forbidden phrase "guaranteed"/.test(e)), "validator: catches a forbidden phrase");
}
{
  const m = clone(model); const s = m.lessons.find((l) => l.area === "sd");
  s.sections = s.sections.filter((x) => x.k !== "phases");
  ok(G.validate(m).some((e) => /missing section phases/.test(e)), "validator: S&D needs every section");
}
{
  const m = clone(model); m.lessons[2].sections.find((x) => x.k === "sources").src = [];
  ok(G.validate(m).some((e) => /sources list empty/.test(e)), "validator: catches missing sources");
}
{
  const m = clone(model); const s = m.lessons.find((l) => l.area === "sd");
  const ex = s.sections.flatMap((x) => x.b || []).find((b) => b.ex);
  const k = Object.keys(ex.ex.out)[0]; ex.ex.out[k].v = "999.99";
  ok(G.validate(m).some((e) => /content says 999.99/.test(e)), "validator: catches a wrong example number");
}
for (const bad of ["proves institutional", "trade with the banks", "much higher win rate", "guaranteed"]) ok(G.FORBIDDEN.includes(bad), "forbidden list has: " + bad);

/* ── 2. every example in every lesson computes to the number printed in the content ── */
let nEx = 0, nW = 0;
for (const les of model.lessons) {
  for (const sec of les.sections) {
    for (const b of sec.b || []) {
      if (b.ex) {
        nEx += 1;
        let err = null;
        try { G.exampleValues(b.ex); } catch (e) { err = e.message; }
        ok(err === null, `${les.slug}.${sec.k}: example ${b.ex.fn} ${err || ""}`);
      }
      if (b.widget) {
        nW += 1;
        const a = Object.assign({}, b.widget.fixed || {});
        b.widget.inputs.forEach(([k, v]) => { a[k] = v; });
        for (const side of b.widget.sides ? ["LONG", "SHORT"] : [b.widget.side || "LONG"]) {
          const args = Object.assign({}, a, { side }, side === "SHORT" && b.widget.sides ? KC.mirrorSide(b.widget.fn, a) : {});
          const r = KC.run(b.widget.fn, args);
          ok(r.ok && b.widget.outputs.every(([k]) => k in r.out), `${les.slug}: widget ${b.widget.fn} ${side} computes`);
        }
      }
    }
  }
}
ok(nEx >= 30, `examples checked (${nEx})`);
ok(nW >= 19, `widgets checked (${nW})`);
is(JSON.stringify(KC.mirrorSide("sd", { top: "4046", bottom: "4040", target: "4070" })), '{"target":"4016"}', "side switch: S&D target mirrored around the zone");
is(JSON.stringify(KC.mirrorSide("rr", { entry: "1.0828", stop: "1.0819", tp: "1.0846" })), '{"stop":"1.0837","tp":"1.081"}', "side switch: stop and target mirrored around the entry");
is(JSON.stringify(KC.mirrorSide("liq", { entry: "1" })), "{}", "side switch: no price levels to move for liquidation");

// Independent recomputation of the headline numbers (written out by hand, not read from the content)
const sdX = { top: "4046", bottom: "4040", buffer: "1.5", target: "4070", equity: "10000", riskPct: "1", contract: "100", step: "0.01" };
is(calc("sd", sdX, "entry", 1), "4046.0", "S&D XAU: entry at the proximal line");
is(calc("sd", sdX, "stop", 1), "4038.5", "S&D XAU: stop = 4040 − 1.5");
is(calc("sd", sdX, "risk", 1), "7.5", "S&D XAU: risk 7.5");
is(calc("sd", sdX, "reward", 1), "24.0", "S&D XAU: reward 24");
is(calc("sd", sdX, "rr", 1), "3.2", "S&D XAU: 24 / 7.5 = 3.2R");
is(calc("sd", sdX, "quantity", 2), "0.13", "S&D XAU: 100 / (7.5 × 100) = 0.1333 → 0.13 lot");
is(calc("sd", sdX, "lossAtStop", 2), "97.50", "S&D XAU: 0.13 × 100 × 7.5 = 97.50");
is(calc("sd", sdX, "meetsPlan", 0), "yes", "S&D XAU: meets the ≥ 1:2 rule");
is(calc("rr", { entry: "4049", stop: "4038.5", tp: "4070" }, "rr", 1), "2.0", "S&D confirmation: 21 / 10.5 = 2.0R");
const sdE = { top: "1.0828", bottom: "1.0822", buffer: "0.0003", target: "1.0846", equity: "5000", riskPct: "1", contract: "100000", step: "0.01" };
is(calc("sd", sdE, "stop", 4), "1.0819", "S&D EURUSD: stop 1.0819");
is(calc("sd", sdE, "rr", 1), "2.0", "S&D EURUSD: 2.0R");
is(calc("sd", sdE, "quantity", 2), "0.55", "S&D EURUSD: 50 / (0.0009 × 100000) = 0.555 → 0.55 lot");
is(calc("sd", sdE, "lossAtStop", 2), "49.50", "S&D EURUSD: 0.55 × 100000 × 0.0009 = 49.50");
is(calc("sd", Object.assign({}, sdX, { side: "SHORT", target: "4016" }), "stop", 1), "4047.5", "S&D short: stop above the zone + buffer");
is(calc("liq", { side: "LONG", entry: "50000", leverage: "10", mmr: "0.5" }, "liqPrice", 2), "45250.00", "liquidation long 10×: 50000 × (1 − 0.1 + 0.005)");
is(calc("liq", { side: "LONG", entry: "50000", leverage: "20", mmr: "0.5" }, "liqPrice", 2), "47750.00", "liquidation long 20×");
is(calc("liq", { side: "SHORT", entry: "50000", leverage: "20", mmr: "0.5" }, "liqPrice", 2), "52250.00", "liquidation short 20×");
is(calc("margin", { notional: "50000", leverage: "10", movePct: "-5" }, "pnlOfMargin", 2), "-50.00", "margin: 5 % × 10 = −50 % of margin");
is(calc("risk", { equity: "5000", riskPct: "1", entry: "60000", stop: "58800", step: "0.001" }, "quantity", 3), "0.041", "position size: 50 / 1200 = 0.0416 → 0.041");
is(calc("drawdown", { ddPct: "0", equity: "10000", riskPct: "1", streak: "10", winRatePct: "50" }, "equityAfter", 2), "9043.82", "10 losses at 1 %: 10000 × 0.99¹⁰");
is(calc("drawdown", { ddPct: "50", equity: "10000", riskPct: "1", streak: "10", winRatePct: "40" }, "streakProb", 2), "0.60", "10 losses in a row at 40 % win rate: 0.6¹⁰ = 0.60 %");
is(calc("slippage", { side: "SHORT", expected: "58800", fill: "58650", units: "0.041" }, "cost", 2), "6.15", "slippage short: 150 × 0.041");
is(calc("spread", { bid: "1.08500", ask: "1.08512", pip: "0.0001", units: "100000" }, "spreadPips", 1), "1.2", "spread 1.2 pips");
is(calc("commission", { lots: "2", perLotSide: "3.50" }, "roundTurn", 2), "14.00", "commission 2 lots × 3.50 × 2");
ok(!KC.run("liq", { entry: "50000", leverage: "abc", mmr: "0.5" }).ok, "widget input: non-numbers rejected");
ok(!KC.run("sd", Object.assign({}, sdX, { top: "4040", bottom: "4046" })).ok, "S&D widget: zone top below bottom rejected");

/* ── 3. quiz numbers ── */
const qa = (area, i) => { const q = model.quizzes[area][i]; return q.a[q.c].en; };
for (const area of ["basics", "risk", "costs", "sd"]) {
  is(model.quizzes[area].length, 6, `quiz ${area}: 6 questions`);
  ok(model.quizzes[area].filter((q) => q.fig).length >= 2, `quiz ${area}: ≥ 2 image questions`);
}
is(calc("pnl", { side: "SHORT", qty: "1", entry: "3000", exit: "2950" }, "gross", 0), "50", "quiz basics: short 3000 → 2950");
ok(qa("basics", 1).startsWith("+50"), "quiz basics: answer +50");
const cdl = F.candles("candle", "long")[0];
ok(cdl.o === 101 && cdl.c === 104.5 && /higher/.test(qa("basics", 3)), "quiz basics: candle figure opens 101, closes 104.5");
is(calc("margin", { notional: "1000", leverage: "10", movePct: "-5" }, "pnlOfMargin", 0), "-50", "quiz risk: 10× and −5 %");
ok(qa("risk", 0) === "50 %", "quiz risk: answer 50 %");
is(calc("rr", { entry: "100", stop: "98", tp: "104" }, "rr", 0), "2", "quiz risk: 100/98/104 → 1:2");
is(calc("drawdown", { ddPct: "50", equity: "1", riskPct: "1", streak: "1", winRatePct: "50" }, "recovery", 0), "100", "quiz risk: −50 % needs +100 %");
is(calc("risk", { equity: "5000", riskPct: "1", entry: "100", stop: "50" }, "quantity", 0), "1", "quiz risk: 50 / 50 = 1 unit");
const lv = F.analyzeFig("levels", "long").plan;
ok(Math.abs(Math.abs(lv.tp - lv.entry) - 2 * lv.risk) < 1e-9 && lv.stop < Math.min(...F.candles("levels", "long").map((c) => c.l)), "quiz risk/basics: levels figure is 1:2, stop under the low");
is(calc("spread", { bid: "1.08500", ask: "1.08512", pip: "0.0001", units: "1" }, "spreadPips", 1), qa("costs", 0), "quiz costs: spread");
is(calc("commission", { lots: "2", perLotSide: "3.50" }, "roundTurn", 2), qa("costs", 1), "quiz costs: commission");
is(calc("sd", sdX, "rr", 1), qa("sd", 2), "quiz S&D: R:R 3.2");
is(F.analyzeFig("sdDbr", "long").zones[0].type, "DBR", "quiz S&D: figure is a DBR");
is(F.analyzeFig("sdWide", "long").zones.length, 0, "quiz S&D: wide range figure has no zone");

/* ── 4. supply & demand detector on the lesson figures ── */
const zs = (name, side) => F.analyzeFig(name, side).zones.map((z) => [z.kind, z.type, z.baseStart, z.baseEnd, z.legOutStart, +z.top.toFixed(4), +z.bottom.toFixed(4)].join(" "));
is(zs("sdDbr", "long").join("|"), "demand DBR 6 7 8 103.9 102.8", "sdDbr long: one DBR demand zone");
is(zs("sdDbr", "short").join("|"), "supply RBD 6 7 8 110.4 109.3", "sdDbr short: mirrored RBD supply zone");
is(zs("sdRbr", "long").join("|"), "demand RBR 3 5 6 103.3 102.5", "sdRbr long: RBR with a 3-candle base");
is(zs("sdRbr", "short").join("|"), "supply DBD 3 5 6 105.7 104.9", "sdRbr short: DBD");
is(zs("sdTrap", "long").length, 2, "sdTrap: two zones");
is(F.analyzeFig("sdTrap", "long").support.price, 104.7, "sdTrap: the support line the trap shows");
is(zs("sdExec", "long").join("|"), "supply RBD 2 2 3 4074 4070|demand DBR 6 7 8 4046 4040", "sdExec long: supply above, demand 4040–4046");
{
  const a = F.analyzeFig("sdDbr", "long").zones[0];
  ok(a.fvg && a.bos && a.status === "tested" && a.firstTouch === 14, "sdDbr: FVG + BOS on the leg-out, first touch at candle 14");
  for (const side of ["long", "short"]) {
    const p = F.analyzeFig("sdExec", side).plan;
    ok(p.entry === (side === "long" ? 4046 : 4068) && p.risk === 7.5 && p.reward === 24 && p.rr === 3.2 && p.fillI === 12 && p.tpI === 15,
      "sdExec " + side + ": entry, 7.5 risk, 24 reward, 3.2R, fill at 12, target at 15");
    const c = F.analyzeFig("sdConfirm", side).plan;
    ok(c.risk === 10.5 && c.reward === 21 && c.rr === 2 && c.inZone && c.pattern.includes(side === "long" ? "bullEngulfing" : "bearEngulfing"),
      "sdConfirm " + side + ": engulfing inside the zone, 10.5 risk, 2.0R");
  }
  is(F.analyzeFig("sdConfirm", "long").plan.entry, 4049, "sdConfirm: entry at the 15m close 4049");
}
for (const name of ["sdDbr", "sdRbr", "sdTrap", "sdWide", "sdExec", "sdConfirm"]) {
  for (const side of ["long", "short"]) {
    const svg = F.render(name, side, {});
    ok(/^<svg[\s\S]*<\/svg>$/.test(svg) && !/NaN|undefined|Infinity/.test(svg), `${name}/${side}: clean SVG`);
  }
}
// The detector never looks ahead: zones up to candle i are the same whether or not later candles exist
{
  const cs = F.candles("sdExec", "long");
  for (let i = 4; i < cs.length; i++) {
    const a = L.findSupplyDemandZones(cs.slice(0, i + 1), i).map((z) => z.baseStart + ":" + z.top + ":" + z.bottom);
    const b = L.findSupplyDemandZones(cs, i).map((z) => z.baseStart + ":" + z.top + ":" + z.bottom);
    is(a.join(","), b.join(","), "no look-ahead at candle " + i);
  }
}

/* ── 5. drawing exercise: rectangle vs detected zone ── */
{
  const cs = F.candles("sdDbr", "long");
  const zones = L.findSupplyDemandZones(cs, cs.length - 1);
  const z = zones[0], h = z.top - z.bottom;
  const cmp = (top, bottom) => L.compareZone({ top, bottom, i0: 6, i1: 8 }, zones, { tol: 0.5 });
  is(cmp(z.top, z.bottom).code, "match", "exercise: exact box → match");
  is(cmp(z.top + 0.1 * h, z.bottom).code, "match", "exercise: inside the tolerance → match");
  is(cmp(z.top + 2 * h, z.bottom - 2 * h).code, "tooWide", "exercise: much wider box → too wide");
  is(cmp(z.top - 0.4 * h, z.bottom + 0.4 * h).code, "tooNarrow", "exercise: thin line inside → too narrow");
  is(cmp(z.top + 0.8 * h, z.bottom + 0.6 * h).code, "offset", "exercise: shifted box → offset");
  is(cmp(z.top + 5 * h, z.top + 4 * h).code, "miss", "exercise: box elsewhere → miss");
  is(L.compareZone({ top: 1, bottom: 2 }, [], {}).code, "noZone", "exercise: no zone on the chart → noZone");
  is(L.compareZone({ top: 2, bottom: 2 }, zones, {}).code, "invalid", "exercise: flat box → invalid");
  ok(Math.abs(cmp(z.top, z.bottom).iou - 1) < 1e-9, "exercise: overlap of the exact box is 100 %");
}

/* ── 6. terms, storage key, rendered pages ── */
const terms = Object.keys(model.terms);
is(terms.length, 18, "18 popover terms");
for (const want of ["pip", "stopLoss", "leverage", "margin", "lot", "contractSize", "rr", "positionSize", "spread", "commission", "swap",
  "fees", "slippage", "funding", "liquidation", "rMultiple", "drawdown", "riskPerTrade"]) ok(terms.includes(want), "term " + want);
for (const [id, t] of Object.entries(model.terms)) ok(LANGS.every((l) => t.t[l] && t.d[l] && t.d[l].length > 20), `term ${id}: 7 languages`);
is(Core.category("lw_knowledge"), "learn", "backup: lw_knowledge is learning data");
ok(Core.isDataKey("lw_knowledge"), "backup: lw_knowledge is included in the backup");
{
  const store = { lw_knowledge: JSON.stringify({ v: 1, done: { leverage: 1 }, quiz: { risk: { best: 5, last: 5, total: 6, at: 1 } }, ex: {} }) };
  const S = { get length() { return Object.keys(store).length; }, key: (i) => Object.keys(store)[i], getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
  const before = store.lw_knowledge;
  const file = JSON.parse(JSON.stringify(Core.collect(S, Date.now(), "3.3.0")));
  delete store.lw_knowledge;
  ok(Core.restore(file, S).ok && store.lw_knowledge === before, "backup: lw_knowledge roundtrip");
}
const pages = G.knowledgePages(model);
is(pages.length, 25, "hub + 24 lesson pages");
let forbiddenHits = [], noDir = [];
for (const pg of pages) {
  for (const lang of LANGS) {
    const html = pg.render(lang);
    const text = html.replace(/<[^>]+>/g, " ").toLowerCase();
    for (const bad of G.FORBIDDEN) if (text.includes(bad)) forbiddenHits.push(`${lang}${pg.enPath}: ${bad}`);
    if (lang === "ar" && !/<html[^>]*dir="rtl"/.test(html)) noDir.push(pg.enPath);
  }
}
is(forbiddenHits.join("; "), "", "rendered pages (7 languages): no forbidden phrases");
is(noDir.join(","), "", "Arabic pages are right-to-left");
{
  const html = pages.find((p) => p.enPath === "/knowledge/supply-demand-zones/").render("en").toLowerCase();
  ok(html.includes("not provable") && html.includes("no measured hit rate"), "S&D page: 'not provable' and 'no measured hit rate'");
  ok(html.includes("common guideline") && html.includes("not advice"), "S&D page: 1–2 % risk is a common guideline, not advice");
  ok(/sym=btc/.test(html) && /sym=us500/.test(html) && html.includes("ger40"), "S&D page: BTC + US500 replay exercises (DAX substitute explained)");
}

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
