#!/usr/bin/env node
/**
 * Build Lotwise for GitHub Pages / old Safari (iOS 11+).
 * Transforms modern JS (??, ?., …) with esbuild; copies static assets as-is.
 * Never touches google*.html verification files in the repo root.
 */
import * as esbuild from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");

const BANNER_JS = "/* Generated from src/ – do not edit, run npm run build */\n";
const BANNER_HTML = "<!-- Generated from src/ – do not edit, run npm run build -->\n";

const TRANSFORM = {
  target: "safari11",
  loader: "js",
  supported: { destructuring: true },
};

function lower(code) {
  return esbuild.transformSync(code, TRANSFORM).code;
}

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function ensureDir(file) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
}

function buildFile(srcFile) {
  const rel = path.relative(SRC, srcFile);
  const outFile = path.join(ROOT, rel);

  // Safety: never write over Google Search Console verification pages
  if (/^google[0-9a-f]+\.html$/i.test(path.basename(outFile))) {
    throw new Error(`Refusing to overwrite verification file: ${rel}`);
  }

  ensureDir(outFile);

  if (rel.endsWith(".js")) {
    const code = lower(fs.readFileSync(srcFile, "utf8"));
    fs.writeFileSync(outFile, BANNER_JS + code);
    return;
  }

  if (rel.endsWith(".html")) {
    let text = fs.readFileSync(srcFile, "utf8");
    text = text.replace(/<script>([\s\S]*?)<\/script>/g, (_m, code) => {
      return "<script>\n" + lower(code) + "</script>";
    });
    fs.writeFileSync(outFile, BANNER_HTML + text);
    return;
  }

  // Static assets (img/, robots.txt, sitemap.xml, …): byte-identical copy
  fs.copyFileSync(srcFile, outFile);
}

if (!fs.existsSync(SRC)) {
  console.error("src/ missing – nothing to build");
  process.exit(1);
}

const files = walk(SRC);
for (const f of files) buildFile(f);
console.log(`Built ${files.length} file(s) from src/ → repo root`);
