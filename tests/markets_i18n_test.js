#!/usr/bin/env node
/**
 * Calendar event names + markets countdown/importance i18n checks.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

let failed = 0;
function check(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    failed += 1;
  }
}

const calCode = fs.readFileSync(path.join(ROOT, "calendar-data.js"), "utf8");
const calCtx = {};
vm.runInNewContext(calCode, calCtx);
const Cal = calCtx.LotwiseCalendar;
check(!!Cal, "LotwiseCalendar present");
check(typeof Cal.eventName === "function", "eventName helper");

const sample = { kind: "fomc", name: "FOMC rate decision" };
check(Cal.eventName(sample, "en") === "FOMC rate decision", "EN FOMC name");
check(Cal.eventName(sample, "de") === "FOMC-Zinsentscheid", "DE FOMC name");
check(Cal.eventName(sample, "ar").includes("FOMC"), "AR FOMC keeps acronym");
check(!/rate decision/i.test(Cal.eventName(sample, "de")), "DE not English leftover");
check(Cal.eventName({ kind: "cpi", name: "x" }, "tr").includes("TÜFE") || Cal.eventName({ kind: "cpi", name: "x" }, "tr").includes("CPI"), "TR CPI");
check(Cal.eventName({ kind: "nfp", name: "x" }, "es").includes("NFP"), "ES NFP");
check(Cal.eventName({ kind: "pce", name: "x" }, "ru").includes("PCE"), "RU PCE");

const html = fs.readFileSync(path.join(ROOT, "markets", "index.html"), "utf8");
const start = html.search(/const T\s*=\s*\{/);
const braceAt = html.indexOf("{", start);
let depth = 0;
let i = braceAt;
for (; i < html.length; i++) {
  const c = html[i];
  if (c === '"' || c === "'" || c === "`") {
    const q = c;
    i += 1;
    while (i < html.length) {
      if (html[i] === "\\") {
        i += 2;
        continue;
      }
      if (html[i] === q) break;
      i += 1;
    }
    continue;
  }
  if (c === "{") depth += 1;
  else if (c === "}") {
    depth -= 1;
    if (depth === 0) break;
  }
}
const T = vm.runInNewContext("(" + html.slice(braceAt, i + 1) + ")");
const need = ["metalGold", "metalSilver", "imp_high", "imp_medium", "cd_d", "cd_h", "cd_m", "yourTime", "noGoldNews"];
for (const lang of ["en", "de", "tr", "ar", "es", "ru", "pt"]) {
  for (const k of need) {
    check(!!T[lang][k], `T.${lang}.${k}`);
  }
}
check(T.de.yourTime === "(deine Zeit)", "DE yourTime");
check(T.de.noGoldNews === "Keine aktuellen Gold-News", "DE noGoldNews");
check(!/^No recent gold news$/.test(T.ar.noGoldNews), "AR noGoldNews localized");
check(!/\.news-note/.test(html) || html.indexOf('class="news-note"') < 0, "markets: single hint box (no news-note)");
check(T.de.metalSilver === "Silber", "DE Silver");
check(T.ar.metalGold === "ذهب", "AR Gold");
check(T.de.imp_high === "hoch", "DE high");
check(T.ar.imp_medium === "متوسط", "AR medium");
check(T.de.cd_d === "T" && T.de.cd_h === "Std", "DE countdown units");

function countdown(ms, dict) {
  if (ms <= 0) return dict.now;
  let s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  s -= d * 86400;
  const h = Math.floor(s / 3600);
  s -= h * 3600;
  const m = Math.floor(s / 60);
  if (d > 0) return d + dict.cd_d + " " + h + dict.cd_h;
  if (h > 0) return h + dict.cd_h + " " + m + dict.cd_m;
  return m + dict.cd_m;
}
const twoDays = 2 * 86400000 + 3 * 3600000;
check(countdown(twoDays, T.en) === "2d 3h", "EN countdown");
check(countdown(twoDays, T.de) === "2T 3Std", "DE countdown");
check(countdown(twoDays, T.ar) === "2ي 3س", "AR countdown");
check(!/2d 3h/.test(countdown(twoDays, T.ru)), "RU countdown not EN");

console.log(failed === 0 ? "0 failed" : `${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
