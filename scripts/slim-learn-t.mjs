#!/usr/bin/env node
import fs from "node:fs";
import vm from "node:vm";

const file = "src/learn/index.html";
let html = fs.readFileSync(file, "utf8");
const m = html.match(/const T = \{/);
if (!m) throw new Error("no T");
const start = m.index;
const braceAt = html.indexOf("{", start);
let depth = 0;
let i = braceAt;
for (; i < html.length; i++) {
  const c = html[i];
  if (c === '"' || c === "'" || c === "`") {
    const q = c;
    i += 1;
    while (i < html.length) {
      if (html[i] === "\\") {
        i += 2;
        continue;
      }
      if (html[i] === q) break;
      i += 1;
    }
    continue;
  }
  if (c === "{") depth += 1;
  else if (c === "}") {
    depth -= 1;
    if (depth === 0) break;
  }
}
const block = html.slice(braceAt, i + 1);
const T = vm.runInNewContext("(" + block + ")", Object.create(null));

const DROP = /^(ch\d|gloss|toc$|takeawayLbl$|mistakeLbl$|practice$|quiz$|check$|correct$|wrong$|calcPos$|overlayHint$|title$|lead$|disclaimer$)/;

for (const lang of Object.keys(T)) {
  const next = {};
  for (const [k, v] of Object.entries(T[lang])) {
    if (DROP.test(k)) continue;
    next[k] = v;
  }
  T[lang] = next;
}

function ser(obj, indent = 0) {
  const sp = "  ".repeat(indent);
  const sp2 = "  ".repeat(indent + 1);
  if (obj && typeof obj === "object" && !Array.isArray(obj)) {
    const keys = Object.keys(obj);
    return (
      "{\n" +
      keys.map((k) => sp2 + k + ": " + JSON.stringify(obj[k])).join(",\n") +
      "\n" +
      sp +
      "}"
    );
  }
  return JSON.stringify(obj);
}

const rebuilt = "const T = " + ser(T) + ";";
// Original has `};` after object — we matched only `}`, so skip optional `;`
let end = i + 1;
if (html[end] === ";") end += 1;
html = html.slice(0, start) + rebuilt + html.slice(end);
fs.writeFileSync(file, html);
console.log("slimmed", file, "lines", html.split("\n").length);
