/**
 * Pure helpers for /markets/: day/week/month bounds, session ranges, high/low.
 * Candle shape: { t, o, h, l, c } with t = open time in ms (UTC).
 */
(function (root) {
  "use strict";

  var SESSIONS = [
    { id: "asia", startH: 0, endH: 8 },
    { id: "london", startH: 7, endH: 16 },
    { id: "newyork", startH: 13, endH: 22 }
  ];

  function utcParts(ms) {
    var d = new Date(ms);
    return {
      y: d.getUTCFullYear(),
      m: d.getUTCMonth(),
      day: d.getUTCDate(),
      h: d.getUTCHours(),
      min: d.getUTCMinutes(),
      dow: d.getUTCDay() // 0=Sun … 6=Sat
    };
  }

  /** Monday 00:00 UTC of the week containing `ms`. */
  function weekStartUtc(ms) {
    var p = utcParts(ms);
    var dow = p.dow === 0 ? 7 : p.dow; // Mon=1 … Sun=7
    var dayMs = Date.UTC(p.y, p.m, p.day);
    return dayMs - (dow - 1) * 86400000;
  }

  function dayStartUtc(ms) {
    var p = utcParts(ms);
    return Date.UTC(p.y, p.m, p.day);
  }

  function monthStartUtc(ms) {
    var p = utcParts(ms);
    return Date.UTC(p.y, p.m, 1);
  }

  function prevDayStartUtc(ms) {
    return dayStartUtc(ms) - 86400000;
  }

  function rangeHighLow(candles, fromMs, toMs) {
    var hi = null, lo = null, close = null, open = null, n = 0;
    for (var i = 0; i < candles.length; i++) {
      var c = candles[i];
      var t = Number(c.t);
      if (t < fromMs || t >= toMs) continue;
      var h = Number(c.h), l = Number(c.l), o = Number(c.o), cl = Number(c.c);
      if (!isFinite(h) || !isFinite(l)) continue;
      if (hi == null || h > hi) hi = h;
      if (lo == null || l < lo) lo = l;
      if (open == null) open = o;
      close = cl;
      n++;
    }
    if (!n) return null;
    return { high: hi, low: lo, open: open, close: close, count: n };
  }

  /** Last fully closed UTC day before `nowMs`. */
  function prevDayStats(candles, nowMs) {
    var start = prevDayStartUtc(nowMs);
    return rangeHighLow(candles, start, start + 86400000);
  }

  function weekStats(candles, nowMs) {
    var start = weekStartUtc(nowMs);
    return rangeHighLow(candles, start, nowMs + 1);
  }

  function monthStats(candles, nowMs) {
    var start = monthStartUtc(nowMs);
    return rangeHighLow(candles, start, nowMs + 1);
  }

  /** Change since 00:00 UTC today vs last price. */
  function changeSinceUtcMidnight(candles, lastPrice, nowMs) {
    var start = dayStartUtc(nowMs);
    var openPx = null;
    for (var i = 0; i < candles.length; i++) {
      var c = candles[i];
      var t = Number(c.t);
      if (t < start) continue;
      if (t >= start && openPx == null) openPx = Number(c.o);
      break;
    }
    // Fallback: first candle overlapping the day open via previous close
    if (openPx == null) {
      for (var j = candles.length - 1; j >= 0; j--) {
        if (Number(candles[j].t) < start) {
          openPx = Number(candles[j].c);
          break;
        }
      }
    }
    if (openPx == null || !isFinite(openPx) || openPx === 0 || lastPrice == null || !isFinite(lastPrice)) {
      return null;
    }
    return ((lastPrice - openPx) / openPx) * 100;
  }

  function sessionBounds(nowMs, session) {
    var day0 = dayStartUtc(nowMs);
    return {
      from: day0 + session.startH * 3600000,
      to: day0 + session.endH * 3600000
    };
  }

  function activeSessionIds(nowMs) {
    var h = utcParts(nowMs).h + utcParts(nowMs).min / 60;
    var out = [];
    for (var i = 0; i < SESSIONS.length; i++) {
      var s = SESSIONS[i];
      if (h >= s.startH && h < s.endH) out.push(s.id);
    }
    return out;
  }

  function sessionStats(candles, nowMs) {
    var active = activeSessionIds(nowMs);
    return SESSIONS.map(function (s) {
      var b = sessionBounds(nowMs, s);
      var to = Math.min(b.to, nowMs + 1);
      var stats = rangeHighLow(candles, b.from, to);
      return {
        id: s.id,
        startH: s.startH,
        endH: s.endH,
        active: active.indexOf(s.id) >= 0,
        high: stats ? stats.high : null,
        low: stats ? stats.low : null
      };
    });
  }

  /** Filter candles for a small chart window (e.g. last 3 days, 1h). */
  function chartWindow(candles, nowMs, days) {
    var from = nowMs - (days || 3) * 86400000;
    return candles.filter(function (c) { return Number(c.t) >= from && Number(c.t) <= nowMs; });
  }

  /** Daily close-to-close returns (%) aligned by candle open time. */
  function dailyReturns(candles) {
    var out = [];
    if (!candles || candles.length < 2) return out;
    var sorted = candles.slice().sort(function (a, b) { return a.t - b.t; });
    for (var i = 1; i < sorted.length; i++) {
      var prev = sorted[i - 1].c;
      var cur = sorted[i].c;
      if (!(prev > 0) || !(cur > 0)) continue;
      out.push({ t: sorted[i].t, r: ((cur - prev) / prev) * 100 });
    }
    return out;
  }

  function alignReturns(a, b) {
    var mapB = {};
    for (var i = 0; i < b.length; i++) mapB[b[i].t] = b[i].r;
    var xs = [];
    var ys = [];
    for (var j = 0; j < a.length; j++) {
      if (mapB[a[j].t] == null) continue;
      xs.push(a[j].r);
      ys.push(mapB[a[j].t]);
    }
    return { x: xs, y: ys };
  }

  function mean(arr) {
    if (!arr.length) return null;
    var s = 0;
    for (var i = 0; i < arr.length; i++) s += arr[i];
    return s / arr.length;
  }

  function pearson(xs, ys) {
    var n = Math.min(xs.length, ys.length);
    if (n < 2) return null;
    var mx = mean(xs.slice(0, n));
    var my = mean(ys.slice(0, n));
    var num = 0, dx = 0, dy = 0;
    for (var i = 0; i < n; i++) {
      var a = xs[i] - mx;
      var b = ys[i] - my;
      num += a * b;
      dx += a * a;
      dy += b * b;
    }
    if (dx <= 0 || dy <= 0) return null;
    return num / Math.sqrt(dx * dy);
  }

  /** OLS beta of y on x (no intercept constraint beyond standard β = cov/varx). */
  function beta(xs, ys) {
    var n = Math.min(xs.length, ys.length);
    if (n < 2) return null;
    var mx = mean(xs.slice(0, n));
    var my = mean(ys.slice(0, n));
    var cov = 0, vx = 0;
    for (var i = 0; i < n; i++) {
      var a = xs[i] - mx;
      cov += a * (ys[i] - my);
      vx += a * a;
    }
    if (vx <= 0) return null;
    return cov / vx;
  }

  function corrWord(r) {
    if (r == null || !isFinite(r)) return "na";
    var a = Math.abs(r);
    if (a >= 0.7) return "strong";
    if (a >= 0.4) return "medium";
    return "weak";
  }

  /**
   * BTC vs coin daily return stats for last `days` returns (approx days+1 candles).
   * Returns correlation, beta, up/down day averages, and scatter points.
   */
  function btcFollowStats(btcCandles, coinCandles, days) {
    var btcR = dailyReturns(btcCandles);
    var coinR = dailyReturns(coinCandles);
    var aligned = alignReturns(btcR, coinR);
    var nWant = days || 30;
    var xs = aligned.x;
    var ys = aligned.y;
    if (xs.length > nWant) {
      xs = xs.slice(xs.length - nWant);
      ys = ys.slice(ys.length - nWant);
    }
    var upY = [];
    var downY = [];
    var upX = [];
    var downX = [];
    for (var i = 0; i < xs.length; i++) {
      if (xs[i] > 0) { upY.push(ys[i]); upX.push(xs[i]); }
      else if (xs[i] < 0) { downY.push(ys[i]); downX.push(xs[i]); }
    }
    var r = pearson(xs, ys);
    return {
      n: xs.length,
      corr: r,
      corrWord: corrWord(r),
      beta: beta(xs, ys),
      avgUp: mean(upY),
      avgDown: mean(downY),
      avgUpBtc: mean(upX),
      avgDownBtc: mean(downX),
      points: xs.map(function (x, idx) { return { x: x, y: ys[idx] }; })
    };
  }

  /** Copy bucket for beta vs BTC (thresholds used in UI). */
  function betaStrength(b) {
    if (b == null || !isFinite(b)) return "na";
    if (b > 1.1) return "stronger";
    if (b < 0.9) return "weaker";
    return "similar";
  }

  var api = {
    SESSIONS: SESSIONS,
    utcParts: utcParts,
    weekStartUtc: weekStartUtc,
    dayStartUtc: dayStartUtc,
    monthStartUtc: monthStartUtc,
    prevDayStartUtc: prevDayStartUtc,
    rangeHighLow: rangeHighLow,
    prevDayStats: prevDayStats,
    weekStats: weekStats,
    monthStats: monthStats,
    changeSinceUtcMidnight: changeSinceUtcMidnight,
    sessionBounds: sessionBounds,
    activeSessionIds: activeSessionIds,
    sessionStats: sessionStats,
    chartWindow: chartWindow,
    dailyReturns: dailyReturns,
    alignReturns: alignReturns,
    pearson: pearson,
    beta: beta,
    corrWord: corrWord,
    betaStrength: betaStrength,
    btcFollowStats: btcFollowStats,
    mean: mean
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseMarketsMath = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
