#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const i18nDir = path.join(__dirname, "../../src/i18n");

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

function verify(page, en, bundle) {
  const ek = leafPaths(en).sort().join("\n");
  for (const lang of ["ar", "es", "ru", "pt"]) {
    const lk = leafPaths(bundle[lang]).sort().join("\n");
    if (ek !== lk) {
      const eSet = new Set(leafPaths(en));
      const lSet = new Set(leafPaths(bundle[lang]));
      const missing = [...eSet].filter((k) => !lSet.has(k));
      const extra = [...lSet].filter((k) => !eSet.has(k));
      throw new Error(
        `${page} ${lang}: key mismatch. missing=${missing.slice(0, 8).join("; ")} extra=${extra.slice(0, 8).join("; ")}`
      );
    }
  }
  console.log(`${page}: OK (${leafPaths(en).length} leaves × 4 langs)`);
}

const pages = [
  { name: "trade", en: "/tmp/trade-en-keys.json" },
  { name: "calc", en: "/tmp/calc-en-keys.json" },
];

for (const { name, en: enPath } of pages) {
  const en = JSON.parse(fs.readFileSync(enPath, "utf8"));
  const bundle = {};
  for (const lang of ["ar", "es", "ru", "pt"]) {
    const partPath = path.join(i18nDir, `_${name}-${lang}.json`);
    bundle[lang] = JSON.parse(fs.readFileSync(partPath, "utf8"));
  }
  verify(name, en, bundle);
  fs.writeFileSync(path.join(i18nDir, `${name}.json`), JSON.stringify(bundle, null, 2) + "\n");
}