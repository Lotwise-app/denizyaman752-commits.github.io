/* v2.0 pro strings: every key in all 7 languages, same {placeholders}, no signal language. */
const path = require("path");
const root = path.resolve(process.argv[2] || ".");
const { LOTWISE_PRO_I18N: S, LotwisePro } = require(path.join(root, "src", "pro-i18n.js"));

let passed = 0, failed = 0;
function ok(cond, msg) { if (cond) passed++; else { failed++; console.error("FAIL:", msg); } }

const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
const keys = Object.keys(S.en);
ok(keys.length > 200, "pro dictionary has >200 keys (" + keys.length + ")");
function vars(s) { return (String(s).match(/\{\w+\}/g) || []).sort().join(","); }

LANGS.forEach(l => {
  ok(!!S[l], "language present: " + l);
  if (!S[l]) return;
  keys.forEach(k => {
    const v = S[l][k];
    ok(v != null && (Array.isArray(v) ? v.length === S.en[k].length : String(v).trim() !== ""), l + "." + k + " present");
    if (typeof v === "string") ok(vars(v) === vars(S.en[k]), l + "." + k + " placeholders " + vars(v) + " vs " + vars(S.en[k]));
  });
  Object.keys(S[l]).forEach(k => ok(k in S.en, l + "." + k + " has no EN counterpart"));
});

// translated, not copied (allow short technical terms)
const SAME_OK = /^(ATR\(14\)|MAE \(R\)|MFE \(R\)|R|TP|PnL|Pro|\{h\} h|Open interest|Open Interest|Basis|Trades|Funding|Fibonacci|Gold|\+ .*|.{0,6})$/;
LANGS.slice(1).forEach(l => {
  let same = 0;
  keys.forEach(k => { if (typeof S.en[k] === "string" && S[l][k] === S.en[k] && !SAME_OK.test(S.en[k])) same++; });
  ok(same <= 6, l + ": at most 6 strings identical to EN (" + same + ")");
});

ok(S.de.unavailable === "Daten gerade nicht verfügbar", "DE unavailable text");
LANGS.forEach(l => ok(S[l].j_days.length === 7, l + " weekday names"));

const BAD = /bullish|bearish|bullisch|bärisch|buy now|sell now|jetzt kaufen|guaranteed|garantiert|sure profit|sicherer Gewinn/i;
LANGS.forEach(l => keys.forEach(k => { const v = S[l][k]; if (typeof v === "string") ok(!BAD.test(v), l + "." + k + " has no signal/promise wording"); }));

// helpers
ok(LotwisePro.t("hours", { h: 8 }, "en") === "8 h", "t() replaces vars");
ok(LotwisePro.t("unavailable", null, "de") === "Daten gerade nicht verfügbar", "t() with lang");
ok(LotwisePro.fmtNum(1234.5, 2, "de") === "1.234,50", "fmtNum de");
ok(LotwisePro.fmtNum(-0.001, 2, "en") === "0.00", "fmtNum no negative zero");
ok(LotwisePro.fmtPct(10.95, 2, "en", true) === "+10.95 %", "fmtPct sign");
ok(LotwisePro.fmtUsd(2.5e9, "en") === "2.50 B", "fmtUsd billions");
ok(LotwisePro.esc("<a>") === "&lt;a&gt;", "esc");

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
