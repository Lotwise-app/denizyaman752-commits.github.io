#!/usr/bin/env node
/**
 * Re-checks every source link of the knowledge lessons (v3.3.0).
 * HEAD first, GET on 405/403/501; 10 s timeout per URL.
 * 404 / 410 = the source is gone → exit 1. Timeouts, network errors, 403, 429 and 5xx are only reported
 * (some regulators block automated requests), so a flaky site cannot break the build.
 * Usage: node scripts/check-sources.mjs [--list]
 */
import { loadModel } from "./gen-knowledge.mjs";

const model = await loadModel();
const urls = new Map();
for (const les of model.lessons) {
  for (const sec of les.sections) {
    if (sec.k !== "sources") continue;
    for (const s of sec.src) {
      if (!urls.has(s.url)) urls.set(s.url, []);
      urls.get(s.url).push(les.slug);
    }
  }
}
if (process.argv.includes("--list")) {
  for (const [u, used] of urls) console.log(u + "  ← " + used.join(", "));
  process.exit(0);
}

async function probe(url) {
  for (const method of ["HEAD", "GET"]) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 10000);
    try {
      const r = await fetch(url, { method, redirect: "follow", signal: ctl.signal, headers: { "user-agent": "Mozilla/5.0 (Lotwise source check)" } });
      if (method === "HEAD" && [403, 405, 501].includes(r.status)) continue;
      return { status: r.status };
    } catch (e) {
      if (method === "GET") return { error: e.name === "AbortError" ? "timeout" : String(e.cause && e.cause.code || e.message) };
    } finally {
      clearTimeout(timer);
    }
  }
  return { error: "no response" };
}

let gone = 0, warn = 0;
const list = [...urls.keys()];
const results = await Promise.all(list.map((u) => probe(u)));
list.forEach((u, i) => {
  const r = results[i];
  if (r.status === 404 || r.status === 410) { gone += 1; console.log(`GONE ${r.status} ${u} (${urls.get(u).join(", ")})`); }
  else if (r.error || r.status >= 400) { warn += 1; console.log(`WARN ${r.error || r.status} ${u}`); }
  else console.log(`OK   ${r.status} ${u}`);
});
console.log(`${list.length} source URLs: ${list.length - gone - warn} reachable, ${warn} not checkable, ${gone} gone`);
process.exit(gone ? 1 : 0);
