#!/usr/bin/env node
/**
 * v3.1.0 /brokers/ compatibility table: src/provider-status.js must be regenerated from the recorded
 * test results (tests/_results/providers.json + tests/_live/sources.json), cover every provider and
 * feature, and every reason must have text in all 7 languages.
 */
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import { build, render, FEATURES } from "../scripts/provider-status.mjs";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
global.D = require(path.join(ROOT, "engine.js")).D;
const Paper = require(path.join(ROOT, "paper.js"));
const B = require(path.join(ROOT, "brokers-data.js"));
const { LOTWISE_CFD_I18N: S } = require(path.join(ROOT, "cfd-i18n.js"));
const PS = require(path.join(ROOT, "provider-status.js"));
const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];

let passed = 0, failed = 0;
function check(cond, msg) { if (cond) passed++; else { failed++; console.error("FAIL:", msg); } }

const results = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "_results", "providers.json"), "utf8"));
const live = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "_live", "sources.json"), "utf8"));
const fresh = render(build(results, live));
check(fs.readFileSync(path.join(ROOT, "src", "provider-status.js"), "utf8") === fresh, "src/provider-status.js matches the recorded results (run node scripts/provider-status.mjs)");
check(fs.readFileSync(path.join(ROOT, "provider-status.js"), "utf8").indexOf("LotwiseProviderStatus") >= 0, "built provider-status.js present");

check(JSON.stringify(PS.features) === JSON.stringify(FEATURES.concat(["source"])), "feature list");
const ids = PS.providers.map((p) => p.id);
Paper.EXCHANGE_ORDER.forEach((id) => check(ids.indexOf(id) >= 0, `crypto provider ${id} in table`));
B.BROKERS.forEach((br) => check(ids.indexOf(br.id) >= 0, `broker ${br.id} in table`));
check(ids.length === Paper.EXCHANGE_ORDER.length + B.BROKERS.length, "no extra providers");

const keys = {};
PS.providers.forEach((p) => {
  PS.features.forEach((f) => {
    const c = p.cells[f];
    check(c && ["ok", "warn", "no", "na"].indexOf(c.s) >= 0, `${p.id}.${f} has a status`);
    if (!c) return;
    check(c.s === "ok" || c.s === "na" || c.r.length > 0, `${p.id}.${f} ${c.s} has a reason`);
    check(c.s === "na" || c.checks > 0, `${p.id}.${f} backed by at least one check`);
    c.r.forEach((r) => { keys["ps_r_" + r.key] = r.vars || {}; });
  });
});
PS.features.forEach((f) => { keys["ps_col_" + f] = {}; });
["ok", "warn", "no", "na"].forEach((s) => { keys["ps_" + s] = {}; });
(PS.notAdded || []).forEach((n) => { keys["nadd_" + n.code] = {}; });
Object.keys(keys).forEach((k) => {
  LANGS.forEach((l) => {
    const s = S[l] && S[l][k];
    check(typeof s === "string" && s.length > 0, `${l}.${k} present`);
    if (typeof s !== "string") return;
    (s.match(/\{(\w+)\}/g) || []).forEach((ph) => check(Object.prototype.hasOwnProperty.call(keys[k], ph.slice(1, -1)), `${l}.${k}: placeholder ${ph} has a value`));
  });
});
check(B.NOT_ADDED.length === (PS.notAdded || []).length, "not-added brokers listed");

const page = fs.readFileSync(path.join(ROOT, "brokers", "index.html"), "utf8");
check(/provider-status\.js\?v=/.test(page) && /brokers-page\.js\?v=/.test(page), "brokers page loads status + renderer with ?v=");
check(/id="notAffiliated"/.test(page), "not-affiliated notice");
const sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"].forEach((l) => check(sm.indexOf(`https://lotwise-app.github.io/${l}brokers/`) >= 0, `sitemap ${l}brokers/`));

console.log(`provider_status_test: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
