/* Lotwise Paper Trading engine – pure logic: no page, no network, no real orders.
   Same inputs → same results (deterministic). All money and prices are exact decimals (engine.js).

   Fill rules (written down so nobody has to guess):
   - Market order: fills at the given price, worse by the slippage, taker fee.
   - Limit entry: fills at the candle OPEN if the open is already better than the limit, otherwise at the limit
     when the candle touches it. Maker fee, no slippage.
   - Stop-loss: stop-market. If the candle OPENS beyond the stop (price gap), it fills at the open, not at the stop.
     Otherwise at the stop. Both are worse by the slippage. Taker fee.
   - Take-profit: limit order. Fills at the open if the open is already beyond it, otherwise exactly at the TP.
     Maker fee, no slippage.
   - Stop-loss AND take-profit inside the same candle: the order of prices inside a candle is unknown, so we take
     the stop-loss (the worse case) and mark the trade as "uncertain".
   - A limit entry that fills inside a candle: if the same candle also reaches the stop-loss, the stop is taken
     (marked "uncertain"); the take-profit is only checked from the next candle on.
   - Isolated margin. Estimated liquidation price = entry × (1 − 1/leverage + maintenance margin) for Long,
     entry × (1 + 1/leverage − maintenance margin) for Short. At liquidation the whole margin is lost.
     Orders whose stop-loss lies behind the liquidation price are refused.
   - Funding at each funding time: position value at that price × rate. Long pays a positive rate, Short receives it.
*/
var Paper = (function () {
  "use strict";
  var ENG = (typeof module !== "undefined" && typeof require === "function") ? require("./engine.js")
    : { D: D, CalcError: CalcError, positionSize: positionSize, tradePnl: tradePnl };
  var Dd = ENG.D, CalcError_ = ENG.CalcError;
  var ZERO = Dd("0"), ONE = Dd("1"), HUNDRED = Dd("100"), TENK = Dd("10000");

  /* ------------------------------------------------------------------ market data ---- */
  var TF_MS = { "1m": 60000, "5m": 300000, "15m": 900000, "1h": 3600000, "4h": 14400000, "1d": 86400000 };
  /* Markets: category + which exchanges offer them. Crypto on Binance+OKX; precious metals OKX-only. */
  var MARKETS = [
    { id: "BTC", category: "crypto", exchanges: ["binance", "okx"] },
    { id: "ETH", category: "crypto", exchanges: ["binance", "okx"] },
    { id: "SOL", category: "crypto", exchanges: ["binance", "okx"] },
    { id: "XRP", category: "crypto", exchanges: ["binance", "okx"] },
    { id: "BNB", category: "crypto", exchanges: ["binance", "okx"] },
    { id: "DOGE", category: "crypto", exchanges: ["binance", "okx"] },
    { id: "ADA", category: "crypto", exchanges: ["binance", "okx"] },
    { id: "LINK", category: "crypto", exchanges: ["binance", "okx"] },
    { id: "XAU", category: "metals", exchanges: ["okx"] },
    { id: "XAG", category: "metals", exchanges: ["okx"] }
  ];
  /* Crypto base list – same as before so calculator pairs / old localStorage stay valid. */
  var SYMBOLS = MARKETS.filter(function (m) { return m.category === "crypto"; }).map(function (m) { return m.id; });

  function marketsForExchange(exchange) {
    return MARKETS.filter(function (m) { return m.exchanges.indexOf(exchange) >= 0; });
  }
  function symbolsForExchange(exchange) {
    return marketsForExchange(exchange).map(function (m) { return m.id; });
  }
  function marketById(id) {
    for (var i = 0; i < MARKETS.length; i++) if (MARKETS[i].id === id) return MARKETS[i];
    return null;
  }

  function num(x) { return String(x); }

  var EXCHANGES = {
    binance: {
      name: "Binance",
      market: "USDT-M perpetual",
      maxPerRequest: 1500,
      symbol: function (base) { return base + "USDT"; },
      klinesUrl: function (base, tf, opt) {
        var u = "https://fapi.binance.com/fapi/v1/klines?symbol=" + base + "USDT&interval=" + tf + "&limit=" + (opt.limit || 1500);
        if (opt.start != null) u += "&startTime=" + opt.start;
        if (opt.end != null) u += "&endTime=" + opt.end;
        return u;
      },
      parseKlines: function (json) {
        if (!Array.isArray(json)) throw new Error("BAD_DATA");
        return json.map(function (k) { return { t: Number(k[0]), o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[5]) }; });
      },
      wsUrl: function (base, tf) { return "wss://fstream.binance.com/ws/" + (base + "usdt").toLowerCase() + "@kline_" + tf; },
      wsSubscribe: null,
      parseWs: function (msg) {
        if (!msg || msg.e !== "kline" || !msg.k) return null;
        var k = msg.k;
        return { t: Number(k.t), o: num(k.o), h: num(k.h), l: num(k.l), c: num(k.c), v: num(k.v), closed: !!k.x };
      },
      specUrl: function () { return "https://fapi.binance.com/fapi/v1/exchangeInfo"; },
      parseSpec: function (json, base) {
        var s = (json.symbols || []).filter(function (x) { return x.symbol === base + "USDT"; })[0];
        if (!s) throw new Error("NO_SYMBOL");
        var f = {}; (s.filters || []).forEach(function (x) { f[x.filterType] = x; });
        return {
          tick: f.PRICE_FILTER ? f.PRICE_FILTER.tickSize : null,
          step: f.MARKET_LOT_SIZE ? f.MARKET_LOT_SIZE.stepSize : (f.LOT_SIZE ? f.LOT_SIZE.stepSize : null),
          minQty: f.MARKET_LOT_SIZE ? f.MARKET_LOT_SIZE.minQty : (f.LOT_SIZE ? f.LOT_SIZE.minQty : null),
          minNotional: f.MIN_NOTIONAL ? (f.MIN_NOTIONAL.notional || f.MIN_NOTIONAL.minNotional) : null
        };
      },
      fundingNowUrl: function (base) { return "https://fapi.binance.com/fapi/v1/premiumIndex?symbol=" + base + "USDT"; },
      parseFundingNow: function (json) { return { rate: num(json.lastFundingRate), next: Number(json.nextFundingTime), mark: num(json.markPrice) }; },
      fundingHistUrl: function (base, start, end) {
        return "https://fapi.binance.com/fapi/v1/fundingRate?symbol=" + base + "USDT&startTime=" + start + "&endTime=" + end + "&limit=1000";
      },
      parseFundingHist: function (json) {
        return (json || []).map(function (x) { return { t: Number(x.fundingTime), rate: num(x.fundingRate) }; })
          .sort(function (a, b) { return a.t - b.t; });
      }
    },
    okx: {
      name: "OKX",
      market: "USDT perpetual swap",
      maxPerRequest: 100,
      bar: { "1m": "1m", "5m": "5m", "15m": "15m", "1h": "1H", "4h": "4H", "1d": "1Dutc" },
      symbol: function (base) { return base + "-USDT-SWAP"; },
      klinesUrl: function (base, tf, opt) {
        // recent candles: /market/candles ; older: /market/history-candles with after = "earlier than"
        var path = opt.history ? "history-candles" : "candles";
        var u = "https://www.okx.com/api/v5/market/" + path + "?instId=" + base + "-USDT-SWAP&bar=" + this.bar[tf] + "&limit=" + (opt.limit || (opt.history ? 100 : 300));
        if (opt.before != null) u += "&after=" + opt.before;   // OKX "after" = records older than this time
        return u;
      },
      parseKlines: function (json) {
        if (!json || json.code !== "0" || !Array.isArray(json.data)) throw new Error("BAD_DATA");
        return json.data.map(function (k) { return { t: Number(k[0]), o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[6]), closed: k[8] === "1" }; })
          .sort(function (a, b) { return a.t - b.t; });
      },
      wsUrl: function () { return "wss://ws.okx.com:8443/ws/v5/business"; },
      wsSubscribe: function (base, tf) {
        return JSON.stringify({ op: "subscribe", args: [{ channel: "candle" + this.bar[tf], instId: base + "-USDT-SWAP" }] });
      },
      parseWs: function (msg) {
        if (!msg || !msg.arg || !Array.isArray(msg.data) || !msg.data[0]) return null;
        var k = msg.data[0];
        return { t: Number(k[0]), o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[6]), closed: k[8] === "1" };
      },
      specUrl: function (base) { return "https://www.okx.com/api/v5/public/instruments?instType=SWAP&instId=" + base + "-USDT-SWAP"; },
      parseSpec: function (json) {
        var s = json && json.data && json.data[0];
        if (!s) throw new Error("NO_SYMBOL");
        // we trade in coins: 1 contract = ctVal coins
        var ct = Dd(s.ctVal);
        return { tick: s.tickSz, step: ct.mul(s.lotSz).toPlain(), minQty: ct.mul(s.minSz).toPlain(), minNotional: null };
      },
      fundingNowUrl: function (base) { return "https://www.okx.com/api/v5/public/funding-rate?instId=" + base + "-USDT-SWAP"; },
      parseFundingNow: function (json) {
        var d = json && json.data && json.data[0];
        return { rate: num(d.fundingRate), next: Number(d.fundingTime), mark: null };
      },
      fundingHistUrl: function (base, start, end) {
        return "https://www.okx.com/api/v5/public/funding-rate-history?instId=" + base + "-USDT-SWAP&after=" + (end + 1) + "&limit=100";
      },
      parseFundingHist: function (json) {
        return ((json && json.data) || []).map(function (x) { return { t: Number(x.fundingTime), rate: num(x.realizedRate || x.fundingRate) }; })
          .sort(function (a, b) { return a.t - b.t; });
      }
    }
  };

  /* --------------------------------------------------------------------- account ---- */
  var DEFAULT_SETTINGS = { takerFee: "0.05", makerFee: "0.02", slipBps: "5", mmr: "0.5" };   // percent / bps

  function newAccount(start, settings) {
    var st = { version: 1, start: num(start || "10000"), cash: num(start || "10000"), seq: 0,
      settings: Object.assign({}, DEFAULT_SETTINGS, settings || {}),
      position: null, orders: [], trades: [], equity: [] };
    return st;
  }
  function pct(x) { return Dd(x).div(HUNDRED); }
  function err(code) { throw new CalcError_("PAPER", code); }
  function isLong(side) { return side === "LONG"; }

  function liqPrice(side, entry, lev, mmrPct) {
    var e = Dd(entry), inv = ONE.div(lev), m = pct(mmrPct);
    return isLong(side) ? e.mul(ONE.sub(inv).add(m)) : e.mul(ONE.add(inv).sub(m));
  }
  function slipped(side, price, bps, opening) {
    // opening Long / closing Short buys → pay more; opening Short / closing Long sells → get less
    var s = Dd(bps).div(TENK), buy = opening ? isLong(side) : !isLong(side);
    return buy ? Dd(price).mul(ONE.add(s)) : Dd(price).mul(ONE.sub(s));
  }

  /* Checks an order before it is placed. Returns { margin, liq } or throws a CalcError with a code. */
  function checkOrder(st, o, refPrice) {
    if (st.position) err("POSITION_OPEN");
    if (st.orders.length) err("ORDER_PENDING");
    var q = Dd(o.qty), lev = Dd(o.lev || "1"), p = Dd(refPrice);
    if (q.le(ZERO)) err("QTY");
    if (lev.lt(ONE) || lev.gt(Dd("125"))) err("LEVERAGE");
    if (o.spec && o.spec.minQty && q.lt(o.spec.minQty)) err("MIN_QTY");
    if (o.spec && o.spec.minNotional && q.mul(p).lt(o.spec.minNotional)) err("MIN_NOTIONAL");
    if (o.spec && o.spec.step && !q.floorToStep(o.spec.step).sub(q).isZero()) err("STEP");
    if (o.sl) { if (isLong(o.side) ? !Dd(o.sl).lt(p) : !Dd(o.sl).gt(p)) err(isLong(o.side) ? "SL_LONG" : "SL_SHORT"); }
    if (o.tp) { if (isLong(o.side) ? !Dd(o.tp).gt(p) : !Dd(o.tp).lt(p)) err(isLong(o.side) ? "TP_LONG" : "TP_SHORT"); }
    var liq = liqPrice(o.side, p, lev, st.settings.mmr);
    if (o.sl && (isLong(o.side) ? Dd(o.sl).le(liq) : Dd(o.sl).ge(liq))) err("SL_BEYOND_LIQ");
    var margin = q.mul(p).div(lev);
    var fee = q.mul(p).mul(pct(o.type === "limit" ? st.settings.makerFee : st.settings.takerFee));
    if (margin.add(fee).gt(st.cash)) err("CASH");
    return { margin: margin, liq: liq };
  }

  function openPosition(st, o, fillPrice, time, maker) {
    var q = Dd(o.qty), lev = Dd(o.lev || "1"), fp = Dd(fillPrice);
    var margin = q.mul(fp).div(lev);
    var fee = q.mul(fp).mul(pct(maker ? st.settings.makerFee : st.settings.takerFee));
    st.cash = Dd(st.cash).sub(margin).sub(fee).toPlain();
    st.seq += 1;
    st.position = { id: st.seq, side: o.side, qty: q.toPlain(), entry: fp.toPlain(), lev: lev.toPlain(), margin: margin.toPlain(),
      sl: o.sl || null, tp: o.tp || null, liq: liqPrice(o.side, fp, lev, st.settings.mmr).toPlain(),
      entryFee: fee.toPlain(), entryRate: (maker ? st.settings.makerFee : st.settings.takerFee), funding: "0",
      openTime: time, symbol: o.symbol || "", exchange: o.exchange || "", mode: o.mode || "",
      plannedRisk: o.sl ? plannedRisk(o.side, q, fp, Dd(o.sl), st.settings).toPlain() : null, uncertain: false };
    return st.position;
  }
  /* What the trader planned to lose at the stop incl. costs – used for the result in R. */
  function plannedRisk(side, q, entry, sl, settings) {
    var exit = slipped(side, sl, settings.slipBps, false);
    var gross = isLong(side) ? exit.sub(entry).mul(q) : entry.sub(exit).mul(q);
    return gross.neg().add(q.mul(exit).mul(pct(settings.takerFee))).add(q.mul(entry).mul(pct(settings.takerFee)));
  }

  /* Market order at the current price. */
  function marketOrder(st, o, price, time) {
    checkOrder(st, o, price);
    var fill = slipped(o.side, price, st.settings.slipBps, true);
    return openPosition(st, o, fill, time, false);
  }
  /* Limit order: waits until a candle reaches the price. Margin + fee stay reserved. */
  function limitOrder(st, o, time) {
    var chk = checkOrder(st, Object.assign({}, o, { type: "limit" }), o.price);
    var fee = Dd(o.qty).mul(o.price).mul(pct(st.settings.makerFee));
    var reserved = chk.margin.add(fee);
    st.cash = Dd(st.cash).sub(reserved).toPlain();
    st.seq += 1;
    var ord = Object.assign({ id: st.seq, type: "limit", created: time, reserved: reserved.toPlain() }, o);
    st.orders.push(ord);
    return ord;
  }
  function cancelOrder(st, id) {
    var i = st.orders.findIndex(function (x) { return x.id === id; });
    if (i < 0) return false;
    st.cash = Dd(st.cash).add(st.orders[i].reserved).toPlain();
    st.orders.splice(i, 1);
    return true;
  }
  function setStops(st, sl, tp, price) {
    var p = st.position; if (!p) err("NO_POSITION");
    var ref = Dd(price);
    if (sl) { if (isLong(p.side) ? !Dd(sl).lt(ref) : !Dd(sl).gt(ref)) err(isLong(p.side) ? "SL_LONG" : "SL_SHORT");
      if (isLong(p.side) ? Dd(sl).le(p.liq) : Dd(sl).ge(p.liq)) err("SL_BEYOND_LIQ"); }
    if (tp) { if (isLong(p.side) ? !Dd(tp).gt(ref) : !Dd(tp).lt(ref)) err(isLong(p.side) ? "TP_LONG" : "TP_SHORT"); }
    p.sl = sl || null; p.tp = tp || null;
  }

  /* Closes the position. kind: "SL" | "TP" | "MANUAL" | "LIQ" | "END". rawPrice = price before slippage. */
  function closePosition(st, rawPrice, time, kind, uncertain) {
    var p = st.position; if (!p) err("NO_POSITION");
    var q = Dd(p.qty), entry = Dd(p.entry), margin = Dd(p.margin), exit, fee, gross, net;
    if (kind === "LIQ") {
      exit = Dd(p.liq); fee = ZERO; gross = margin.neg();     // whole isolated margin lost
    } else {
      var maker = kind === "TP";
      exit = maker ? Dd(rawPrice) : slipped(p.side, rawPrice, st.settings.slipBps, false);
      fee = q.mul(exit).mul(pct(maker ? st.settings.makerFee : st.settings.takerFee));
      gross = isLong(p.side) ? exit.sub(entry).mul(q) : entry.sub(exit).mul(q);
    }
    st.cash = Dd(st.cash).add(margin).add(gross).sub(fee).toPlain();
    var fees = Dd(p.entryFee).add(fee), funding = Dd(p.funding);
    net = gross.sub(fees).sub(funding);
    var tr = { id: p.id, symbol: p.symbol, exchange: p.exchange, mode: p.mode, side: p.side, qty: p.qty, lev: p.lev,
      entry: p.entry, exit: exit.toPlain(), openTime: p.openTime, closeTime: time, reason: kind,
      gross: gross.toPlain(), fees: fees.toPlain(), funding: funding.toPlain(), net: net.toPlain(),
      r: p.plannedRisk && Dd(p.plannedRisk).gt(ZERO) ? net.div(p.plannedRisk).toPlain() : null,
      sl: p.sl, tp: p.tp, uncertain: !!(uncertain || p.uncertain), note: "" };
    st.trades.push(tr);
    st.position = null;
    return tr;
  }

  function applyFunding(st, rate, price) {
    var p = st.position; if (!p) return null;
    var pay = Dd(p.qty).mul(price).mul(rate);            // > 0: Long pays, Short receives
    if (!isLong(p.side)) pay = pay.neg();
    st.cash = Dd(st.cash).sub(pay).toPlain();
    p.funding = Dd(p.funding).add(pay).toPlain();
    return pay.toPlain();
  }

  /* Checks SL / TP / liquidation for an open position against one candle (o,h,l,c as strings). */
  function checkExits(st, c, time, sameCandleAsEntry) {
    var p = st.position; if (!p) return null;
    var L = isLong(p.side), o = Dd(c.o), h = Dd(c.h), l = Dd(c.l);
    var sl = p.sl ? Dd(p.sl) : null, tp = p.tp ? Dd(p.tp) : null, liq = Dd(p.liq);
    var worse = function (a, b) { return L ? a.le(b) : a.ge(b); };   // a is at or beyond b against the trader
    var better = function (a, b) { return L ? a.ge(b) : a.le(b); };
    // 1. gap at the open
    if (!sameCandleAsEntry) {
      // opened beyond the liquidation price: with isolated margin the loss is capped at the margin → liquidation
      if (worse(o, liq)) return closePosition(st, o, time, "LIQ");
      if (sl && worse(o, sl)) return closePosition(st, o, time, "SL");
      if (tp && better(o, tp)) return closePosition(st, o, time, "TP");
    }
    // 2. inside the candle
    var ext = L ? l : h, fav = L ? h : l;
    var hitSL = sl && worse(ext, sl), hitLiq = worse(ext, liq), hitTP = !sameCandleAsEntry && tp && better(fav, tp);
    if (hitSL) return closePosition(st, sl, time, "SL", hitTP || sameCandleAsEntry);
    if (hitLiq) return closePosition(st, liq, time, "LIQ", hitTP || sameCandleAsEntry);
    if (hitTP) return closePosition(st, tp, time, "TP");
    return null;
  }

  /* Processes one finished candle (replay) or one price (live: pass o=h=l=c=price).
     funding: optional [{t, rate}] list; every funding time in (prevTime, candle end] is applied at the close. */
  function onCandle(st, c, time, opts) {
    opts = opts || {};
    var events = [];
    // pending limit order
    if (!st.position && st.orders.length) {
      var od = st.orders[0], L = isLong(od.side), lim = Dd(od.price), o = Dd(c.o), l = Dd(c.l), h = Dd(c.h), fill = null;
      if (L ? o.le(lim) : o.ge(lim)) fill = o;                  // opened already better than the limit
      else if (L ? l.le(lim) : h.ge(lim)) fill = lim;           // touched during the candle
      if (fill) {
        st.cash = Dd(st.cash).add(od.reserved).toPlain();
        st.orders.splice(0, 1);
        var pos = openPosition(st, od, fill, time, true);
        events.push({ type: "FILL", price: fill.toPlain(), id: pos.id });
        var ex = checkExits(st, c, time, true);
        if (ex) { events.push({ type: "CLOSE", trade: ex }); }
      }
    } else if (st.position) {
      var tr = checkExits(st, c, time, false);
      if (tr) events.push({ type: "CLOSE", trade: tr });
    }
    if (opts.fundingRate != null && st.position) {
      var pay = applyFunding(st, opts.fundingRate, c.c);
      events.push({ type: "FUNDING", amount: pay });
    }
    st.equity.push([time, equity(st, c.c).toPlain()]);
    if (st.equity.length > 5000) st.equity.splice(0, st.equity.length - 5000);
    return events;
  }

  function unrealized(st, price) {
    var p = st.position; if (!p) return ZERO;
    var q = Dd(p.qty), e = Dd(p.entry), x = Dd(price);
    return isLong(p.side) ? x.sub(e).mul(q) : e.sub(x).mul(q);
  }
  function equity(st, price) {
    var eq = Dd(st.cash);
    if (st.position) eq = eq.add(st.position.margin).add(unrealized(st, price));
    st.orders.forEach(function (o) { eq = eq.add(o.reserved); });
    return eq;
  }

  /* Position size from risk %, using the tested Lotwise engine (fees + slippage included, rounded down). */
  function sizeByRisk(st, side, entry, sl, riskPct, spec) {
    var r = ENG.positionSize({ side: side, equity: equity(st, entry).toPlain(), riskPercent: riskPct, entry: entry, stop: sl,
      qtyStep: spec && spec.step, minQty: spec && spec.minQty, minNotional: spec && spec.minNotional,
      costs: { entryFee: pct(st.settings.takerFee).toPlain(), exitFee: pct(st.settings.takerFee).toPlain(), slippageBps: st.settings.slipBps } });
    return r.quantity.toPlain();
  }

  /* ------------------------------------------------------------------- statistics ---- */
  function stats(st) {
    var tr = st.trades, n = tr.length, wins = 0, grossWin = ZERO, grossLoss = ZERO, total = ZERO, rs = [], unc = 0;
    tr.forEach(function (t) {
      var x = Dd(t.net); total = total.add(x);
      if (x.gt(ZERO)) { wins++; grossWin = grossWin.add(x); } else grossLoss = grossLoss.add(x.neg());
      if (t.r != null) rs.push(Dd(t.r));
      if (t.uncertain) unc++;
    });
    var peak = Dd(st.start), maxDd = ZERO, bal = Dd(st.start);
    tr.forEach(function (t) { bal = bal.add(t.net); if (bal.gt(peak)) peak = bal; var dd = peak.sub(bal).div(peak).mul(HUNDRED); if (dd.gt(maxDd)) maxDd = dd; });
    var avgR = rs.length ? rs.reduce(function (a, b) { return a.add(b); }, ZERO).div(String(rs.length)) : null;
    return { trades: n, wins: wins, winRate: n ? Dd(String(wins)).div(String(n)).mul(HUNDRED) : null,
      profitFactor: grossLoss.gt(ZERO) ? grossWin.div(grossLoss) : null, total: total,
      expectancy: n ? total.div(String(n)) : null, avgR: avgR, maxDrawdown: maxDd, uncertain: unc };
  }

  /* ------------------------------------------------------------------------ replay ---- */
  /* Holds all loaded candles but only ever hands out the ones up to the current one. */
  function Replay(candles, startIndex) {
    this._all = candles.slice();
    this.i = Math.max(0, Math.min(startIndex, this._all.length - 1));
    this._snapshots = [];
  }
  Replay.prototype.visible = function () { return this._all.slice(0, this.i + 1); };
  Replay.prototype.current = function () { return this._all[this.i]; };
  Replay.prototype.canStep = function () { return this.i + 1 < this._all.length; };
  Replay.prototype.append = function (more) {             // more future candles arrive from the network
    var last = this._all.length ? this._all[this._all.length - 1].t : -Infinity;
    for (var k = 0; k < more.length; k++) if (more[k].t > last) { this._all.push(more[k]); last = more[k].t; }
  };
  Replay.prototype.remaining = function () { return this._all.length - 1 - this.i; };
  /* step: reveals the next candle and runs the account against it. snapshot = JSON of the account before. */
  Replay.prototype.step = function (st, tfMs, fundingList) {
    if (!this.canStep()) return null;
    this._snapshots.push({ i: this.i, st: JSON.stringify(st) });
    if (this._snapshots.length > 1000) this._snapshots.shift();
    this.i += 1;
    var c = this._all[this.i], end = c.t + tfMs, rate = null;
    if (fundingList) fundingList.forEach(function (f) { if (f.t > c.t && f.t <= end) rate = rate === null ? Dd(f.rate) : rate.add(f.rate); });
    return onCandle(st, c, end, { fundingRate: rate === null ? null : rate.toPlain() });
  };
  /* back: restores the account and position from before the last step. Returns the restored account or null. */
  Replay.prototype.back = function () {
    var s = this._snapshots.pop(); if (!s) return null;
    this.i = s.i; return JSON.parse(s.st);
  };

  /* --------------------------------------------------------------- import/export ---- */
  function validAccount(x) {
    return x && x.version === 1 && typeof x.cash === "string" && Array.isArray(x.trades) && Array.isArray(x.orders);
  }

  /* Binance geo-blocks often return no CORS headers → fetch throws TypeError ("Failed to fetch")
     with no HTTP status. Treat network/timeout/451/403/restricted-location the same. */
  var BINANCE_BLOCKED_KEY = "lw_binance_blocked";
  function isBinanceUnavailable(err) {
    if (!err) return false;
    if (err.restricted) return true;
    var st = err.status || 0;
    if (st === 451 || st === 403) return true;
    var name = err.name || "";
    var msg = String(err.message || err.body || "");
    if (typeof TypeError !== "undefined" && err instanceof TypeError) return true;
    if (name === "TypeError" || name === "AbortError") return true;
    if (/Failed to fetch/i.test(msg) || /NetworkError/i.test(msg) || /Load failed/i.test(msg)) return true;
    if (/TIMEOUT/i.test(msg) || /aborted/i.test(msg) || /network/i.test(msg)) return true;
    if (/restricted\s+location/i.test(msg)) return true;
    return false;
  }
  function preferOkxStored(storage) {
    storage = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    try { return !!(storage && storage.getItem(BINANCE_BLOCKED_KEY) === "1"); } catch (e) { return false; }
  }
  function setBinanceBlocked(on, storage) {
    storage = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!storage) return;
    try {
      if (on) storage.setItem(BINANCE_BLOCKED_KEY, "1");
      else storage.removeItem(BINANCE_BLOCKED_KEY);
    } catch (e) {}
  }

  return { TF_MS: TF_MS, SYMBOLS: SYMBOLS, MARKETS: MARKETS, EXCHANGES: EXCHANGES, DEFAULT_SETTINGS: DEFAULT_SETTINGS,
    marketsForExchange: marketsForExchange, symbolsForExchange: symbolsForExchange, marketById: marketById,
    newAccount: newAccount, liqPrice: liqPrice, checkOrder: checkOrder, marketOrder: marketOrder, limitOrder: limitOrder,
    cancelOrder: cancelOrder, setStops: setStops, closePosition: closePosition, applyFunding: applyFunding,
    onCandle: onCandle, unrealized: unrealized, equity: equity, sizeByRisk: sizeByRisk, stats: stats,
    Replay: Replay, validAccount: validAccount,
    isBinanceUnavailable: isBinanceUnavailable, preferOkxStored: preferOkxStored, setBinanceBlocked: setBinanceBlocked,
    BINANCE_BLOCKED_KEY: BINANCE_BLOCKED_KEY };
})();
if (typeof module !== "undefined") module.exports = Paper;
