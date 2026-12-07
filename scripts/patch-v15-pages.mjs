#!/usr/bin/env node
/**
 * One-shot structural patch for v1.5 languages:
 * lang select, fonts/rtl CSS, lotwise-lang.js, report-translation footer, hreflang stubs, number fmt.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(__dirname, "..", "src");

const PAGES = [
  { rel: "index.html", enPath: "/", depth: 0 },
  { rel: path.join("trade", "index.html"), enPath: "/trade/", depth: 1 },
  { rel: path.join("journal", "index.html"), enPath: "/journal/", depth: 1 },
  { rel: path.join("markets", "index.html"), enPath: "/markets/", depth: 1 },
  { rel: path.join("kontakt", "index.html"), enPath: "/kontakt/", depth: 1 },
  { rel: path.join("datenschutz", "index.html"), enPath: "/datenschutz/", depth: 1 },
];

const REPORT =
  "https://github.com/denizyaman752-commits/denizyaman752-commits.github.io/issues/new?template=translation.yml";

function langSelect(enPath) {
  return `<div class="lang"><label class="lang-label"><span class="visually-hidden">Language</span>
        <select id="langSelect" class="lang-select" aria-label="Language" data-en-path="${enPath}">
          <option value="en" lang="en" hreflang="en" selected>English</option>
          <option value="de" lang="de" hreflang="de">Deutsch</option>
          <option value="tr" lang="tr" hreflang="tr">Türkçe</option>
          <option value="ar" lang="ar" hreflang="ar">العربية</option>
          <option value="es" lang="es" hreflang="es">Español</option>
          <option value="ru" lang="ru" hreflang="ru">Русский</option>
          <option value="pt" lang="pt-BR" hreflang="pt-BR">Português (Brasil)</option>
        </select></label></div>`;
}

function hreflangBlock(enPath) {
  const rows = [
    ["en", enPath],
    ["de", enPath === "/" ? "/de/" : `/de${enPath}`],
    ["tr", enPath === "/" ? "/tr/" : `/tr${enPath}`],
    ["ar", enPath === "/" ? "/ar/" : `/ar${enPath}`],
    ["es", enPath === "/" ? "/es/" : `/es${enPath}`],
    ["ru", enPath === "/" ? "/ru/" : `/ru${enPath}`],
    ["pt-BR", enPath === "/" ? "/pt/" : `/pt${enPath}`],
    ["x-default", enPath],
  ];
  return rows
    .map(
      ([h, p]) =>
        `<link rel="alternate" hreflang="${h}" href="https://denizyaman752-commits.github.io${p}">`
    )
    .join("\n");
}

function prefix(depth) {
  return depth === 0 ? "" : "../".repeat(depth);
}

function ensureHeadAssets(html, depth) {
  const p = prefix(depth);
  const fonts = `<link rel="stylesheet" href="${p}lotwise-fonts.css">`;
  const rtl = `<link rel="stylesheet" href="${p}lotwise-rtl.css">`;
  if (!/lotwise-fonts\.css/.test(html)) {
    html = html.replace(/<\/head>/i, `${fonts}\n${rtl}\n</head>`);
  }
  if (!/\.lang-select|\.visually-hidden/.test(html)) {
    const css =
      `<style>.lang-select{appearance:none;background:var(--panel2,#16213A);border:1px solid var(--line,#24314F);` +
      `border-radius:8px;color:var(--ink,#E6ECF7);padding:6px 28px 6px 10px;font:600 13px/1.2 Inter,system-ui,sans-serif;` +
      `min-height:36px;cursor:pointer}` +
      `.lang{background:transparent;border:0;padding:0}` +
      `.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}</style>`;
    html = html.replace(/<\/head>/i, css + "\n</head>");
  }
  return html;
}

function ensureLangScript(html, depth) {
  const p = prefix(depth);
  const tag = `<script src="${p}lotwise-lang.js"></script>`;
  if (/lotwise-lang\.js/.test(html)) return html;
  if (/lotwise-pwa\.js/.test(html)) {
    return html.replace(/<script src="[^"]*lotwise-pwa\.js"><\/script>/, (m) => tag + "\n" + m);
  }
  return html.replace(/<\/body>/i, tag + "\n</body>");
}

function patchFmt(html) {
  // Expand comma-decimal locales in toInputNum / fmt if present
  html = html.replace(
    /return \(lang === "de" \|\| lang === "tr"\) \? s\.replace\("\.", ","\) : s;/,
    'return (lang === "de" || lang === "tr" || lang === "es" || lang === "ru" || lang === "pt") ? s.replace(".", ",") : s;'
  );
  html = html.replace(
    /const th = lang === "en" \? "," : "\.", dp = lang === "en" \? "\." : ",";/,
    `const commaDec = (lang === "de" || lang === "tr" || lang === "es" || lang === "ru" || lang === "pt");
  const th = lang === "en" ? "," : (lang === "ru" ? "\\u00a0" : ".");
  const dp = commaDec || lang === "ar" ? (lang === "ar" ? "." : ",") : ".";
  const _th = lang === "ar" ? "" : th;
  const _dp = (lang === "en") ? "." : (lang === "ar" ? "." : ",");`
  );
  // If the previous replace created messy fmt, fix with a cleaner block
  if (html.includes("const _th = lang === \"ar\"")) {
    html = html.replace(
      /function fmt\(d, places\) \{[\s\S]*?return \(neg \? "−" : ""\) \+ i \+ \(f \? dp \+ f : ""\);\n\}/,
      `function fmt(d, places) {
  let s = d.toFixed(places);
  let neg = s.startsWith("-"); if (neg) s = s.slice(1);
  let [i, f] = s.split(".");
  const commaDec = (lang === "de" || lang === "tr" || lang === "es" || lang === "ru" || lang === "pt");
  const th = lang === "en" ? "," : (lang === "ru" ? "\\u00a0" : (lang === "ar" ? "" : "."));
  const dp = (lang === "en" || lang === "ar") ? "." : ",";
  if (th) i = i.replace(/\\B(?=(\\d{3})+(?!\\d))/g, th);
  return (neg ? "−" : "") + i + (f ? dp + f : "");
}`
    );
  }
  return html;
}

function patchInitLang(html) {
  // Accept pt-BR → pt
  return html.replace(
    /const pageLang = \(document\.documentElement\.getAttribute\("lang"\) \|\| "en"\)\.slice\(0, 2\);/g,
    `let pageLang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
  if (pageLang.indexOf("pt") === 0) pageLang = "pt"; else pageLang = pageLang.slice(0, 2);`
  );
}

function patchFooter(html) {
  if (/reportTranslation/.test(html)) return html;
  // Insert before closing of footer first div that mentions Lotwise v1.5
  return html.replace(
    /(Lotwise v1\.5[\s\S]*?)(<\/div>|<\/p>)/,
    `$1 · <a href="${REPORT}" data-i18n="reportTranslation">Report a translation issue</a>$2`
  );
}

function patchHtmlLang(html) {
  return html.replace(/<html\s+lang="en">/, `<html lang="en" dir="ltr">`);
}

for (const page of PAGES) {
  const file = path.join(SRC, page.rel);
  let html = fs.readFileSync(file, "utf8");
  html = patchHtmlLang(html);
  html = html.replace(
    /(?:<link rel="alternate" hreflang="[^"]+" href="[^"]*">\s*)+/g,
    hreflangBlock(page.enPath) + "\n"
  );
  html = html.replace(/<div class="lang"[^>]*>[\s\S]*?<\/div>/, langSelect(page.enPath));
  html = ensureHeadAssets(html, page.depth);
  html = ensureLangScript(html, page.depth);
  html = patchFooter(html);
  html = patchFmt(html);
  html = patchInitLang(html);
  // Remove old applyLang handlers that look for .lang [data-lang]
  html = html.replace(
    /document\.querySelectorAll\("\.lang \[data-lang\]"\)\.forEach\([\s\S]*?\);/g,
    "/* lang select wired by lotwise-lang.js */"
  );
  fs.writeFileSync(file, html);
  console.log("patched", page.rel);
}
console.log("patch-v15-pages done");
