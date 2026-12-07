/* Migrate-bundle import (redirect-old lotwise-migrate.json). Run: node tests/migrate_test.js */
const fs = require("fs");
const path = require("path");
const M = require(path.join(__dirname, "..", "src", "migrate.js"));

let failed = 0, passed = 0;
function check(cond, msg) {
  if (cond) passed++;
  else { failed++; console.log("FAIL " + msg); }
}

const fixturePath = path.join(__dirname, "fixtures", "lotwise-migrate.json");
check(fs.existsSync(fixturePath), "fixture present");
const sample = JSON.parse(fs.readFileSync(fixturePath, "utf8"));

check(M.isMigrateBundle(sample), "detect migrate-bundle");
check(M.isJournalExport(sample.journal), "nested journal export");
check(M.isAccountsExport(sample.accounts), "nested accounts export");

const jp = M.journalPayload(sample);
check(jp && jp.lotwise === "journal" && jp.data.trades.length === 1, "journalPayload from bundle");
check(jp.data.trades[0].market === "ETH", "journal trade market");

const ap = M.accountsPayload(sample);
check(ap && ap.live && ap.live.trades.length === 1, "accountsPayload from bundle");
check(ap.live.trades[0].symbol === "BTC", "live trade symbol");

function memStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)); },
    removeItem: (k) => { map.delete(k); },
    _map: map
  };
}

{
  const store = memStorage();
  const r = M.applyImport(sample, store);
  check(r.ok && r.wroteJournal && r.wroteAccounts, "applyImport writes both");
  const journal = JSON.parse(store.getItem("lw_journal"));
  check(Array.isArray(journal.trades) && journal.trades[0].id === "j1", "journal in storage");
  const live = JSON.parse(store.getItem("lw_acc_live"));
  check(live.trades[0].id === "t1", "live account in storage");
  check(store.getItem("tc_lang") === "de", "settings tc_lang");
  check(store.getItem("lw_pair") === "ETH", "settings lw_pair");
}

{
  // Empty journal side still accepted (redirect export with only paper data)
  const emptyJournal = JSON.parse(JSON.stringify(sample));
  emptyJournal.journal = { lotwise: "journal", version: 1, data: null };
  const store = memStorage();
  const r = M.applyImport(emptyJournal, store);
  check(r.ok && r.wroteAccounts && !r.wroteJournal, "empty journal data still ok");
  check(store.getItem("lw_acc_live"), "accounts still applied");
}

{
  // Plain journal export still works
  const plain = sample.journal;
  const store = memStorage();
  const r = M.applyImport(plain, store);
  check(r.ok && r.wroteJournal, "plain journal export");
  check(M.journalPayload(plain).data.trades.length === 1, "journalPayload plain");
}

{
  // Plain accounts export
  const plain = sample.accounts;
  const store = memStorage();
  const r = M.applyImport(plain, store);
  check(r.ok && r.wroteAccounts, "plain accounts export");
}

{
  check(M.applyImport({ lotwise: "nope" }, memStorage()).ok === false, "reject unknown");
  check(M.journalPayload({ lotwise: "migrate-bundle" }) === null, "bundle without journal → null payload");
}

console.log(failed === 0 ? "0 failed" : failed + " failed");
process.exit(failed === 0 ? 0 : 1);
