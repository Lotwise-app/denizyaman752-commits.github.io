#!/usr/bin/env node
/**
 * Browser-simulation: run built root scripts in node:vm without module/require
 * (same order as <script src> tags). Catches var-hoisting bugs that only show
 * up when the browser branch of paper.js / journal.js is taken.
 */
const fs = require("fs");
const path = require("path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");

let failed = 0;
let passed = 0;

function ok(cond, msg) {
  if (cond) passed += 1;
  else {
    failed += 1;
    console.log("FAIL " + msg);
  }
}

function near(actual, expected, msg, eps) {
  eps = eps == null ? 0.05 : eps;
  const a = Number(actual);
  const e = Number(expected);
  ok(Number.isFinite(a) && Math.abs(a - e) <= eps, msg + " (got " + actual + ", expected ≈ " + expected + ")");
}

function browserSandbox() {
  // No module / require → forces the browser branch in paper.js & journal.js.
  const ctx = {
    console: console,
    BigInt: BigInt,
    Math: Math,
    Number: Number,
    String: String,
    Array: Array,
    Object: Object,
    Boolean: Boolean,
    JSON: JSON,
    Error: Error,
    TypeError: TypeError,
    RangeError: RangeError,
    parseInt: parseInt,
    parseFloat: parseFloat,
    isNaN: isNaN,
    isFinite: isFinite,
    Infinity: Infinity,
    NaN: NaN,
    undefined: undefined,
    Date: Date,
    RegExp: RegExp,
    Map: Map,
    Set: Set,
    Promise: Promise,
    Symbol: Symbol,
    encodeURIComponent: encodeURIComponent,
    decodeURIComponent: decodeURIComponent
  };
  vm.createContext(ctx);
  return ctx;
}

function runScript(ctx, rel) {
  const full = path.join(ROOT, rel);
  const code = fs.readFileSync(full, "utf8");
  vm.runInContext(code, ctx, { filename: rel });
}

function localScriptFiles(htmlRel) {
  const text = fs.readFileSync(path.join(ROOT, htmlRel), "utf8");
  const out = [];
  const re = /<script\b[^>]*\bsrc\s*=\s*(["'])([^"']+)\1/gi;
  let m;
  while ((m = re.exec(text))) {
    const src = m[2];
    if (/^(https?:)?\/\//i.test(src) || src.startsWith("data:")) continue;
    const clean = src.split("?")[0].split("#")[0];
    if (!/\.js$/i.test(clean)) continue;
    // Resolve relative to the HTML file's directory
    const abs = clean.startsWith("/") ? path.join(ROOT, clean) : path.normalize(path.join(path.dirname(path.join(ROOT, htmlRel)), clean));
    const rel = path.relative(ROOT, abs);
    out.push(rel);
  }
  return out;
}

function loadChain(label, files) {
  const ctx = browserSandbox();
  try {
    for (const f of files) runScript(ctx, f);
    ok(true, label + ": scripts loaded without error");
  } catch (e) {
    ok(false, label + ": scripts threw: " + (e && e.message ? e.message : e));
    return null;
  }
  return ctx;
}

/* --- 1. engine → paper → journal (journal page chain) --- */
{
  const ctx = loadChain("journal chain", ["engine.js", "paper.js", "journal.js"]);
  if (ctx) {
    ok(vm.runInContext("typeof Paper !== 'undefined' && Paper !== null", ctx), "Paper is defined");
    ok(vm.runInContext("typeof Paper.isBinanceUnavailable === 'function'", ctx), "Paper.isBinanceUnavailable defined");
    ok(vm.runInContext("Paper.isBinanceUnavailable(new TypeError('Failed to fetch')) === true", ctx),
      "Failed to fetch → try OKX");
    ok(vm.runInContext("Paper.isBinanceUnavailable({status:451,message:'HTTP 451'}) === true", ctx),
      "HTTP 451 → try OKX");
    ok(vm.runInContext("Paper.isBinanceUnavailable(new Error('TIMEOUT')) === true", ctx),
      "TIMEOUT → try OKX");
    ok(vm.runInContext("typeof Journal !== 'undefined' && Journal !== null", ctx), "Journal is defined");
    ok(vm.runInContext("typeof Journal.computeMetrics === 'function'", ctx), "Journal.computeMetrics is a function");

    /*
      Hand calc (SHORT, entry 3769.8, lev 100, mmr 0.5 %):
        liq = entry × (1 + 1/lev − mmr) = 3769.8 × (1 + 0.01 − 0.005)
            = 3769.8 × 1.005 = 3788.649 ≈ 3788.8
        SL 3783.2 < liq → liqBeforeSl === false
    */
    const m = vm.runInContext(
      'Journal.computeMetrics({side:"SHORT",entry:"3769.8",stop:"3783.2",qty:"0.094",' +
        'lev:"100",feeIn:"0.05",feeOut:"0.05",equity:"92"})',
      ctx
    );
    ok(m.liqBeforeSl === false, "vm computeMetrics: liqBeforeSl === false");
    near(m.liq, 3788.8, "vm computeMetrics: liquidation ≈ 3788.8", 0.2);
  }
}

/* --- 2. Same for trade/ and the start page (their local scripts only) --- */
{
  const homeScripts = localScriptFiles("index.html");
  ok(homeScripts.length > 0, "index.html has local scripts");
  ok(!!loadChain("index.html chain", homeScripts), "index: script chain loads");
  const calcScripts = localScriptFiles(path.join("calculator", "index.html"));
  ok(calcScripts.length > 0, "calculator/index.html has local scripts");
  const calcCtx = loadChain("calculator/index.html chain", calcScripts);
  if (calcCtx) {
    ok(vm.runInContext("typeof Paper !== 'undefined' && Paper !== null", calcCtx), "calculator: Paper defined");
  }
}
{
  const tradeScripts = localScriptFiles(path.join("trade", "index.html"));
  ok(tradeScripts.length > 0, "trade/index.html has local scripts");
  const tradeCtx = loadChain("trade/index.html chain", tradeScripts);
  if (tradeCtx) {
    ok(vm.runInContext("typeof Paper !== 'undefined' && Paper !== null", tradeCtx), "trade: Paper defined");
  }
}
{
  const journalScripts = localScriptFiles(path.join("journal", "index.html"));
  ok(journalScripts.length > 0, "journal/index.html has local scripts");
  const jCtx = loadChain("journal/index.html chain", journalScripts);
  if (jCtx) {
    ok(vm.runInContext("typeof Journal !== 'undefined' && Journal !== null", jCtx), "journal page: Journal defined");
  }
}

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
