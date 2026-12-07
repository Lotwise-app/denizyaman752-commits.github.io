/* Lotwise migrate-bundle helpers – parse redirect-page backups (lotwise-migrate.json).
   Pure logic: no DOM. Works in browser (global) and Node (module.exports). */
var LotwiseMigrate = (function () {
  "use strict";

  function isMigrateBundle(j) {
    return !!(j && j.lotwise === "migrate-bundle");
  }

  function isJournalExport(j) {
    return !!(j && j.lotwise === "journal" && j.data && Array.isArray(j.data.trades));
  }

  function isAccountsExport(j) {
    return !!(j && j.lotwise === "accounts");
  }

  /** Normalize journal payload from a plain journal export or migrate-bundle. */
  function journalPayload(j) {
    if (!j) return null;
    if (isMigrateBundle(j)) {
      var inner = j.journal;
      if (isJournalExport(inner)) return inner;
      // Raw store accidentally nested (trades at top level of journal field)
      if (inner && Array.isArray(inner.trades)) {
        return { lotwise: "journal", version: inner.version || 1, data: inner };
      }
      return null;
    }
    if (isJournalExport(j)) return j;
    return null;
  }

  /** Normalize accounts payload from a plain accounts export or migrate-bundle. */
  function accountsPayload(j) {
    if (!j) return null;
    if (isMigrateBundle(j)) {
      var inner = j.accounts;
      if (isAccountsExport(inner)) return inner;
      return null;
    }
    if (isAccountsExport(j)) return j;
    return null;
  }

  function applySettings(settings, storage) {
    if (!settings || !storage) return;
    try {
      if (settings.tc_lang) storage.setItem("tc_lang", settings.tc_lang);
      if (settings.lw_lang) storage.setItem("lw_lang", settings.lw_lang);
      if (settings.lw_pair) storage.setItem("lw_pair", settings.lw_pair);
      if (settings.lw_risk_unit) storage.setItem("lw_risk_unit", settings.lw_risk_unit);
    } catch (e) {}
  }

  /**
   * Apply a migrate-bundle (or journal/accounts export) into a Storage-like object.
   * Returns { ok, wroteJournal, wroteAccounts }.
   */
  function applyImport(j, storage) {
    var out = { ok: false, wroteJournal: false, wroteAccounts: false };
    if (!j || !storage) return out;

    if (isMigrateBundle(j)) {
      var jp = journalPayload(j);
      if (jp) {
        try {
          storage.setItem("lw_journal", JSON.stringify(jp.data));
          out.wroteJournal = true;
        } catch (e) {}
      }
      var ap = accountsPayload(j);
      if (ap) {
        try {
          if (ap.live) {
            storage.setItem("lw_acc_live", JSON.stringify(ap.live));
            out.wroteAccounts = true;
          }
          if (ap.replay) {
            storage.setItem("lw_acc_replay", JSON.stringify(ap.replay));
            out.wroteAccounts = true;
          }
        } catch (e) {}
      }
      applySettings(j.settings, storage);
      // Bundle is accepted even when one side is empty (redirect export with only journal or only accounts).
      out.ok = out.wroteJournal || out.wroteAccounts || !!(j.settings && (j.settings.tc_lang || j.settings.lw_pair));
      if (!out.ok && (j.journal || j.accounts || j.settings)) {
        // Explicit empty migrate still counts as understood format.
        out.ok = true;
      }
      return out;
    }

    if (isJournalExport(j)) {
      try {
        storage.setItem("lw_journal", JSON.stringify(j.data));
        out.wroteJournal = true;
        out.ok = true;
      } catch (e) {}
      return out;
    }

    if (isAccountsExport(j)) {
      try {
        if (j.live) {
          storage.setItem("lw_acc_live", JSON.stringify(j.live));
          out.wroteAccounts = true;
        }
        if (j.replay) {
          storage.setItem("lw_acc_replay", JSON.stringify(j.replay));
          out.wroteAccounts = true;
        }
        out.ok = out.wroteAccounts;
      } catch (e) {}
      return out;
    }

    return out;
  }

  return {
    isMigrateBundle: isMigrateBundle,
    isJournalExport: isJournalExport,
    isAccountsExport: isAccountsExport,
    journalPayload: journalPayload,
    accountsPayload: accountsPayload,
    applySettings: applySettings,
    applyImport: applyImport
  };
})();

if (typeof module !== "undefined" && module.exports) module.exports = LotwiseMigrate;
