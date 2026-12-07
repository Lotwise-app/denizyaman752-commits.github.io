/* Generated from src/ – do not edit, run npm run build */
var Paper = (function() {
  "use strict";
  var ENG = typeof module !== "undefined" && typeof require === "function" ? require("./engine.js") : { D, CalcError, positionSize, tradePnl };
  var Dd = ENG.D, CalcError_ = ENG.CalcError;
  var ZERO = Dd("0"), ONE = Dd("1"), HUNDRED = Dd("100"), TENK = Dd("10000");
  var TF_MS = { "1m": 6e4, "5m": 3e5, "15m": 9e5, "1h": 36e5, "4h": 144e5, "1d": 864e5 };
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
  var SYMBOLS = MARKETS.filter(function(m) {
    return m.category === "crypto";
  }).map(function(m) {
    return m.id;
  });
  function marketsForExchange(exchange) {
    return MARKETS.filter(function(m) {
      return m.exchanges.indexOf(exchange) >= 0;
    });
  }
  function symbolsForExchange(exchange) {
    return marketsForExchange(exchange).map(function(m) {
      return m.id;
    });
  }
  function marketById(id) {
    for (var i = 0; i < MARKETS.length; i++) if (MARKETS[i].id === id) return MARKETS[i];
    return null;
  }
  function num(x) {
    return String(x);
  }
  var EXCHANGES = {
    binance: {
      name: "Binance",
      market: "USDT-M perpetual",
      maxPerRequest: 1500,
      symbol: function(base) {
        return base + "USDT";
      },
      klinesUrl: function(base, tf, opt) {
        var u = "https://fapi.binance.com/fapi/v1/klines?symbol=" + base + "USDT&interval=" + tf + "&limit=" + (opt.limit || 1500);
        if (opt.start != null) u += "&startTime=" + opt.start;
        if (opt.end != null) u += "&endTime=" + opt.end;
        return u;
      },
      parseKlines: function(json) {
        if (!Array.isArray(json)) throw new Error("BAD_DATA");
        return json.map(function(k) {
          return { t: Number(k[0]), o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[5]) };
        });
      },
      wsUrl: function(base, tf) {
        return "wss://fstream.binance.com/ws/" + (base + "usdt").toLowerCase() + "@kline_" + tf;
      },
      wsSubscribe: null,
      parseWs: function(msg) {
        if (!msg || msg.e !== "kline" || !msg.k) return null;
        var k = msg.k;
        return { t: Number(k.t), o: num(k.o), h: num(k.h), l: num(k.l), c: num(k.c), v: num(k.v), closed: !!k.x };
      },
      specUrl: function() {
        return "https://fapi.binance.com/fapi/v1/exchangeInfo";
      },
      parseSpec: function(json, base) {
        var s = (json.symbols || []).filter(function(x) {
          return x.symbol === base + "USDT";
        })[0];
        if (!s) throw new Error("NO_SYMBOL");
        var f = {};
        (s.filters || []).forEach(function(x) {
          f[x.filterType] = x;
        });
        return {
          tick: f.PRICE_FILTER ? f.PRICE_FILTER.tickSize : null,
          step: f.MARKET_LOT_SIZE ? f.MARKET_LOT_SIZE.stepSize : f.LOT_SIZE ? f.LOT_SIZE.stepSize : null,
          minQty: f.MARKET_LOT_SIZE ? f.MARKET_LOT_SIZE.minQty : f.LOT_SIZE ? f.LOT_SIZE.minQty : null,
          minNotional: f.MIN_NOTIONAL ? f.MIN_NOTIONAL.notional || f.MIN_NOTIONAL.minNotional : null
        };
      },
      fundingNowUrl: function(base) {
        return "https://fapi.binance.com/fapi/v1/premiumIndex?symbol=" + base + "USDT";
      },
      parseFundingNow: function(json) {
        return { rate: num(json.lastFundingRate), next: Number(json.nextFundingTime), mark: num(json.markPrice) };
      },
      fundingHistUrl: function(base, start, end) {
        return "https://fapi.binance.com/fapi/v1/fundingRate?symbol=" + base + "USDT&startTime=" + start + "&endTime=" + end + "&limit=1000";
      },
      parseFundingHist: function(json) {
        return (json || []).map(function(x) {
          return { t: Number(x.fundingTime), rate: num(x.fundingRate) };
        }).sort(function(a, b) {
          return a.t - b.t;
        });
      }
    },
    okx: {
      name: "OKX",
      market: "USDT perpetual swap",
      maxPerRequest: 100,
      bar: { "1m": "1m", "5m": "5m", "15m": "15m", "1h": "1H", "4h": "4H", "1d": "1Dutc" },
      symbol: function(base) {
        return base + "-USDT-SWAP";
      },
      klinesUrl: function(base, tf, opt) {
        var path = opt.history ? "history-candles" : "candles";
        var u = "https://www.okx.com/api/v5/market/" + path + "?instId=" + base + "-USDT-SWAP&bar=" + this.bar[tf] + "&limit=" + (opt.limit || (opt.history ? 100 : 300));
        if (opt.before != null) u += "&after=" + opt.before;
        return u;
      },
      parseKlines: function(json) {
        if (!json || json.code !== "0" || !Array.isArray(json.data)) throw new Error("BAD_DATA");
        return json.data.map(function(k) {
          return { t: Number(k[0]), o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[6]), closed: k[8] === "1" };
        }).sort(function(a, b) {
          return a.t - b.t;
        });
      },
      wsUrl: function() {
        return "wss://ws.okx.com:8443/ws/v5/business";
      },
      wsSubscribe: function(base, tf) {
        return JSON.stringify({ op: "subscribe", args: [{ channel: "candle" + this.bar[tf], instId: base + "-USDT-SWAP" }] });
      },
      parseWs: function(msg) {
        if (!msg || !msg.arg || !Array.isArray(msg.data) || !msg.data[0]) return null;
        var k = msg.data[0];
        return { t: Number(k[0]), o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[6]), closed: k[8] === "1" };
      },
      specUrl: function(base) {
        return "https://www.okx.com/api/v5/public/instruments?instType=SWAP&instId=" + base + "-USDT-SWAP";
      },
      parseSpec: function(json) {
        var s = json && json.data && json.data[0];
        if (!s) throw new Error("NO_SYMBOL");
        var ct = Dd(s.ctVal);
        return { tick: s.tickSz, step: ct.mul(s.lotSz).toPlain(), minQty: ct.mul(s.minSz).toPlain(), minNotional: null };
      },
      fundingNowUrl: function(base) {
        return "https://www.okx.com/api/v5/public/funding-rate?instId=" + base + "-USDT-SWAP";
      },
      parseFundingNow: function(json) {
        var d = json && json.data && json.data[0];
        return { rate: num(d.fundingRate), next: Number(d.fundingTime), mark: null };
      },
      fundingHistUrl: function(base, start, end) {
        return "https://www.okx.com/api/v5/public/funding-rate-history?instId=" + base + "-USDT-SWAP&after=" + (end + 1) + "&limit=100";
      },
      parseFundingHist: function(json) {
        return (json && json.data || []).map(function(x) {
          return { t: Number(x.fundingTime), rate: num(x.realizedRate || x.fundingRate) };
        }).sort(function(a, b) {
          return a.t - b.t;
        });
      }
    }
  };
  var DEFAULT_SETTINGS = { takerFee: "0.05", makerFee: "0.02", slipBps: "5", mmr: "0.5" };
  function newAccount(start, settings) {
    var st = {
      version: 1,
      start: num(start || "10000"),
      cash: num(start || "10000"),
      seq: 0,
      settings: Object.assign({}, DEFAULT_SETTINGS, settings || {}),
      position: null,
      orders: [],
      trades: [],
      equity: []
    };
    return st;
  }
  function pct(x) {
    return Dd(x).div(HUNDRED);
  }
  function err(code) {
    throw new CalcError_("PAPER", code);
  }
  function isLong(side) {
    return side === "LONG";
  }
  function liqPrice(side, entry, lev, mmrPct) {
    var e = Dd(entry), inv = ONE.div(lev), m = pct(mmrPct);
    return isLong(side) ? e.mul(ONE.sub(inv).add(m)) : e.mul(ONE.add(inv).sub(m));
  }
  function slipped(side, price, bps, opening) {
    var s = Dd(bps).div(TENK), buy = opening ? isLong(side) : !isLong(side);
    return buy ? Dd(price).mul(ONE.add(s)) : Dd(price).mul(ONE.sub(s));
  }
  function checkOrder(st, o, refPrice) {
    if (st.position) err("POSITION_OPEN");
    if (st.orders.length) err("ORDER_PENDING");
    var q = Dd(o.qty), lev = Dd(o.lev || "1"), p = Dd(refPrice);
    if (q.le(ZERO)) err("QTY");
    if (lev.lt(ONE) || lev.gt(Dd("125"))) err("LEVERAGE");
    if (o.spec && o.spec.minQty && q.lt(o.spec.minQty)) err("MIN_QTY");
    if (o.spec && o.spec.minNotional && q.mul(p).lt(o.spec.minNotional)) err("MIN_NOTIONAL");
    if (o.spec && o.spec.step && !q.floorToStep(o.spec.step).sub(q).isZero()) err("STEP");
    if (o.sl) {
      if (isLong(o.side) ? !Dd(o.sl).lt(p) : !Dd(o.sl).gt(p)) err(isLong(o.side) ? "SL_LONG" : "SL_SHORT");
    }
    if (o.tp) {
      if (isLong(o.side) ? !Dd(o.tp).gt(p) : !Dd(o.tp).lt(p)) err(isLong(o.side) ? "TP_LONG" : "TP_SHORT");
    }
    var liq = liqPrice(o.side, p, lev, st.settings.mmr);
    if (o.sl && (isLong(o.side) ? Dd(o.sl).le(liq) : Dd(o.sl).ge(liq))) err("SL_BEYOND_LIQ");
    var margin = q.mul(p).div(lev);
    var fee = q.mul(p).mul(pct(o.type === "limit" ? st.settings.makerFee : st.settings.takerFee));
    if (margin.add(fee).gt(st.cash)) err("CASH");
    return { margin, liq };
  }
  function openPosition(st, o, fillPrice, time, maker) {
    var q = Dd(o.qty), lev = Dd(o.lev || "1"), fp = Dd(fillPrice);
    var margin = q.mul(fp).div(lev);
    var fee = q.mul(fp).mul(pct(maker ? st.settings.makerFee : st.settings.takerFee));
    st.cash = Dd(st.cash).sub(margin).sub(fee).toPlain();
    st.seq += 1;
    st.position = {
      id: st.seq,
      side: o.side,
      qty: q.toPlain(),
      entry: fp.toPlain(),
      lev: lev.toPlain(),
      margin: margin.toPlain(),
      sl: o.sl || null,
      tp: o.tp || null,
      liq: liqPrice(o.side, fp, lev, st.settings.mmr).toPlain(),
      entryFee: fee.toPlain(),
      entryRate: maker ? st.settings.makerFee : st.settings.takerFee,
      funding: "0",
      openTime: time,
      symbol: o.symbol || "",
      exchange: o.exchange || "",
      mode: o.mode || "",
      plannedRisk: o.sl ? plannedRisk(o.side, q, fp, Dd(o.sl), st.settings).toPlain() : null,
      uncertain: false
    };
    return st.position;
  }
  function plannedRisk(side, q, entry, sl, settings) {
    var exit = slipped(side, sl, settings.slipBps, false);
    var gross = isLong(side) ? exit.sub(entry).mul(q) : entry.sub(exit).mul(q);
    return gross.neg().add(q.mul(exit).mul(pct(settings.takerFee))).add(q.mul(entry).mul(pct(settings.takerFee)));
  }
  function marketOrder(st, o, price, time) {
    checkOrder(st, o, price);
    var fill = slipped(o.side, price, st.settings.slipBps, true);
    return openPosition(st, o, fill, time, false);
  }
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
    var i = st.orders.findIndex(function(x) {
      return x.id === id;
    });
    if (i < 0) return false;
    st.cash = Dd(st.cash).add(st.orders[i].reserved).toPlain();
    st.orders.splice(i, 1);
    return true;
  }
  function setStops(st, sl, tp, price) {
    var p = st.position;
    if (!p) err("NO_POSITION");
    var ref = Dd(price);
    if (sl) {
      if (isLong(p.side) ? !Dd(sl).lt(ref) : !Dd(sl).gt(ref)) err(isLong(p.side) ? "SL_LONG" : "SL_SHORT");
      if (isLong(p.side) ? Dd(sl).le(p.liq) : Dd(sl).ge(p.liq)) err("SL_BEYOND_LIQ");
    }
    if (tp) {
      if (isLong(p.side) ? !Dd(tp).gt(ref) : !Dd(tp).lt(ref)) err(isLong(p.side) ? "TP_LONG" : "TP_SHORT");
    }
    p.sl = sl || null;
    p.tp = tp || null;
  }
  function closePosition(st, rawPrice, time, kind, uncertain) {
    var p = st.position;
    if (!p) err("NO_POSITION");
    var q = Dd(p.qty), entry = Dd(p.entry), margin = Dd(p.margin), exit, fee, gross, net;
    if (kind === "LIQ") {
      exit = Dd(p.liq);
      fee = ZERO;
      gross = margin.neg();
    } else {
      var maker = kind === "TP";
      exit = maker ? Dd(rawPrice) : slipped(p.side, rawPrice, st.settings.slipBps, false);
      fee = q.mul(exit).mul(pct(maker ? st.settings.makerFee : st.settings.takerFee));
      gross = isLong(p.side) ? exit.sub(entry).mul(q) : entry.sub(exit).mul(q);
    }
    st.cash = Dd(st.cash).add(margin).add(gross).sub(fee).toPlain();
    var fees = Dd(p.entryFee).add(fee), funding = Dd(p.funding);
    net = gross.sub(fees).sub(funding);
    var tr = {
      id: p.id,
      symbol: p.symbol,
      exchange: p.exchange,
      mode: p.mode,
      side: p.side,
      qty: p.qty,
      lev: p.lev,
      entry: p.entry,
      exit: exit.toPlain(),
      openTime: p.openTime,
      closeTime: time,
      reason: kind,
      gross: gross.toPlain(),
      fees: fees.toPlain(),
      funding: funding.toPlain(),
      net: net.toPlain(),
      r: p.plannedRisk && Dd(p.plannedRisk).gt(ZERO) ? net.div(p.plannedRisk).toPlain() : null,
      sl: p.sl,
      tp: p.tp,
      uncertain: !!(uncertain || p.uncertain),
      note: ""
    };
    st.trades.push(tr);
    st.position = null;
    return tr;
  }
  function applyFunding(st, rate, price) {
    var p = st.position;
    if (!p) return null;
    var pay = Dd(p.qty).mul(price).mul(rate);
    if (!isLong(p.side)) pay = pay.neg();
    st.cash = Dd(st.cash).sub(pay).toPlain();
    p.funding = Dd(p.funding).add(pay).toPlain();
    return pay.toPlain();
  }
  function checkExits(st, c, time, sameCandleAsEntry) {
    var p = st.position;
    if (!p) return null;
    var L = isLong(p.side), o = Dd(c.o), h = Dd(c.h), l = Dd(c.l);
    var sl = p.sl ? Dd(p.sl) : null, tp = p.tp ? Dd(p.tp) : null, liq = Dd(p.liq);
    var worse = function(a, b) {
      return L ? a.le(b) : a.ge(b);
    };
    var better = function(a, b) {
      return L ? a.ge(b) : a.le(b);
    };
    if (!sameCandleAsEntry) {
      if (worse(o, liq)) return closePosition(st, o, time, "LIQ");
      if (sl && worse(o, sl)) return closePosition(st, o, time, "SL");
      if (tp && better(o, tp)) return closePosition(st, o, time, "TP");
    }
    var ext = L ? l : h, fav = L ? h : l;
    var hitSL = sl && worse(ext, sl), hitLiq = worse(ext, liq), hitTP = !sameCandleAsEntry && tp && better(fav, tp);
    if (hitSL) return closePosition(st, sl, time, "SL", hitTP || sameCandleAsEntry);
    if (hitLiq) return closePosition(st, liq, time, "LIQ", hitTP || sameCandleAsEntry);
    if (hitTP) return closePosition(st, tp, time, "TP");
    return null;
  }
  function onCandle(st, c, time, opts) {
    opts = opts || {};
    var events = [];
    if (!st.position && st.orders.length) {
      var od = st.orders[0], L = isLong(od.side), lim = Dd(od.price), o = Dd(c.o), l = Dd(c.l), h = Dd(c.h), fill = null;
      if (L ? o.le(lim) : o.ge(lim)) fill = o;
      else if (L ? l.le(lim) : h.ge(lim)) fill = lim;
      if (fill) {
        st.cash = Dd(st.cash).add(od.reserved).toPlain();
        st.orders.splice(0, 1);
        var pos = openPosition(st, od, fill, time, true);
        events.push({ type: "FILL", price: fill.toPlain(), id: pos.id });
        var ex = checkExits(st, c, time, true);
        if (ex) {
          events.push({ type: "CLOSE", trade: ex });
        }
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
    if (st.equity.length > 5e3) st.equity.splice(0, st.equity.length - 5e3);
    return events;
  }
  function unrealized(st, price) {
    var p = st.position;
    if (!p) return ZERO;
    var q = Dd(p.qty), e = Dd(p.entry), x = Dd(price);
    return isLong(p.side) ? x.sub(e).mul(q) : e.sub(x).mul(q);
  }
  function equity(st, price) {
    var eq = Dd(st.cash);
    if (st.position) eq = eq.add(st.position.margin).add(unrealized(st, price));
    st.orders.forEach(function(o) {
      eq = eq.add(o.reserved);
    });
    return eq;
  }
  function sizeByRisk(st, side, entry, sl, riskPct, spec) {
    var r = ENG.positionSize({
      side,
      equity: equity(st, entry).toPlain(),
      riskPercent: riskPct,
      entry,
      stop: sl,
      qtyStep: spec && spec.step,
      minQty: spec && spec.minQty,
      minNotional: spec && spec.minNotional,
      costs: { entryFee: pct(st.settings.takerFee).toPlain(), exitFee: pct(st.settings.takerFee).toPlain(), slippageBps: st.settings.slipBps }
    });
    return r.quantity.toPlain();
  }
  function stats(st) {
    var tr = st.trades, n = tr.length, wins = 0, grossWin = ZERO, grossLoss = ZERO, total = ZERO, rs = [], unc = 0;
    tr.forEach(function(t) {
      var x = Dd(t.net);
      total = total.add(x);
      if (x.gt(ZERO)) {
        wins++;
        grossWin = grossWin.add(x);
      } else grossLoss = grossLoss.add(x.neg());
      if (t.r != null) rs.push(Dd(t.r));
      if (t.uncertain) unc++;
    });
    var peak = Dd(st.start), maxDd = ZERO, bal = Dd(st.start);
    tr.forEach(function(t) {
      bal = bal.add(t.net);
      if (bal.gt(peak)) peak = bal;
      var dd = peak.sub(bal).div(peak).mul(HUNDRED);
      if (dd.gt(maxDd)) maxDd = dd;
    });
    var avgR = rs.length ? rs.reduce(function(a, b) {
      return a.add(b);
    }, ZERO).div(String(rs.length)) : null;
    return {
      trades: n,
      wins,
      winRate: n ? Dd(String(wins)).div(String(n)).mul(HUNDRED) : null,
      profitFactor: grossLoss.gt(ZERO) ? grossWin.div(grossLoss) : null,
      total,
      expectancy: n ? total.div(String(n)) : null,
      avgR,
      maxDrawdown: maxDd,
      uncertain: unc
    };
  }
  function Replay(candles, startIndex) {
    this._all = candles.slice();
    this.i = Math.max(0, Math.min(startIndex, this._all.length - 1));
    this._snapshots = [];
  }
  Replay.prototype.visible = function() {
    return this._all.slice(0, this.i + 1);
  };
  Replay.prototype.current = function() {
    return this._all[this.i];
  };
  Replay.prototype.canStep = function() {
    return this.i + 1 < this._all.length;
  };
  Replay.prototype.append = function(more) {
    var last = this._all.length ? this._all[this._all.length - 1].t : -Infinity;
    for (var k = 0; k < more.length; k++) if (more[k].t > last) {
      this._all.push(more[k]);
      last = more[k].t;
    }
  };
  Replay.prototype.remaining = function() {
    return this._all.length - 1 - this.i;
  };
  Replay.prototype.step = function(st, tfMs, fundingList) {
    if (!this.canStep()) return null;
    this._snapshots.push({ i: this.i, st: JSON.stringify(st) });
    if (this._snapshots.length > 1e3) this._snapshots.shift();
    this.i += 1;
    var c = this._all[this.i], end = c.t + tfMs, rate = null;
    if (fundingList) fundingList.forEach(function(f) {
      if (f.t > c.t && f.t <= end) rate = rate === null ? Dd(f.rate) : rate.add(f.rate);
    });
    return onCandle(st, c, end, { fundingRate: rate === null ? null : rate.toPlain() });
  };
  Replay.prototype.back = function() {
    var s = this._snapshots.pop();
    if (!s) return null;
    this.i = s.i;
    return JSON.parse(s.st);
  };
  function validAccount(x) {
    return x && x.version === 1 && typeof x.cash === "string" && Array.isArray(x.trades) && Array.isArray(x.orders);
  }
  var BINANCE_BLOCKED_KEY = "lw_binance_blocked";
  function isBinanceUnavailable(err2) {
    if (!err2) return false;
    if (err2.restricted) return true;
    var st = err2.status || 0;
    if (st === 451 || st === 403) return true;
    var name = err2.name || "";
    var msg = String(err2.message || err2.body || "");
    if (typeof TypeError !== "undefined" && err2 instanceof TypeError) return true;
    if (name === "TypeError" || name === "AbortError") return true;
    if (/Failed to fetch/i.test(msg) || /NetworkError/i.test(msg) || /Load failed/i.test(msg)) return true;
    if (/TIMEOUT/i.test(msg) || /aborted/i.test(msg) || /network/i.test(msg)) return true;
    if (/restricted\s+location/i.test(msg)) return true;
    return false;
  }
  function preferOkxStored(storage) {
    storage = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    try {
      return !!(storage && storage.getItem(BINANCE_BLOCKED_KEY) === "1");
    } catch (e) {
      return false;
    }
  }
  function setBinanceBlocked(on, storage) {
    storage = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!storage) return;
    try {
      if (on) storage.setItem(BINANCE_BLOCKED_KEY, "1");
      else storage.removeItem(BINANCE_BLOCKED_KEY);
    } catch (e) {
    }
  }
  return {
    TF_MS,
    SYMBOLS,
    MARKETS,
    EXCHANGES,
    DEFAULT_SETTINGS,
    marketsForExchange,
    symbolsForExchange,
    marketById,
    newAccount,
    liqPrice,
    checkOrder,
    marketOrder,
    limitOrder,
    cancelOrder,
    setStops,
    closePosition,
    applyFunding,
    onCandle,
    unrealized,
    equity,
    sizeByRisk,
    stats,
    Replay,
    validAccount,
    isBinanceUnavailable,
    preferOkxStored,
    setBinanceBlocked,
    BINANCE_BLOCKED_KEY
  };
})();
if (typeof module !== "undefined") module.exports = Paper;
