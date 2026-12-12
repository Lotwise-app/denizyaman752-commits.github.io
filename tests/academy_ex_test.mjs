/* v3.4.2: every lesson has its own practical exercise (no two identical, in every language), and the overlay preset
   of its Replay link fits the lesson's topic. Run: node tests/academy_ex_test.mjs */
import { createRequire } from "module";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ACAD = require(path.join(ROOT, "src/learn/academy-data.js"));
const EX = require(path.join(ROOT, "src/learn/academy-ex.js"));
const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];

let pass = 0, failN = 0;
function ok(c, msg) { if (c) pass++; else { failN++; console.log("FAIL " + msg); } }

const chapters = [];
for (let i = 1; i <= 9; i++) {
  let mod;
  try { mod = await import(pathToFileURL(path.join(ROOT, "scripts/learn-content/stage" + i + ".mjs"))); } catch (e) { continue; }
  for (const c of mod.default) chapters.push(c);
}
ok(chapters.length >= 40, "chapters loaded (" + chapters.length + ")");
const withEx = chapters.filter((c) => ACAD.exercise(c.id));
ok(withEx.length >= 30, "lessons with an exercise (" + withEx.length + ")");

const norm = (s) => String(s).toLowerCase().replace(/\s+/g, " ").trim();

// 1) no two lessons with the same exercise text, in any language; never empty; never an English fallback in another language
for (const lang of LANGS) {
  const seen = new Map();
  for (const c of withEx) {
    const t = ACAD.exText(lang, c.id);
    ok(typeof t === "string" && t.length >= 40, `${lang} ${c.id}: exercise text present (${t && t.length})`);
    const k = norm(t);
    ok(!seen.has(k), `${lang} ${c.id}: exercise text differs from ${seen.get(k)}`);
    seen.set(k, c.id);
    if (lang !== "en") ok(norm(ACAD.exText("en", c.id)) !== k, `${lang} ${c.id}: translated, not the English text`);
  }
}
// every per-lesson entry has 7 languages
for (const id of Object.keys(EX.T)) ok(EX.T[id].length === 7 && EX.T[id].every((s) => s && s.length >= 40), `academy-ex ${id}: 7 languages`);
for (const id of Object.keys(EX.T)) ok(ACAD.MAP[id], `academy-ex ${id}: the lesson has an exercise slot`);

// 2) overlay preset fits the topic (from the lesson title) and what the exercise text asks to turn on
function needOv(c) {
  const t = c.en.t.toLowerCase();
  if (c.id === "4.9") return "sfo";
  if (/order block/.test(t)) return "o";
  if (/fvg|fair value gap|displacement|imbalance/.test(t)) return "f";
  if (/swing|bos|choch|structure|liquidity|sweep|premium|discount/.test(t)) return "s";
  return "";
}
for (const c of withEx) {
  const e = ACAD.exercise(c.id);
  if (e.journal) continue;
  const need = needOv(c), ov = e.ov || "";
  for (const ch of need) ok(ov.indexOf(ch) >= 0, `${c.id} (${c.en.t}): Replay overlay "${ov}" includes "${ch}"`);
  if (!need) ok(ov === "", `${c.id} (${c.en.t}): no SMC overlay preset for a non-SMC lesson ("${ov}")`);
  const en = ACAD.exText("en", c.id);
  if (/FVG overlay/i.test(en)) ok(ov.indexOf("f") >= 0, `${c.id}: text turns on FVG → ov has f`);
  if (/Structure overlay/i.test(en)) ok(ov.indexOf("s") >= 0, `${c.id}: text turns on Structure → ov has s`);
  if (/Order Block overlay/i.test(en)) ok(ov.indexOf("o") >= 0, `${c.id}: text turns on Order Block → ov has o`);
  if (/all three overlays/i.test(en)) ok(ov === "sfo", `${c.id}: text turns on all three → ov sfo`);
  // indicators the chart really offers (no MACD / Bollinger to switch on)
  ok(!/turn on (the )?(macd|bollinger)/i.test(en), `${c.id}: does not ask to turn on an indicator the chart lacks`);
  const q = ACAD.replayQuery(e);
  ok(q.indexOf("ov=" + (ov || "none")) >= 0 && q.indexOf("ch=" + encodeURIComponent(c.id)) >= 0, `${c.id}: Replay link carries ov=${ov || "none"} (${q})`);
}

// 3) lesson 4.5: its own FVG exercise (the owner's wording), not the 4.4 liquidity one
const de45 = ACAD.exText("de", "4.5");
ok(de45 === "Schalte das FVG-Overlay ein. Suche eine starke Bewegung aus 1–3 großen Kerzen. Prüfe: Hat sie eine FVG hinterlassen? Notiere, ob der Preis in den nächsten 20 Kerzen in die Lücke zurückkam – ohne es richtig oder falsch zu nennen.", "4.5 de: exact exercise wording");
ok(ACAD.exText("de", "4.4") !== de45 && ACAD.exText("en", "4.4") !== ACAD.exText("en", "4.5"), "4.5 differs from 4.4");
ok(ACAD.exercise("4.5").ov === "f" && /ov=f&/.test(ACAD.replayQuery(ACAD.exercise("4.5"))), "4.5: Replay link ov=f");

console.log(`academy exercises: ${pass} passed, ${failN} failed`);
process.exit(failN ? 1 : 0);
