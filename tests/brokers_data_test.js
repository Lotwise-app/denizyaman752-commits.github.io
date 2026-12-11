#!/usr/bin/env node
/**
 * v3.1.0 broker profiles: every value has a source (URL + check date) or is marked "not verified",
 * every account has a commission entry per symbol group, every symbol has a reference source.
 * Runs against the built brokers-data.js (repo root, after npm run build).
 */
const path = require("path");
const root = path.resolve(__dirname, "..", process.argv[2] || ".");
const B = require(path.join(root, "brokers-data.js"));

let passed = 0, failed = 0;
function check(cond, msg) {
  if (cond) passed += 1;
  else { failed += 1; console.error("FAIL:", msg); }
}

const NUM = /^\d+(\.\d+)?$/;
function value(v, where) {
  check(v && typeof v === "object", where + ": value object");
  if (!v) return;
  const hasSrc = typeof v.s === "string" && v.s.length > 0;
  const hasNv = typeof v.nv === "string" && v.nv.length > 0;
  check(hasSrc || hasNv, where + ": needs a source id or a not-verified reason");
  if (hasSrc) check(!!B.SOURCES[v.s], where + ": unknown source " + v.s);
  if (v.v !== null && v.v !== undefined && !Array.isArray(v.v)) check(NUM.test(String(v.v)), where + ": numeric string, got " + v.v);
  if (hasSrc && !hasNv) check(v.v !== null && v.v !== undefined, where + ": verified value must not be empty");
}

check(/^\d{4}-\d{2}-\d{2}\.\d+$/.test(B.VERSION), "data file has a version");
for (const id of Object.keys(B.SOURCES)) {
  const s = B.SOURCES[id];
  check(/^https:\/\//.test(s.url), id + ": https url");
  check(/^\d{4}-\d{2}-\d{2}$/.test(s.checked), id + ": checked date");
  check(typeof s.title === "string" && s.title.length > 3, id + ": title");
}

const ids = new Set();
for (const s of B.SYMBOLS) {
  check(!ids.has(s.id), "unique symbol " + s.id); ids.add(s.id);
  check(B.GROUPS.indexOf(s.group) >= 0, s.id + ": group");
  check(s.ref && (s.ref.src === "kraken" || s.ref.src === "hlxyz") && s.ref.code, s.id + ": reference source");
  check(/^[A-Z]{3}$/.test(s.quote), s.id + ": quote currency");
  check(Number.isInteger(s.digits), s.id + ": digits");
  if (s.group === "fx") {
    check(s.pip === (s.quote === "JPY" ? "0.01" : "0.0001"), s.id + ": pip size");
    check(s.id === s.base + s.quote, s.id + ": base+quote");
    check(s.ref.ws === s.base + "/" + s.quote, s.id + ": ws symbol");
  }
}
for (const need of ["EURUSD", "GBPUSD", "USDJPY", "USDCHF", "USDCAD", "AUDUSD", "XAUUSD", "XAGUSD", "USOIL", "UKOIL", "US500", "NAS100", "JP225", "AAPL", "TSLA", "NVDA", "MSFT", "AMZN"]) {
  check(ids.has(need), "catalogue contains " + need);
}
for (const m of B.MISSING) check(!ids.has(m), m + " is listed as missing, not in the catalogue");

const bids = new Set();
for (const b of B.BROKERS) {
  check(!bids.has(b.id), "unique broker " + b.id); bids.add(b.id);
  check(b.accounts.length >= 2, b.id + ": at least two account types");
  check(b.accounts.filter(a => a.beginner).length === 1, b.id + ": one beginner account");
  for (const a of b.accounts) for (const g of B.GROUPS) value(a.comm[g], `${b.id}.${a.id}.comm.${g}`);
  value(b.leverage, b.id + ".leverage");
  value(b.stopOut, b.id + ".stopOut");
  check(b.currencies && (b.currencies.s || b.currencies.nv), b.id + ".currencies sourced or not verified");
  for (const g of B.GROUPS) {
    const grp = b.grp[g];
    check(!!grp, `${b.id}.grp.${g} exists`);
    if (!grp) continue;
    for (const k of ["contract", "minLot", "step"]) value(grp[k], `${b.id}.grp.${g}.${k}`);
    if (grp.hours) {
      check(!!B.SOURCES[grp.hours.s], `${b.id}.grp.${g}.hours source`);
      check(["server", "ny", "utc"].indexOf(grp.hours.tz) >= 0, `${b.id}.grp.${g}.hours tz`);
    }
  }
  for (const sid of Object.keys(b.sym)) {
    check(ids.has(sid), `${b.id}.sym.${sid} is a catalogue symbol`);
    const so = b.sym[sid];
    for (const k of ["contract", "minLot", "step"]) if (so[k]) value(so[k], `${b.id}.sym.${sid}.${k}`);
    if (so.spread) for (const acc of Object.keys(so.spread)) {
      const sp = so.spread[acc];
      check(acc === "*" || b.accounts.some(a => a.id === acc), `${b.id}.sym.${sid}.spread.${acc} account`);
      value(sp, `${b.id}.sym.${sid}.spread.${acc}`);
      check(sp.kind === "avg" || sp.kind === "from", `${b.id}.sym.${sid}.spread.${acc} kind`);
    }
    if (so.comm) for (const acc of Object.keys(so.comm)) value(so.comm[acc], `${b.id}.sym.${sid}.comm.${acc}`);
  }
  check(b.swap && B.SOURCES[b.swap.s], b.id + ": swap note with source");
}
for (const need of ["icmarkets", "pepperstone", "vtmarkets", "exness", "xm", "fpmarkets"]) check(bids.has(need), "broker " + need);
for (const n of B.NOT_ADDED) check(n.name && n.reason, "not-added broker has reason: " + n.name);

/* hand-checked spot values from the broker pages */
const ic = B.broker("icmarkets");
check(B.account(ic, "raw").comm.fx.v === "3.5", "IC Raw 3.5 USD per lot per side");
check(ic.sym.EURUSD.spread.raw.v === "0.1" && ic.sym.EURUSD.spread.raw.kind === "avg", "IC Raw EURUSD average 0.1");
check(ic.sym.US500.spread["*"].v === "0.492", "IC US500 average 0.492");
check(ic.leverage.v === "5000" && ic.stopOut.v === "50", "IC leverage 5000, stop-out 50");
check(B.broker("pepperstone").sym.XAUUSD.contract.v === "100", "Pepperstone XAU 100 oz");
check(B.broker("exness").sym.XAGUSD.contract.v === "5000", "Exness XAG 5000 oz");
check(B.broker("exness").sym.US500.minLot.v === "0.14", "Exness US500 min lot 0.14");
check(B.account("vtmarkets", "ecn").comm.fx.v === "3", "VT RAW ECN 3 USD per side");
check(B.account("fpmarkets", "raw").comm.fx.byCcy.EUR === "2.75", "FP Raw EUR 2.75");
check(B.account("xm", "zero").comm.fx.per === "usd100k_side", "XM Zero commission per 100k USD notional");
check(B.ESMA.caps.fxMajor === "30" && B.ESMA.caps.stocks === "5", "ESMA caps");

console.log(`brokers_data_test: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
