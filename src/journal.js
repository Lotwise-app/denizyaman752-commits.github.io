/* Lotwise real-trade journal – pure logic: localStorage only, no network, no real orders.
   Uses engine.js (exact Dec) and paper.js (liqPrice). */
var Journal = (function () {
  "use strict";
  var ENG = (typeof module !== "undefined" && typeof require === "function")
    ? require("./engine.js")
    : { D: D, CalcError: CalcError, riskReward: riskReward, tradePnl: tradePnl };
  var PaperLib = (typeof module !== "undefined" && typeof require === "function")
    ? require("./paper.js")
    : (typeof Paper !== "undefined" ? Paper : null);
  var Dd = ENG.D, ZERO = Dd("0"), HUNDRED = Dd("100");

  var STORAGE_KEY = "lw_journal";
  var VERSION = 1;

  var MARKET_SUGGESTIONS = ["BTC", "ETH", "SOL", "XRP", "BNB", "DOGE", "ADA", "LINK", "XAU", "XAG"];

  var DEFAULT_CHECKLIST = [
    { id: "trend", key: "chkTrend" },
    { id: "confirm", key: "chkConfirm" },
    { id: "rr", key: "chkRr" },
    { id: "slLiq", key: "chkSlLiq" },
    { id: "liqBehind", key: "chkLiqBehind" },
    { id: "news", key: "chkNews" },
    { id: "btc", key: "chkBtc" }
  ];

  var FEELINGS = ["calm", "impatient", "fomo", "revenge", "unsure", "overconfident"];

  var RULE_BREAKS = [
    { id: "early", key: "rbEarly" },
    { id: "chase", key: "rbChase" },
    { id: "movedSl", key: "rbMovedSl" },
    { id: "highLev", key: "rbHighLev" },
    { id: "bigRisk", key: "rbBigRisk" },
    { id: "revenge", key: "rbRevenge" },
    { id: "ignorePlan", key: "rbIgnorePlan" },
    { id: "overtrade", key: "rbOvertrade" }
  ];

  var SETUPS = [
    { id: "sweep_choch", key: "setupSweep" },
    { id: "bos", key: "setupBos" },
    { id: "fvg", key: "setupFvg" },
    { id: "breakout", key: "setupBreakout" },
    { id: "other", key: "setupOther" }
  ];

  function emptyStore() {
    return {
      version: VERSION,
      trades: [],
      checklist: DEFAULT_CHECKLIST.map(function (c) { return { id: c.id, key: c.key }; }),
      customSetups: [],
      lastBackupAt: null,
      seq: 0
    };
  }

  function loadRaw(storage) {
    storage = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!storage) return emptyStore();
    try {
      var raw = storage.getItem(STORAGE_KEY);
      if (!raw) return emptyStore();
      var data = JSON.parse(raw);
      if (!data || data.version !== VERSION || !Array.isArray(data.trades)) return emptyStore();
      if (!Array.isArray(data.checklist) || !data.checklist.length) data.checklist = emptyStore().checklist;
      if (!Array.isArray(data.customSetups)) data.customSetups = [];
      if (typeof data.seq !== "number") data.seq = data.trades.length;
      return data;
    } catch (e) {
      return emptyStore();
    }
  }

  function builtinSetup(id) {
    for (var i = 0; i < SETUPS.length; i++) if (SETUPS[i].id === id) return SETUPS[i];
    return null;
  }

  function findCustomSetup(data, id) {
    var list = (data && data.customSetups) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function setupName(data, id, translateFn) {
    var b = builtinSetup(id);
    if (b) return translateFn ? translateFn(b.key) : b.key;
    var c = findCustomSetup(data, id);
    return c ? c.name : (id || "–");
  }

  function addCustomSetup(data, name) {
    var n = String(name || "").trim().slice(0, 80);
    if (!n) return null;
    data.customSetups = data.customSetups || [];
    var id = "custom_" + Date.now().toString(36) + "_" + Math.floor(Math.random() * 1e4).toString(36);
    var row = { id: id, name: n };
    data.customSetups.push(row);
    return row;
  }

  function removeCustomSetup(data, id) {
    var used = (data.trades || []).some(function (t) { return t.setup === id; });
    if (used) return { ok: false, reason: "IN_USE" };
    data.customSetups = (data.customSetups || []).filter(function (s) { return s.id !== id; });
    return { ok: true };
  }

  /** Backup reminder: only with ≥5 trades and last backup missing or older than 7 days. */
  function needsBackupReminder(data, nowMs) {
    if (!data || !Array.isArray(data.trades) || data.trades.length < 5) return false;
    return daysSinceBackup(data, nowMs) > 7;
  }

  function saveRaw(data, storage) {
    storage = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!storage) return false;
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  function pctToRate(pct) {
    if (pct === null || pct === undefined || String(pct).trim() === "") return null;
    return Dd(pct).div(HUNDRED).toPlain();
  }

  /**
   * Compute risk, planned R:R, result in USDT/R, estimated liquidation.
   * Prices are the ones the trader enters (no forced slippage) so the journal
   * matches their fill notes; optional fee % are still included.
   */
  function computeMetrics(input) {
    var side = input.side;
    var entry = Dd(input.entry);
    var stop = Dd(input.stop);
    var qty = Dd(input.qty);
    var equity = input.equity != null && String(input.equity).trim() !== "" ? Dd(input.equity) : null;
    var lev = input.lev != null && String(input.lev).trim() !== "" ? Dd(input.lev) : null;
    var feeIn = pctToRate(input.feeIn);
    var feeOut = pctToRate(input.feeOut);
    var mmr = input.mmr != null && String(input.mmr).trim() !== "" ? String(input.mmr) : "0.5";
    var tp = input.tp != null && String(input.tp).trim() !== "" ? String(input.tp) : null;
    var exit = input.exit != null && String(input.exit).trim() !== "" ? String(input.exit) : null;

    if (side !== "LONG" && side !== "SHORT") throw new ENG.CalcError("VALIDATION_ERROR", "INVALID");
    if (qty.le(ZERO)) throw new ENG.CalcError("VALIDATION_ERROR", "QTY");
    if (side === "LONG" && !stop.lt(entry)) throw new ENG.CalcError("INVALID_STOP_DIRECTION", "STOP_LONG");
    if (side === "SHORT" && !stop.gt(entry)) throw new ENG.CalcError("INVALID_STOP_DIRECTION", "STOP_SHORT");
    if (tp) {
      var T = Dd(tp);
      if (side === "LONG" && !T.gt(entry)) throw new ENG.CalcError("INVALID_TAKE_PROFIT_DIRECTION", "TP_LONG");
      if (side === "SHORT" && !T.lt(entry)) throw new ENG.CalcError("INVALID_TAKE_PROFIT_DIRECTION", "TP_SHORT");
    }

    var stopDist = entry.sub(stop).abs();
    var grossRisk = stopDist.mul(qty);
    // fees on entry+stop notionals (same basis as tradePnl at the stop)
    var fe = feeIn != null ? Dd(feeIn) : ZERO;
    var fx = feeOut != null ? Dd(feeOut) : ZERO;
    var feeRisk = entry.mul(qty).mul(fe).add(stop.mul(qty).mul(fx));
    var riskUsdt = grossRisk.add(feeRisk);
    var riskPercent = equity && equity.gt(ZERO) ? riskUsdt.div(equity).mul(HUNDRED) : null;

    var plannedRR = null, plannedNetRR = null;
    if (tp) {
      var rr = ENG.riskReward({
        side: side,
        entry: entry.toPlain(),
        stop: stop.toPlain(),
        takeProfit: tp,
        costs: { entryFee: feeIn, exitFee: feeOut, slippageBps: "0" }
      });
      plannedRR = rr.grossRR ? rr.grossRR.toPlain() : null;
      plannedNetRR = rr.netRR ? rr.netRR.toPlain() : null;
    }

    var resultUsdt = null, resultR = null;
    if (exit) {
      var pnl = ENG.tradePnl({
        side: side,
        quantity: qty.toPlain(),
        entry: entry.toPlain(),
        exit: exit,
        entryFee: feeIn,
        exitFee: feeOut,
        funding: "0",
        initialRisk: riskUsdt.toPlain()
      });
      resultUsdt = pnl.net.toPlain();
      resultR = pnl.r ? pnl.r.toPlain() : null;
    }

    var liq = null, liqBeforeSl = false;
    if (lev && PaperLib && PaperLib.liqPrice) {
      liq = PaperLib.liqPrice(side, entry.toPlain(), lev.toPlain(), mmr).toPlain();
      // Liquidation before SL: LONG → liq above SL (closer to entry from below = higher than SL means SL is beyond liq)
      // LONG: liq is below entry; SL should be above liq. Warn if SL <= liq.
      // SHORT: liq is above entry; SL should be below liq. Warn if SL >= liq.
      if (side === "LONG") liqBeforeSl = stop.le(Dd(liq));
      else liqBeforeSl = stop.ge(Dd(liq));
    }

    return {
      stopDistance: stopDist.toPlain(),
      riskUsdt: riskUsdt.toPlain(),
      riskPercent: riskPercent ? riskPercent.toPlain() : null,
      plannedRR: plannedRR,
      plannedNetRR: plannedNetRR,
      resultUsdt: resultUsdt,
      resultR: resultR,
      liq: liq,
      liqBeforeSl: liqBeforeSl
    };
  }

  function sumPlain(arr, key) {
    return arr.reduce(function (acc, t) {
      var v = t[key];
      if (v === null || v === undefined || v === "") return acc;
      return acc.add(v);
    }, ZERO);
  }

  function avgR(trades) {
    var rs = trades.filter(function (t) { return t.resultR != null && t.resultR !== ""; });
    if (!rs.length) return null;
    return rs.reduce(function (a, t) { return a.add(t.resultR); }, ZERO).div(String(rs.length)).toPlain();
  }

  function checklistComplete(trade, checklist) {
    var ids = (checklist || DEFAULT_CHECKLIST).map(function (c) { return c.id; });
    var done = trade.checklist || {};
    return ids.length > 0 && ids.every(function (id) { return !!done[id]; });
  }

  /** Core: result with a given rule-break vs without that break. */
  function ruleBreakCost(trades, breakId) {
    var withB = [], withoutB = [];
    trades.forEach(function (t) {
      var breaks = t.ruleBreaks || [];
      if (breaks.indexOf(breakId) >= 0) withB.push(t); else withoutB.push(t);
    });
    var total = sumPlain(trades, "resultUsdt");
    var withSum = sumPlain(withB, "resultUsdt");
    var withoutSum = sumPlain(withoutB, "resultUsdt");
    return {
      breakId: breakId,
      withCount: withB.length,
      withoutCount: withoutB.length,
      withSum: withSum.toPlain(),
      withoutSum: withoutSum.toPlain(),
      withAvgR: avgR(withB),
      withoutAvgR: avgR(withoutB),
      actualTotal: total.toPlain(),
      /* counterfactual: drop all trades that had this break */
      counterfactualTotal: withoutSum.toPlain()
    };
  }

  function allRuleBreakCosts(trades) {
    return RULE_BREAKS.map(function (rb) { return ruleBreakCost(trades, rb.id); })
      .filter(function (x) { return x.withCount > 0; });
  }

  function groupStats(trades, keyFn) {
    var map = {};
    trades.forEach(function (t) {
      var k = keyFn(t) || "–";
      if (!map[k]) map[k] = [];
      map[k].push(t);
    });
    return Object.keys(map).sort().map(function (k) {
      var g = map[k];
      var wins = g.filter(function (t) { return t.resultUsdt != null && Dd(t.resultUsdt).gt(ZERO); }).length;
      return {
        key: k,
        count: g.length,
        winRate: g.length ? Dd(String(wins)).div(String(g.length)).mul(HUNDRED).toPlain() : null,
        total: sumPlain(g, "resultUsdt").toPlain(),
        avgR: avgR(g)
      };
    });
  }

  function overallStats(trades) {
    var closed = trades.filter(function (t) { return t.resultUsdt != null && t.resultUsdt !== ""; });
    var wins = closed.filter(function (t) { return Dd(t.resultUsdt).gt(ZERO); });
    var losses = closed.filter(function (t) { return Dd(t.resultUsdt).lt(ZERO); });
    var grossWin = sumPlain(wins, "resultUsdt");
    var grossLoss = sumPlain(losses, "resultUsdt").neg();
    var total = sumPlain(closed, "resultUsdt");
    var n = closed.length;
    var ordered = closed.slice().sort(function (a, b) {
      return String(a.closedAt || a.openedAt || "").localeCompare(String(b.closedAt || b.openedAt || ""));
    });
    var peak = ZERO, bal = ZERO, maxDd = ZERO;
    var curve = [];
    ordered.forEach(function (t, i) {
      bal = bal.add(t.resultUsdt);
      if (bal.gt(peak)) peak = bal;
      if (peak.gt(ZERO)) {
        var ddp = peak.sub(bal).div(peak).mul(HUNDRED);
        if (ddp.gt(maxDd)) maxDd = ddp;
      }
      curve.push({ i: i, t: t.closedAt || t.openedAt || null, bal: bal.toPlain() });
    });
    return {
      trades: n,
      wins: wins.length,
      winRate: n ? Dd(String(wins.length)).div(String(n)).mul(HUNDRED).toPlain() : null,
      avgR: avgR(closed),
      expectancy: n ? total.div(String(n)).toPlain() : null,
      profitFactor: grossLoss.gt(ZERO) ? grossWin.div(grossLoss).toPlain() : null,
      total: total.toPlain(),
      maxDrawdown: maxDd.toPlain(),
      equityCurve: curve
    };
  }

  function checklistFidelity(trades, checklist) {
    var full = [], partial = [];
    trades.forEach(function (t) {
      if (t.resultUsdt == null || t.resultUsdt === "") return;
      if (checklistComplete(t, checklist)) full.push(t); else partial.push(t);
    });
    return {
      full: { count: full.length, total: sumPlain(full, "resultUsdt").toPlain(), avgR: avgR(full) },
      partial: { count: partial.length, total: sumPlain(partial, "resultUsdt").toPlain(), avgR: avgR(partial) }
    };
  }

  function toCSV(trades) {
    var cols = ["id", "openedAt", "exchange", "market", "side", "entry", "stop", "tp", "exit", "qty", "lev",
      "feeIn", "feeOut", "equity", "setup", "feeling", "ruleBreaks", "resultUsdt", "resultR", "riskUsdt", "note", "screenshot"];
    var lines = [cols.join(",")];
    trades.forEach(function (t) {
      lines.push(cols.map(function (c) {
        var v = t[c];
        if (c === "ruleBreaks") v = (t.ruleBreaks || []).join("|");
        if (v === null || v === undefined) v = "";
        v = String(v).replace(/"/g, '""');
        if (/[",\n]/.test(v)) v = '"' + v + '"';
        return v;
      }).join(","));
    });
    return lines.join("\n");
  }

  function daysSinceBackup(data, nowMs) {
    if (!data || !data.lastBackupAt) return Infinity;
    var now = nowMs != null ? nowMs : Date.now();
    return (now - Number(data.lastBackupAt)) / 86400000;
  }

  function markBackup(data, nowMs) {
    data.lastBackupAt = nowMs != null ? nowMs : Date.now();
    return data;
  }

  return {
    STORAGE_KEY: STORAGE_KEY,
    VERSION: VERSION,
    MARKET_SUGGESTIONS: MARKET_SUGGESTIONS,
    DEFAULT_CHECKLIST: DEFAULT_CHECKLIST,
    FEELINGS: FEELINGS,
    RULE_BREAKS: RULE_BREAKS,
    SETUPS: SETUPS,
    emptyStore: emptyStore,
    load: loadRaw,
    save: saveRaw,
    computeMetrics: computeMetrics,
    ruleBreakCost: ruleBreakCost,
    allRuleBreakCosts: allRuleBreakCosts,
    groupStats: groupStats,
    overallStats: overallStats,
    checklistComplete: checklistComplete,
    checklistFidelity: checklistFidelity,
    toCSV: toCSV,
    daysSinceBackup: daysSinceBackup,
    markBackup: markBackup,
    needsBackupReminder: needsBackupReminder,
    setupName: setupName,
    addCustomSetup: addCustomSetup,
    removeCustomSetup: removeCustomSetup,
    findCustomSetup: findCustomSetup,
    builtinSetup: builtinSetup
  };
})();
if (typeof module !== "undefined") module.exports = Journal;
