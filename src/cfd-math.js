/* Lotwise v3.1.0 – CFD / forex position maths with exact decimals (engine.js Dec).
   Pure functions, no network, no DOM. */
var LotwiseCfd = (function () {
  "use strict";
  var Dm = typeof D !== "undefined" ? D : require("./engine.js").D;
  var CE = typeof CalcError !== "undefined" ? CalcError : require("./engine.js").CalcError;
  var B = typeof LotwiseBrokers !== "undefined" ? LotwiseBrokers : require("./brokers-data.js");

  function present(x) { return x !== null && x !== undefined && String(x).trim() !== ""; }
  function err(code) { return new CE(code, code); }

  /* ------------------------------------------------------------ currencies ---- */
  /* rates: { "EURUSD": "1.085", "USDJPY": "150.2", … } – mid prices, base+quote. */
  function rate(from, to, rates) {
    if (from === to) return Dm("1");
    rates = rates || {};
    if (present(rates[from + to])) return Dm(rates[from + to]);
    if (present(rates[to + from])) return Dm("1").div(rates[to + from]);
    if (from !== "USD" && to !== "USD") {
      var a = null, b = null;
      try { a = rate(from, "USD", rates); b = rate("USD", to, rates); } catch (e) { a = null; }
      if (a && b) return a.mul(b);
    }
    throw err("NO_RATE");
  }
  function convert(amount, from, to, rates) { return Dm(amount).mul(rate(from, to, rates)); }

  /* ------------------------------------------------------------ resolution ---- */
  function pick(v) { return v && present(v.v) ? v : null; }
  function info(val, fallback, basis) {
    if (val && present(val.v)) return { v: String(val.v), s: val.s || null, nv: val.nv || null, basis: val.nv ? "broker_nv" : "broker", note: val.note || null };
    return { v: fallback === null || fallback === undefined ? null : String(fallback), s: null, nv: (val && val.nv) || "not stated", basis: fallback === null || fallback === undefined ? "missing" : (basis || "common"), note: null };
  }
  function commonFor(sym, key) {
    var c = B.COMMON[sym.group];
    if (!c) return null;
    var v = c[key];
    if (v && typeof v === "object") v = v[sym.sub] || null;
    return v;
  }
  function esmaCap(sym) {
    var c = B.ESMA.caps;
    if (sym.group === "fx") return sym.major ? c.fxMajor : c.fxMinor;
    if (sym.group === "metals") return sym.sub === "gold" ? c.gold : c.commodity;
    if (sym.group === "energy") return c.commodity;
    if (sym.group === "indices") return c.indexMajor;
    return c.stocks;
  }
  function pow10(n) { var s = "1"; for (var i = 0; i < n; i++) s += "0"; return s; }
  /* "pip" for FX (0.0001 / 0.01 for JPY), one whole price unit ("point") otherwise. */
  function unitOf(sym) { return sym.group === "fx" ? Dm(sym.pip) : Dm("1"); }

  /* Returns everything the calculator and the paper engine need for one broker/account/symbol.
     opts: { accCcy, overrides: { contract, minLot, step, spread, comm } } (strings; spread in pips/points). */
  function resolve(brokerId, accountId, symId, opts) {
    opts = opts || {};
    var br = B.broker(brokerId), sym = B.symbol(symId);
    if (!br) throw err("UNKNOWN_BROKER");
    if (!sym) throw err("UNKNOWN_SYMBOL");
    var acc = B.account(br, accountId);
    var g = br.grp[sym.group] || {};
    var so = br.sym[sym.id] || {};
    var ov = opts.overrides || {};
    var warnings = [];

    var contract = info(pick(so.contract) || g.contract, commonFor(sym, "contract"));
    var minLot = info(pick(so.minLot) || g.minLot, commonFor(sym, "minLot"));
    var step = info(pick(so.step) || g.step, commonFor(sym, "step"));
    /* Share CFDs quoted in blocks (e.g. 100 shares per lot) trade in 0.01 lots on MetaTrader; the 1-share default would not fit. */
    if (sym.group === "stocks" && Dm(contract.v).gt(Dm("1"))) {
      if (minLot.basis !== "broker") minLot.v = "0.01";
      if (step.basis !== "broker") step.v = "0.01";
    }
    if (present(ov.contract)) contract = { v: String(ov.contract), basis: "user", s: null, nv: null };
    if (present(ov.minLot)) minLot = { v: String(ov.minLot), basis: "user", s: null, nv: null };
    if (present(ov.step)) step = { v: String(ov.step), basis: "user", s: null, nv: null };
    [["contract", contract], ["minLot", minLot], ["step", step]].forEach(function (p) { if (p[1].basis !== "broker" && p[1].basis !== "user") warnings.push(p[0].toUpperCase() + "_NOT_VERIFIED"); });

    var sp = so.spread ? (so.spread[acc.id] || so.spread["*"]) : null;
    var spread = sp ? { v: String(sp.v), kind: sp.kind, s: sp.s, nv: null, basis: "broker" } : { v: "0", kind: null, s: null, nv: "no published spread for this symbol", basis: "missing" };
    if (present(ov.spread)) spread = { v: String(ov.spread), kind: "user", s: null, nv: null, basis: "user" };
    if (spread.basis === "missing") warnings.push("SPREAD_NOT_VERIFIED");
    else if (spread.kind === "from") warnings.push("SPREAD_IS_MINIMUM");

    var cm = (so.comm && so.comm[acc.id]) || (acc.comm && acc.comm[sym.group]) || null;
    var comm;
    if (cm && present(cm.v)) {
      var v = cm.byCcy && opts.accCcy && cm.byCcy[opts.accCcy] ? cm.byCcy[opts.accCcy] : cm.v;
      var ccy = cm.byCcy && opts.accCcy && cm.byCcy[opts.accCcy] ? opts.accCcy : (cm.ccy || "USD");
      comm = { v: String(v), ccy: ccy, per: cm.per || "lot_side", s: cm.s, nv: null, basis: "broker", note: cm.note || null, only: cm.only || null };
      if (cm.only && cm.only !== sym.id) comm = { v: "0", ccy: "USD", per: "lot_side", s: null, nv: "commission stated only for " + cm.only, basis: "missing" };
    } else comm = { v: "0", ccy: "USD", per: "lot_side", s: null, nv: (cm && cm.nv) || "not stated", basis: "missing" };
    if (present(ov.comm)) comm = { v: String(ov.comm), ccy: opts.accCcy || "USD", per: "lot_side", s: null, nv: null, basis: "user" };
    if (comm.basis === "missing") warnings.push("COMMISSION_NOT_VERIFIED");

    var hours = so.hours || g.hours || null;
    var hoursBasis = hours ? "broker" : "common";
    if (!hours) { hours = B.COMMON_HOURS[sym.group]; warnings.push("HOURS_NOT_VERIFIED"); }

    var unit = unitOf(sym);
    return {
      broker: br, account: acc, sym: sym, alias: so.alias || sym.id,
      contract: contract, minLot: minLot, step: step,
      unit: unit.toPlain(), unitName: sym.group === "fx" ? "pip" : "point",
      tick: Dm("1").div(pow10(sym.digits)).toPlain(),
      spread: spread, spreadPrice: Dm(spread.v).mul(unit).toPlain(),
      comm: comm, hours: hours, hoursBasis: hoursBasis,
      esma: esmaCap(sym), brokerLev: br.leverage, stopOut: br.stopOut, swap: br.swap,
      warnings: warnings
    };
  }

  /* Commission in account currency for `lots`, one side, at price `price`. */
  function commissionSide(spec, lots, price, accCcy, rates) {
    var c = spec.comm;
    if (!present(c.v) || Dm(c.v).isZero()) return Dm("0");
    if (c.per === "usd100k_side") {
      var notionalUsd = Dm(lots).mul(spec.contract.v).mul(price).mul(rate(spec.sym.quote, "USD", rates));
      return convert(notionalUsd.div("100000").mul(c.v), "USD", accCcy, rates);
    }
    return convert(Dm(c.v).mul(lots), c.ccy, accCcy, rates);
  }

  /* Money (account currency) per 1.0 price move for one lot. */
  function pointValue(spec, accCcy, rates) {
    if (!present(spec.contract.v)) throw err("NO_CONTRACT_SIZE");
    return Dm(spec.contract.v).mul(rate(spec.sym.quote, accCcy, rates));
  }
  function pipValue(spec, lots, accCcy, rates) { return pointValue(spec, accCcy, rates).mul(spec.unit).mul(lots); }

  function leverageFor(spec, mode, custom) {
    if (mode === "custom") { if (!present(custom) || Dm(custom).le("0")) throw err("LEVERAGE_POSITIVE"); return Dm(custom); }
    if (mode === "broker") { if (!spec.brokerLev || !present(spec.brokerLev.v)) throw err("LEVERAGE_NOT_VERIFIED"); return Dm(spec.brokerLev.v); }
    return Dm(spec.esma);
  }

  /* Position size in lots.
     p: { broker, account, symbol, accCcy, balance, riskPct | riskAmount, side, entry, stop, tp?, levMode, lev?, includeCosts, rates, overrides } */
  function size(p) {
    var spec = resolve(p.broker, p.account, p.symbol, { accCcy: p.accCcy, overrides: p.overrides });
    var rates = p.rates || {};
    var acc = p.accCcy || "USD";
    var E = Dm(p.entry), S = Dm(p.stop);
    if (E.le("0")) throw err("ENTRY_POSITIVE");
    if (S.le("0")) throw err("STOP_POSITIVE");
    var side = p.side === "SHORT" ? "SHORT" : "LONG";
    if (side === "LONG" && !S.lt(E)) throw err("INVALID_STOP_DIRECTION");
    if (side === "SHORT" && !S.gt(E)) throw err("INVALID_STOP_DIRECTION");
    var T = present(p.tp) ? Dm(p.tp) : null;
    if (T && side === "LONG" && !T.gt(E)) throw err("INVALID_TAKE_PROFIT_DIRECTION");
    if (T && side === "SHORT" && !T.lt(E)) throw err("INVALID_TAKE_PROFIT_DIRECTION");
    var bal = Dm(p.balance);
    if (bal.le("0")) throw err("BALANCE_POSITIVE");
    var risk = present(p.riskAmount) ? Dm(p.riskAmount) : bal.mul(p.riskPct).div("100");
    if (risk.le("0")) throw err("RISK_POSITIVE");
    if (!present(spec.contract.v)) throw err("NO_CONTRACT_SIZE");

    var qc = rate(spec.sym.quote, acc, rates);
    var contract = Dm(spec.contract.v);
    var dist = E.sub(S).abs();
    var lossPerLot = dist.mul(contract).mul(qc);
    var spreadPerLot = Dm(spec.spreadPrice).mul(contract).mul(qc);
    var exitPrice = S;
    var commPerLot = commissionSide(spec, "1", E, acc, rates).add(commissionSide(spec, "1", exitPrice, acc, rates));
    var costPerLot = spreadPerLot.add(commPerLot);
    var include = p.includeCosts !== false;
    var perLot = include ? lossPerLot.add(costPerLot) : lossPerLot;
    var rawLots = risk.div(perLot);
    var step = Dm(spec.step.v || "0.01"), minLot = Dm(spec.minLot.v || step.toPlain());
    var lots = rawLots.floorToStep(step);
    var warnings = spec.warnings.slice();
    var belowMin = false;
    if (lots.lt(minLot)) { belowMin = true; lots = Dm("0"); warnings.push("BELOW_MIN_LOT"); }

    var units = lots.mul(contract);
    var stopLoss = lots.mul(lossPerLot);
    var spreadCost = lots.mul(spreadPerLot);
    var commCost = lots.mul(commPerLot);
    var cost = spreadCost.add(commCost);
    var totalRisk = stopLoss.add(cost);
    var actualRisk = include ? totalRisk : stopLoss;
    var R = stopLoss;
    var lev = leverageFor(spec, p.levMode || "esma", p.lev);
    var notional = units.mul(E).mul(qc);
    var margin = notional.div(lev);
    var minRisk = minLot.mul(perLot);
    var out = {
      spec: spec, side: side, accCcy: acc, quoteToAcc: qc.toPlain(),
      riskTarget: risk, rawLots: rawLots, lots: lots, step: step.toPlain(), minLot: minLot.toPlain(), belowMin: belowMin,
      units: units, distance: dist, distanceUnits: dist.div(spec.unit), unitName: spec.unitName,
      pipValuePerLot: pointValue(spec, acc, rates).mul(spec.unit), pipValue: pipValue(spec, lots, acc, rates),
      lossPerLot: lossPerLot, costPerLot: costPerLot, stopLoss: stopLoss,
      spreadCost: spreadCost, commission: commCost, cost: cost, totalRisk: totalRisk,
      actualRisk: actualRisk, roundingDiff: actualRisk.sub(risk), actualRiskPct: actualRisk.div(bal).mul("100"),
      spreadR: R.isZero() ? null : spreadCost.div(R), commissionR: R.isZero() ? null : commCost.div(R), costR: R.isZero() ? null : cost.div(R),
      leverage: lev.toPlain(), notional: notional, margin: margin, marginPct: margin.div(bal).mul("100"),
      minLotRisk: minRisk, warnings: warnings
    };
    if (T) {
      out.reward = T.sub(E).abs().mul(units).mul(qc);
      out.rr = dist.isZero() ? null : T.sub(E).abs().div(dist);
      out.rewardNet = out.reward.sub(cost);
    }
    return out;
  }

  /* ------------------------------------------------------------ trading hours ---- */
  function nthSunday(y, month, n) {
    var d = new Date(Date.UTC(y, month, 1));
    var first = (7 - d.getUTCDay()) % 7 + 1;
    return first + (n - 1) * 7;
  }
  /* New York UTC offset in hours at a UTC instant (US rules since 2007). */
  function nyOffset(ms) {
    var y = new Date(ms).getUTCFullYear();
    var start = Date.UTC(y, 2, nthSunday(y, 2, 2), 7);
    var end = Date.UTC(y, 10, nthSunday(y, 10, 1), 6);
    return ms >= start && ms < end ? -4 : -5;
  }
  /* Offset of a schedule's clock: "ny" = New York time, "server" = New York + 7 h (GMT+2 winter / GMT+3 summer), "utc". */
  function tzOffset(tz, ms) {
    if (tz === "utc") return 0;
    var ny = nyOffset(ms);
    return tz === "server" ? ny + 7 : ny;
  }
  function hm(s) { var p = String(s).split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
  function isOpen(hours, ms) {
    if (!hours) return true;
    var local = new Date(ms + tzOffset(hours.tz, ms) * 3600000);
    var day = local.getUTCDay(), m = local.getUTCHours() * 60 + local.getUTCMinutes();
    var list = hours.days[day] || [];
    for (var i = 0; i < list.length; i++) if (m >= hm(list[i][0]) && m < hm(list[i][1])) return true;
    return false;
  }
  /* Next instant (ms, minute precision) when the open/closed state changes; null if none within 8 days. */
  function nextChange(hours, ms) {
    if (!hours) return null;
    var now = isOpen(hours, ms);
    var t = Math.floor(ms / 60000) * 60000 + 60000;
    for (var i = 0; i < 8 * 1440; i++, t += 60000) if (isOpen(hours, t) !== now) return t;
    return null;
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  /* Sessions of the week containing `ms`, expressed in UTC: [{ day, from, toDay, to }] (day 0 = Sunday). */
  function weekUtc(hours, ms) {
    var out = [];
    if (!hours) return out;
    var off = tzOffset(hours.tz, ms) * 60;
    for (var d = 0; d < 7; d++) {
      var list = hours.days[d] || [];
      for (var i = 0; i < list.length; i++) {
        var a = d * 1440 + hm(list[i][0]) - off, b = d * 1440 + hm(list[i][1]) - off;
        a = (a % 10080 + 10080) % 10080; b = (b % 10080 + 10080) % 10080;
        out.push({ day: Math.floor(a / 1440), from: pad(Math.floor(a % 1440 / 60)) + ":" + pad(a % 60), toDay: Math.floor(b / 1440), to: pad(Math.floor(b % 1440 / 60)) + ":" + pad(b % 60) });
      }
    }
    return out;
  }

  /* ------------------------------------------------------------ paper-engine helper ---- */
  /* Order extension for paper.js: lots → units, bid/ask half spread, slippage and commission per unit. */
  function paperSpec(spec, accCcy, rates, slipUnits) {
    var qc = rate(spec.sym.quote, accCcy, rates);
    var contract = Dm(spec.contract.v);
    var c = spec.comm, cfd = {
      broker: spec.broker.id, account: spec.account.id, symbol: spec.sym.id,
      contract: contract.toPlain(), half: Dm(spec.spreadPrice).div("2").toPlain(),
      slip: Dm(present(slipUnits) ? slipUnits : "0").mul(spec.unit).toPlain(),
      qc: qc.toPlain(), lev: spec.esma,
      levMax: spec.brokerLev && present(spec.brokerLev.v) && Dm(spec.brokerLev.v).gt(spec.esma) ? spec.brokerLev.v : spec.esma, stopOut: spec.stopOut && present(spec.stopOut.v) ? Dm(spec.stopOut.v).div("100").toPlain() : "0.5",
      commUnit: "0", commRate: "0"
    };
    if (present(c.v) && !Dm(c.v).isZero()) {
      if (c.per === "usd100k_side") cfd.commRate = Dm(c.v).div("100000").mul(rate("USD", accCcy, rates)).mul(rate(spec.sym.quote, "USD", rates)).div(qc).toPlain();
      else cfd.commUnit = convert(c.v, c.ccy, accCcy, rates).div(contract).toPlain();
    }
    return cfd;
  }

  return { rate: rate, convert: convert, resolve: resolve, esmaCap: esmaCap, pointValue: pointValue, pipValue: pipValue,
    commissionSide: commissionSide, leverageFor: leverageFor, size: size,
    nyOffset: nyOffset, tzOffset: tzOffset, isOpen: isOpen, nextChange: nextChange, weekUtc: weekUtc, paperSpec: paperSpec };
})();
if (typeof module !== "undefined") module.exports = LotwiseCfd;
