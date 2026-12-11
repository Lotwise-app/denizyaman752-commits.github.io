/* v2.1 guide strings: every key in all 7 languages, same {placeholders}, no signal / promise wording,
   every tour step has a title and a text. */
const path = require("path");
const root = path.resolve(process.argv[2] || ".");
const S = require(path.join(root, "src", "lotwise-guide-i18n.js"));

let passed = 0, failed = 0;
function ok(cond, msg) { if (cond) passed++; else { failed++; console.error("FAIL:", msg); } }

const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
const keys = Object.keys(S.en);
ok(keys.length > 200, "guide dictionary has >200 keys (" + keys.length + ")");
function vars(s) { return (String(s).match(/\{\w+\}/g) || []).sort().join(","); }

LANGS.forEach((l) => {
  ok(!!S[l], "language present: " + l);
  if (!S[l]) return;
  keys.forEach((k) => {
    const v = S[l][k];
    ok(typeof v === "string" && v.trim() !== "", l + "." + k + " present");
    if (typeof v === "string") ok(vars(v) === vars(S.en[k]), l + "." + k + " placeholders " + vars(v) + " vs " + vars(S.en[k]));
  });
  Object.keys(S[l]).forEach((k) => ok(k in S.en, l + "." + k + " has no EN counterpart"));
});

const SAME_OK = /^(Pro|Replay|Journal|Trades|R|Teacher|News|Markets|Lotwise|Funding|Open interest|CSV|.{0,8})$/;
LANGS.slice(1).forEach((l) => {
  let same = 0;
  keys.forEach((k) => { if (S[l][k] === S.en[k] && !SAME_OK.test(S.en[k])) same++; });
  ok(same <= 8, l + ": at most 8 strings identical to EN (" + same + ")");
});

const BAD = /bullish|bearish|bullisch|bärisch|buy now|sell now|jetzt kaufen|jetzt verkaufen|guaranteed|garantiert|sure profit|sicherer Gewinn|kesin kazanç|garantizad|гарантир|garantid|مضمون/i;
LANGS.forEach((l) => keys.forEach((k) => ok(!BAD.test(S[l][k]), l + "." + k + " has no signal/promise wording")));

["c", "p", "j", "m", "n", "r", "t", "l"].forEach((p) => {
  let n = 0;
  while (S.en["t" + p + (n + 1) + "h"]) n++;
  ok(n >= 4 && n <= 7, "tour " + p + " has 4–7 steps (" + n + ")");
  for (let i = 1; i <= n; i++) ok(!!S.en["t" + p + i + "p"], "tour " + p + i + " has a text");
});

["ins_ruleBreak", "ins_lossHours", "ins_checklist", "ins_feeling", "ins_setup", "ins_afterLoss"].forEach((k) => {
  ok(/\{n\}|\{total\}/.test(S.en[k]), k + " shows trade counts");
});

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
