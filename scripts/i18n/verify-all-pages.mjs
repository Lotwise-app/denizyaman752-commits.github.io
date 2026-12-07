#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const i18nDir = path.join(__dirname, "../../src/i18n");

function topKeys(obj) {
  return Object.keys(obj).sort();
}

function leafPaths(obj, prefix = "") {
  if (Array.isArray(obj)) {
    return obj.map((_, i) => `${prefix}[${i}]`);
  }
  if (obj && typeof obj === "object") {
    return Object.keys(obj)
      .sort()
      .flatMap((k) => {
        const np = prefix ? `${prefix}.${k}` : k;
        const v = obj[k];
        if (v && typeof v === "object" && !Array.isArray(v)) return leafPaths(v, np);
        if (Array.isArray(v)) return v.map((_, i) => `${np}[${i}]`);
        return [np];
      });
  }
  return [prefix];
}

const pages = [
  { name: "calc", en: "/tmp/calc-en-keys.json" },
  { name: "trade", en: "/tmp/trade-en-keys.json" },
  { name: "journal", en: "/tmp/journal-en-keys.json" },
  { name: "kontakt", en: "/tmp/kontakt-en.json" },
  { name: "datenschutz", en: "/tmp/datenschutz-en.json" },
];

let failed = false;
for (const { name, en: enPath } of pages) {
  const en = JSON.parse(fs.readFileSync(enPath, "utf8"));
  const bundle = JSON.parse(fs.readFileSync(path.join(i18nDir, `${name}.json`), "utf8"));
  const ek = leafPaths(en).sort().join("\n");
  for (const lang of ["ar", "es", "ru", "pt"]) {
    const lk = leafPaths(bundle[lang]).sort().join("\n");
    const tk = topKeys(bundle[lang]).join(",");
    const enTop = topKeys(en).join(",");
    if (enTop !== tk || ek !== lk) {
      console.error(`${name} ${lang}: FAIL (top or leaf mismatch)`);
      failed = true;
      continue;
    }
    console.log(`${name} ${lang}: topKeys OK (${topKeys(en).length}), leafPaths OK (${leafPaths(en).length})`);
  }
}
process.exit(failed ? 1 : 0);