#!/usr/bin/env node
/** Copy built Lotwise site (repo root after npm run build) into apps/ios/www and cap sync. */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IOS = path.resolve(__dirname, "..");
const ROOT = path.resolve(IOS, "../..");
const WWW = path.join(IOS, "www");

const skip = new Set([
  ".git", "node_modules", "apps", "tests", "scripts", "src",
  "package.json", "package-lock.json", "STORE.md", "CHANGELOG.md",
  "README.md", "exchanges-status.md", ".github", "redirect-old", "docs",
  "SECURITY.md", "translation-review.md", ".gitignore", ".nojekyll"
]);

fs.rmSync(WWW, { recursive: true, force: true });
fs.mkdirSync(WWW, { recursive: true });

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const name of fs.readdirSync(from)) {
    if (skip.has(name)) continue;
    const src = path.join(from, name);
    const dst = path.join(to, name);
    const st = fs.statSync(src);
    if (st.isDirectory()) copyDir(src, dst);
    else fs.copyFileSync(src, dst);
  }
}
copyDir(ROOT, WWW);
console.log("www synced from repo root");
const r = spawnSync("npx", ["cap", "sync", "ios"], { cwd: IOS, stdio: "inherit", shell: false });
process.exit(r.status || 0);
