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
    chartWindow: chartWindow
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseMarketsMath = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
