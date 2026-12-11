#!/usr/bin/env node
/**
 * Locale pages must not show leftover English UI (except allowlisted terms).
 * Checks built HTML bodies (scripts/styles stripped) for banned phrases.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const LANGS = ["de", "tr", "ar", "es", "ru", "pt"];
const PAGES = [
  "index.html",
  path.join("calculator", "index.html"),
  path.join("trade", "index.html"),
  path.join("journal", "index.html"),
  path.join("markets", "index.html"),
  path.join("news", "index.html"),
  path.join("kontakt", "index.html"),
  path.join("datenschutz", "index.html"),
  path.join("pro", "index.html"),
  path.join("about", "index.html"),
  path.join("faq", "index.html"),
  path.join("storage", "index.html"),
  path.join("legal", "index.html"),
];

const BANNED = [
  "Install Lotwise as an app",
  "Install app",
  "FOMC rate decision",
  "CPI (Consumer Price Index)",
  "Employment Situation (NFP)",
  "PCE (Personal Income and Outlays)",
  "(Gold)",
  "(Silver)",
  "Markets today",
  "Report a translation issue",
  "Report a bug",
  "Open in calculator",
  "Important US dates",
  "Loading…",
  "Could not load market data",
  "Learn trading. Without risking real money.",
  "Practice for free now",
  "Data stays in your browser",
  "What you can do with Lotwise",
  "Paper trading with virtual money",
  "Historical chart replay",
  "Main navigation",
  "Close menu",
  "Data currently unavailable",
  "Try again",
];

let failed = 0;
function fail(msg) {
  console.error("FAIL:", msg);
  failed += 1;
}

function bodyText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
}

for (const lang of LANGS) {
  for (const page of PAGES) {
    const rel = path.join(lang, page);
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) {
      fail(`missing ${rel}`);
      continue;
    }
    const body = bodyText(fs.readFileSync(full, "utf8"));
    for (const phrase of BANNED) {
      if (body.includes(phrase)) fail(`${rel}: English leftover "${phrase}"`);
    }
    if (/>\s*Later\s*</.test(body)) fail(`${rel}: English Later button`);
    if (lang === "ar") {
      if (/رسوم مباشرة/.test(body) && !/رسوم بيانية مباشرة/.test(body)) {
        fail(`${rel}: AR charts must say رسوم بيانية not bare رسوم مباشرة`);
      }
      if (/رسوم حية/.test(body)) fail(`${rel}: AR meta still says رسوم حية`);
      // glossary / help: charts context
      if (/للرسوم والأمثلة/.test(body)) fail(`${rel}: AR help should say للرسوم البيانية`);
    }
  }
  // PWA install strings for AR must exist in built lotwise-pwa.js
}

function decodeJsStringLiterals(code) {
  return code.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\x([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

const pwa = decodeJsStringLiterals(fs.readFileSync(path.join(ROOT, "lotwise-pwa.js"), "utf8"));
checkPwa(pwa);

function checkPwa(code) {
  const arBlock = code.match(/ar:\s*\{[\s\S]*?\n\s*\},/);
  if (!arBlock) {
    fail("lotwise-pwa.js: ar block missing");
    return;
  }
  const ar = arBlock[0];
  if (/Install Lotwise|Install app|"Later"/.test(ar)) fail("lotwise-pwa.js ar still English");
  if (!/تثبيت التطبيق/.test(ar)) fail("lotwise-pwa.js ar missing install");
  if (!/لاحقًا/.test(ar)) fail("lotwise-pwa.js ar missing later");
  if (!/ثبّت Lotwise/.test(ar)) fail("lotwise-pwa.js ar missing banner");
}

const gloss = decodeJsStringLiterals(fs.readFileSync(path.join(ROOT, "glossary.js"), "utf8"));
if (!/chart:\s*\{/.test(gloss)) fail("glossary missing chart term");
if (!/رسوم بيانية/.test(gloss)) fail("glossary chart missing Arabic رسوم بيانية");

console.log(failed === 0 ? "0 failed" : `${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
