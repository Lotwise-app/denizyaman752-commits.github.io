#!/usr/bin/env node
/**
 * Lotwise test suite:
 *  1. npm run build
 *  2. paper engine unit tests (must report "0 failed")
 *  3. no ?? / ?. left as JS syntax in built output
 *  4. build is deterministic (second build → identical files)
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");

const BUILT = [
  "index.html",
  "engine.js",
  "paper.js",
  "journal.js",
  path.join("trade", "index.html"),
  path.join("journal", "index.html"),
];

function fail(msg) {
  console.error("FAIL:", msg);
  process.exit(1);
}

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    ...opts,
  });
  if (r.status !== 0) {
    process.stdout.write(r.stdout || "");
    process.stderr.write(r.stderr || "");
    fail(`${cmd} ${args.join(" ")} exited ${r.status}`);
  }
  return r;
}

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function hashFile(p) {
  return crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
}

function snapshotBuilt() {
  const map = {};
  for (const rel of walk(SRC).map((f) => path.relative(SRC, f))) {
    // google verification is never built; everything else from src lands at root
    if (/^google[0-9a-f]+\.html$/i.test(path.basename(rel))) continue;
    const out = path.join(ROOT, rel);
    if (!fs.existsSync(out)) fail(`built file missing: ${rel}`);
    map[rel] = hashFile(out);
  }
  return map;
}

function jsChunksFromBuilt() {
  const chunks = [];
  for (const rel of BUILT) {
    const full = path.join(ROOT, rel);
    const text = fs.readFileSync(full, "utf8");
    if (rel.endsWith(".js")) {
      chunks.push({ file: rel, code: text });
    } else {
      const re = /<script>([\s\S]*?)<\/script>/g;
      let m;
      let i = 0;
      while ((m = re.exec(text))) {
        i += 1;
        chunks.push({ file: `${rel}#script${i}`, code: m[1] });
      }
    }
  }
  return chunks;
}

function checkNoModernSyntax() {
  // Nullish coalescing / optional chaining as operators (not in strings is hard;
  // after safari11 transform these tokens must not remain in emitted JS at all).
  const bad = [];
  for (const { file, code } of jsChunksFromBuilt()) {
    if (code.includes("??")) bad.push(`${file}: contains ??`);
    if (/\?\./.test(code)) bad.push(`${file}: contains ?.`);
  }
  if (bad.length) fail("modern JS syntax still present:\n  " + bad.join("\n  "));
  console.log("OK: no ?? or ?. in built JavaScript");
}

function checkCacheBust() {
  const htmlFiles = ["index.html", path.join("trade", "index.html"), path.join("journal", "index.html")];
  for (const rel of htmlFiles) {
    const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const re = /<script\b[^>]*\bsrc\s*=\s*(["'])([^"']+)\1/gi;
    let m;
    let found = 0;
    while ((m = re.exec(text))) {
      const src = m[2];
      if (/^(https?:)?\/\//i.test(src) || src.startsWith("data:")) continue;
      if (!/\.js(\?|$)/i.test(src)) continue;
      found += 1;
      if (!/\?v=[0-9a-f]{8,}/i.test(src)) {
        fail(`${rel}: local script missing content-hash ?v=: ${src}`);
      }
    }
    if (found === 0) fail(`${rel}: expected local <script src="…js?v=…"> tags`);
  }
  console.log("OK: built HTML local scripts have ?v= cache-busting");
}

// --- 1. build ---
console.log("→ build");
run(process.execPath, [path.join("scripts", "build.mjs")]);

const first = snapshotBuilt();

// --- 2. paper engine tests ---
console.log("→ paper_engine_test.js");
const unit = run(process.execPath, [path.join("tests", "paper_engine_test.js"), "."]);
process.stdout.write(unit.stdout);
if (unit.stderr) process.stderr.write(unit.stderr);
if (!/\b0 failed\b/.test(unit.stdout)) fail('paper_engine_test.js did not report "0 failed"');
console.log('OK: paper_engine_test.js reported "0 failed"');

console.log("→ journal_test.js");
const journal = run(process.execPath, [path.join("tests", "journal_test.js")]);
process.stdout.write(journal.stdout);
if (journal.stderr) process.stderr.write(journal.stderr);
if (!/\b0 failed\b/.test(journal.stdout)) fail('journal_test.js did not report "0 failed"');
console.log('OK: journal_test.js reported "0 failed"');

console.log("→ browser_vm_test.js");
const browserVm = run(process.execPath, [path.join("tests", "browser_vm_test.js")]);
process.stdout.write(browserVm.stdout);
if (browserVm.stderr) process.stderr.write(browserVm.stderr);
if (!/\b0 failed\b/.test(browserVm.stdout)) fail('browser_vm_test.js did not report "0 failed"');
console.log('OK: browser_vm_test.js reported "0 failed"');

// --- 3. no ?? / ?. ---
checkNoModernSyntax();

// --- 4. cache-busting on local scripts ---
checkCacheBust();

// --- 5. deterministic build ---
console.log("→ second build (determinism)");
run(process.execPath, [path.join("scripts", "build.mjs")]);
const second = snapshotBuilt();
const keys = Object.keys(first).sort();
for (const k of keys) {
  if (first[k] !== second[k]) fail(`non-deterministic build: ${k}`);
}
if (Object.keys(second).length !== keys.length) fail("built file set changed between builds");
console.log(`OK: second build identical (${keys.length} files)`);

console.log("All tests passed.");
