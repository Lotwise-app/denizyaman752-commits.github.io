/* Lotwise v3.1.0 – neutral reference prices for CFD / forex practice (public, keyless, CORS-enabled).
   FX: Kraken spot (REST OHLC + WebSocket v2). Metals, energy, indices, stocks: Hyperliquid HIP-3 market "xyz".
   Conversion rates: Kraken ticker, fallback Frankfurter (ECB daily). See docs/data-sources.md. */
var LotwiseRef = (function () {
  "use strict";
  var B = typeof LotwiseBrokers !== "undefined" ? LotwiseBrokers : require("./brokers-data.js");

  var SOURCES = {
    kraken: { name: "Kraken", desc: "Kraken spot FX", url: "https://docs.kraken.com/api/", depth: 720 },
    hlxyz: { name: "Hyperliquid xyz", desc: "Hyperliquid HIP-3 market \"xyz\"", url: "https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api", depth: 5000 },
    frankfurter: { name: "Frankfurter (ECB)", desc: "ECB reference rates, daily", url: "https://frankfurter.dev/" }
  };
  var TF_MS = { "1m": 60000, "3m": 180000, "5m": 300000, "15m": 900000, "30m": 1800000, "1h": 3600000,
    "2h": 7200000, "4h": 14400000, "1d": 86400000, "1w": 604800000 };
  var ALL_TFS = ["1m", "3m", "5m", "15m", "30m", "1h", "2h", "4h", "1d", "1w"];
  /* Kraken has no 3m / 2h and its weekly candle is not Monday-aligned → those are built from smaller candles. */
  var KRAKEN_IV = { "1m": 1, "5m": 5, "15m": 15, "30m": 30, "1h": 60, "4h": 240, "1d": 1440 };
  var HL = "https://api.hyperliquid.xyz/info";

  function sym(base) { return B.symbol(base); }
  function srcOf(base) { var s = sym(base); return s ? s.ref.src : null; }
  function num(x) { return String(x); }
  function hlReq(body) { return { url: HL, method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }; }
  /* "2026-12-11T10:00:00.000000000Z" → ms (no reliance on Date.parse for nanoseconds). */
  function isoMs(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/.exec(String(s));
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : NaN;
  }
  function krakenResult(json) {
    if (!json || (json.error && json.error.length)) throw new Error("BAD_DATA");
    var r = json.result || {};
    var keys = Object.keys(r).filter(function (k) { return k !== "last"; });
    if (!keys.length) throw new Error("BAD_DATA");
    return r[keys[0]];
  }

  /* Paper-engine compatible data adapter; the trade page copies it once per broker. */
  var adapter = {
    market: "cfd", cfd: true, quote: "USD", maxPerRequest: 5000,
    capabilities: { rest: true, ws: true, replay: true },
    rangeStyle: "hl_snapshot", wsBinary: null, defaultFees: null,
    rangeStyleFor: function (base) { return srcOf(base) === "kraken" ? "kraken_last" : "hl_snapshot"; },
    source: function (base) { return SOURCES[srcOf(base)] || null; },
    tfsFor: function (base) { return srcOf(base) === "kraken" ? Object.keys(KRAKEN_IV) : ALL_TFS.slice(); },
    depth: function (base) { var s = SOURCES[srcOf(base)]; return s ? s.depth : 0; },
    klinesUrl: function (base, tf, opt) {
      var s = sym(base); if (!s) return null;
      opt = opt || {};
      if (s.ref.src === "kraken") return "https://api.kraken.com/0/public/OHLC?pair=" + s.ref.code + "&interval=" + (KRAKEN_IV[tf] || 5);
      var ms = TF_MS[tf] || 300000;
      var end = opt.end != null ? opt.end : Date.now();
      var start = opt.start != null ? opt.start : end - (opt.limit || 300) * ms;
      return hlReq({ type: "candleSnapshot", req: { coin: s.ref.code, interval: tf, startTime: start, endTime: end } });
    },
    parseKlines: function (json) {
      if (Array.isArray(json)) {
        return json.map(function (k) { return { t: Number(k.t), o: num(k.o), h: num(k.h), l: num(k.l), c: num(k.c), v: num(k.v) }; })
          .sort(function (a, b) { return a.t - b.t; });
      }
      var rows = krakenResult(json);
      if (!Array.isArray(rows)) throw new Error("BAD_DATA");
      return rows.map(function (k) { return { t: Number(k[0]) * 1000, o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[6]) }; })
        .sort(function (a, b) { return a.t - b.t; });
    },
    wsUrl: function (base) { return srcOf(base) === "kraken" ? "wss://ws.kraken.com/v2" : "wss://api.hyperliquid.xyz/ws"; },
    wsSubscribe: function (base, tf) {
      var s = sym(base);
      if (s.ref.src === "kraken") return JSON.stringify({ method: "subscribe", params: { channel: "ohlc", symbol: [s.ref.ws], interval: KRAKEN_IV[tf] || 5 } });
      return JSON.stringify({ method: "subscribe", subscription: { type: "candle", coin: s.ref.code, interval: tf } });
    },
    wsPing: function () { return JSON.stringify({ method: "ping" }); },
    parseWs: function (msg) {
      if (!msg) return null;
      if (msg.channel === "candle" && msg.data) {
        var k = msg.data;
        return { t: Number(k.t), o: num(k.o), h: num(k.h), l: num(k.l), c: num(k.c), v: num(k.v), closed: false };
      }
      if (msg.channel === "ohlc" && Array.isArray(msg.data) && msg.data.length) {
        var d = msg.data[msg.data.length - 1];
        var t = isoMs(d.interval_begin);
        if (!isFinite(t)) return null;
        return { t: t, o: num(d.open), h: num(d.high), l: num(d.low), c: num(d.close), v: num(d.volume), closed: false };
      }
      return null;
    },
    tickerUrl: function (base) {
      var s = sym(base); if (!s) return null;
      if (s.ref.src === "kraken") return "https://api.kraken.com/0/public/Ticker?pair=" + s.ref.code;
      return hlReq({ type: "allMids", dex: "xyz" });
    },
    parseTicker: function (json, base) {
      var s = sym(base);
      if (s && s.ref.src === "hlxyz") {
        if (!json || json[s.ref.code] == null) throw new Error("BAD_DATA");
        return { price: num(json[s.ref.code]) };
      }
      var r = krakenResult(json);
      if (!r || !r.c) throw new Error("BAD_DATA");
      return { price: num(r.c[0]) };
    },
    parseSpec: function (json, base) {
      var s = sym(base); if (!s) throw new Error("NO_SYMBOL");
      return { tick: tickOf(s), step: "0.01", minQty: "0.01", minNotional: null };
    },
    fundingHistUrl: function () { return null; },
    parseFundingHist: function () { return []; }
  };
  function tickOf(s) { if (!s.digits) return "1"; var x = "0."; for (var i = 1; i < s.digits; i++) x += "0"; return x + "1"; }

  /* -------------------------------------------------------------- conversion rates ---- */
  var RATE_PAIRS = ["EURUSD", "GBPUSD", "USDJPY", "USDCHF", "USDCAD", "AUDUSD"];
  function ratesKrakenUrl() { return "https://api.kraken.com/0/public/Ticker?pair=" + RATE_PAIRS.join(","); }
  /* Kraken names some pairs with X/Z prefixes (ZEURZUSD). Mid of best bid and ask. */
  function parseKrakenRates(json) {
    if (!json || (json.error && json.error.length) || !json.result) throw new Error("BAD_DATA");
    var out = {};
    Object.keys(json.result).forEach(function (k) {
      var r = json.result[k];
      var name = k.length === 8 && /^[XZ]/.test(k) && /^[XZ]/.test(k.charAt(4)) ? k.slice(1, 4) + k.slice(5, 8) : k;
      if (RATE_PAIRS.indexOf(name) < 0 || !r || !r.a || !r.b) return;
      var D_ = typeof D !== "undefined" ? D : require("./engine.js").D;
      out[name] = D_(r.a[0]).add(r.b[0]).div("2").toPlain();
    });
    if (!Object.keys(out).length) throw new Error("BAD_DATA");
    return out;
  }
  function ratesFrankfurterUrl() { return "https://api.frankfurter.dev/v1/latest?base=USD"; }
  function parseFrankfurter(json) {
    if (!json || !json.rates) throw new Error("BAD_DATA");
    var out = {};
    Object.keys(json.rates).forEach(function (c) { if (/^[A-Z]{3}$/.test(c)) out["USD" + c] = String(json.rates[c]); });
    return out;
  }
  /* Kraken first (live), then fill gaps (HKD, SGD …) from Frankfurter. fetchJSON(req) → Promise<json>. */
  function loadRates(fetchJSON) {
    var out = {}, src = [];
    return fetchJSON(ratesKrakenUrl()).then(function (j) { var r = parseKrakenRates(j); Object.keys(r).forEach(function (k) { out[k] = r[k]; }); src.push("Kraken"); }, function () {})
      .then(function () { return fetchJSON(ratesFrankfurterUrl()); })
      .then(function (j) {
        var r = parseFrankfurter(j);
        Object.keys(r).forEach(function (k) {
          var inv = k.slice(3) + k.slice(0, 3);
          if (out[k] === undefined && out[inv] === undefined) out[k] = r[k];
        });
        src.push("Frankfurter (ECB)");
      }, function () {})
      .then(function () { return { rates: out, sources: src }; });
  }

  /* ----------------------------------------------------------- history depth text ---- */
  /* depth counts the source's own candles; a built timeframe (e.g. 1w from 1d) uses the smaller candle */
  var BUILD = { "3m": "1m", "30m": "15m", "2h": "1h", "1w": "1d" };
  function depthSpanMs(base, tf) {
    var own = adapter.tfsFor(base).indexOf(tf) >= 0 ? tf : (BUILD[tf] || tf);
    return adapter.depth(base) * (TF_MS[own] || 0);
  }

  /* --------------------------------------------------------------- symbol search ---- */
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\u0400-\u04ff\u0600-\u06ff]+/g, "");
  }
  var EXTRA = {
    XAUUSD: ["gold", "xau"], XAGUSD: ["silver", "xag"], USOIL: ["wti", "oil", "crude", "xtiusd", "cl"], UKOIL: ["brent", "oil", "xbrusd"],
    US500: ["sp500", "spx500", "s&p", "spx"], NAS100: ["nasdaq", "ustec", "nas", "ndx"], JP225: ["nikkei", "jpn225", "japan"]
  };
  /* q: text; opts: { lang, markets: Paper.MARKETS (crypto list), names: function(id)→localized name } */
  function search(q, opts) {
    opts = opts || {};
    var n = norm(q);
    if (!n) return [];
    var out = [];
    B.SYMBOLS.forEach(function (s) {
      var keys = [s.id, s.base + s.quote, s.name || ""].concat(EXTRA[s.id] || []);
      B.BROKERS.forEach(function (b) { if (b.sym[s.id] && b.sym[s.id].alias) keys.push(b.sym[s.id].alias); });
      if (opts.names) keys.push(opts.names(s.id));
      var score = -1;
      keys.forEach(function (k) {
        var nk = norm(k);
        if (!nk) return;
        if (nk === n) score = Math.max(score, 3);
        else if (nk.indexOf(n) === 0) score = Math.max(score, 2);
        else if (n.length >= 3 && nk.indexOf(n) >= 0) score = Math.max(score, 1);
      });
      if (score >= 0) out.push({ kind: "cfd", id: s.id, group: s.group, providers: B.BROKERS.map(function (b) { return b.id; }), score: score });
    });
    (opts.markets || []).forEach(function (m) {
      var keys = [m.id, m.id + "usdt", m.id + "usd"].concat(m.id === "XAU" ? ["gold"] : m.id === "XAG" ? ["silver"] : []);
      if (opts.names) keys.push(opts.names(m.id));
      var score = -1;
      keys.forEach(function (k) {
        var nk = norm(k);
        if (nk === n) score = Math.max(score, 3);
        else if (nk.indexOf(n) === 0) score = Math.max(score, 2);
      });
      if (score >= 0) out.push({ kind: "crypto", id: m.id, group: m.category, providers: m.exchanges.slice(), score: score });
    });
    out.sort(function (a, b) { return b.score - a.score || (a.kind === b.kind ? 0 : a.kind === "cfd" ? -1 : 1) || (a.id < b.id ? -1 : 1); });
    return out.slice(0, opts.limit || 12);
  }

  return { SOURCES: SOURCES, TF_MS: TF_MS, adapter: adapter, isoMs: isoMs, tickOf: tickOf,
    RATE_PAIRS: RATE_PAIRS, ratesKrakenUrl: ratesKrakenUrl, parseKrakenRates: parseKrakenRates,
    ratesFrankfurterUrl: ratesFrankfurterUrl, parseFrankfurter: parseFrankfurter, loadRates: loadRates,
    depthSpanMs: depthSpanMs, search: search, srcOf: srcOf };
})();
if (typeof module !== "undefined") module.exports = LotwiseRef;
