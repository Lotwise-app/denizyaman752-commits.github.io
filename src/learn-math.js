/**
 * Pure helpers for Learn overlay: swings, structure (BOS/CHoCH), FVGs.
 * Candle shape: { t, o, h, l, c }. All scans honor lastInclusive / asOf
 * and MUST NOT read candles after that index (Replay safety).
 */
(function (root) {
  "use strict";

  function clampAsOf(candles, asOf) {
    if (!candles || !candles.length) return -1;
    if (asOf == null || asOf === undefined) return candles.length - 1;
    var n = Math.floor(Number(asOf));
    if (!isFinite(n)) return candles.length - 1;
    if (n < 0) return -1;
    return Math.min(n, candles.length - 1);
  }

  function sliceTo(candles, asOf) {
    var end = clampAsOf(candles, asOf);
    if (end < 0) return [];
    return candles.slice(0, end + 1);
  }

  /** Swing high: High strictly higher than Highs of 2 left AND 2 right. */
  function isSwingHigh(candles, i) {
    if (!candles || i < 2 || i > candles.length - 3) return false;
    var h = Number(candles[i].h);
    if (!isFinite(h)) return false;
    for (var k = 1; k <= 2; k++) {
      if (!(h > Number(candles[i - k].h))) return false;
      if (!(h > Number(candles[i + k].h))) return false;
    }
    return true;
  }

  /** Swing low: Low strictly lower than Lows of 2 left AND 2 right. */
  function isSwingLow(candles, i) {
    if (!candles || i < 2 || i > candles.length - 3) return false;
    var l = Number(candles[i].l);
    if (!isFinite(l)) return false;
    for (var k = 1; k <= 2; k++) {
      if (!(l < Number(candles[i - k].l))) return false;
      if (!(l < Number(candles[i + k].l))) return false;
    }
    return true;
  }

  /**
   * Find confirmed swings up to lastInclusive (needs +2 bars after pivot).
   * Returns [{ i, type: 'high'|'low', price }…] sorted by index.
   */
  function findSwings(candles, lastInclusive) {
    var end = clampAsOf(candles, lastInclusive);
    var out = [];
    if (end < 4) return out;
    // Pivot i is confirmed only when i+2 <= end
    var maxPivot = end - 2;
    for (var i = 2; i <= maxPivot; i++) {
      if (isSwingHigh(candles, i)) {
        out.push({ i: i, type: "high", price: Number(candles[i].h) });
      }
      if (isSwingLow(candles, i)) {
        out.push({ i: i, type: "low", price: Number(candles[i].l) });
      }
    }
    out.sort(function (a, b) { return a.i - b.i || (a.type < b.type ? -1 : 1); });
    return out;
  }

  /**
   * Label successive highs/lows as HH/HL/LH/LL relative to previous same-type swing.
   */
  function labelSwings(swings) {
    var lastH = null, lastL = null;
    return (swings || []).map(function (s) {
      var label = null;
      if (s.type === "high") {
        if (lastH == null) label = "HH";
        else label = s.price > lastH.price ? "HH" : "LH";
        lastH = s;
      } else if (s.type === "low") {
        if (lastL == null) label = "HL";
        else label = s.price > lastL.price ? "HL" : "LL";
        lastL = s;
      }
      return {
        i: s.i,
        type: s.type,
        price: s.price,
        label: label
      };
    });
  }

  /**
   * Infer trend from labeled swings: uptrend=HH+HL, downtrend=LH+LL, else sideways.
   * Uses the latest pair of consecutive labeled highs and lows when available.
   */
  function inferTrend(labeled) {
    if (!labeled || !labeled.length) return "sideways";
    var highs = labeled.filter(function (s) { return s.type === "high"; });
    var lows = labeled.filter(function (s) { return s.type === "low"; });
    if (highs.length < 2 || lows.length < 2) return "sideways";
    var h1 = highs[highs.length - 2], h2 = highs[highs.length - 1];
    var l1 = lows[lows.length - 2], l2 = lows[lows.length - 1];
    var hh = h2.price > h1.price;
    var hl = l2.price > l1.price;
    var lh = h2.price < h1.price;
    var ll = l2.price < l1.price;
    if (hh && hl) return "up";
    if (lh && ll) return "down";
    return "sideways";
  }

  /**
   * Wick beyond level but close not beyond → wick-only (NOT BOS).
   * dir: 'up' means break above level; 'down' below.
   */
  function isWickOnlyBreak(candle, level, dir) {
    if (!candle || level == null || !isFinite(Number(level))) return false;
    var lv = Number(level);
    var h = Number(candle.h), l = Number(candle.l), c = Number(candle.c);
    if (dir === "up") {
      return h > lv && !(c > lv);
    }
    if (dir === "down") {
      return l < lv && !(c < lv);
    }
    return false;
  }

  /**
   * Scan for BOS / CHoCH using candle CLOSE beyond the relevant swing.
   * Returns events: { type:'BOS'|'CHoCH', dir:'up'|'down', i, level, swingI, trendBefore }
   */
  function findStructureBreaks(candles, lastInclusive) {
    var end = clampAsOf(candles, lastInclusive);
    var events = [];
    if (end < 4) return events;

    var swings = findSwings(candles, end);
    if (!swings.length) return events;

    var labeled = labelSwings(swings);
    var lastSwingHigh = null;
    var lastSwingLow = null;
    var lastHL = null; // last higher-low style protective low in uptrend context
    var lastLH = null;
    var trend = "sideways";
    var swingIdx = 0;

    function refreshLabelsUpTo(barI) {
      while (swingIdx < labeled.length && labeled[swingIdx].i <= barI) {
        var s = labeled[swingIdx];
        if (s.type === "high") {
          lastSwingHigh = s;
          if (s.label === "LH") lastLH = s;
        } else {
          lastSwingLow = s;
          if (s.label === "HL") lastHL = s;
        }
        swingIdx += 1;
      }
      // Recompute trend from swings known so far
      var known = labeled.filter(function (x) { return x.i <= barI; });
      trend = inferTrend(known);
    }

    // Start after first possible confirmed swing (index 2 confirmed at bar 4)
    for (var i = 4; i <= end; i++) {
      // Swings confirmed at bar i include pivots up to i-2
      refreshLabelsUpTo(i - 2);
      var c = candles[i];
      var close = Number(c.c);
      if (!isFinite(close)) continue;

      if (trend === "up") {
        // BOS up: close beyond last swing high
        if (lastSwingHigh && close > lastSwingHigh.price) {
          events.push({
            type: "BOS",
            dir: "up",
            i: i,
            level: lastSwingHigh.price,
            swingI: lastSwingHigh.i,
            trendBefore: trend
          });
          // After BOS, continue; new swings will update levels
        } else if (lastHL && close < lastHL.price) {
          // CHoCH: first close below last HL
          events.push({
            type: "CHoCH",
            dir: "down",
            i: i,
            level: lastHL.price,
            swingI: lastHL.i,
            trendBefore: trend
          });
          trend = "sideways"; // first sign of possible reverse – not confirmation
        } else if (lastSwingLow && !lastHL && close < lastSwingLow.price) {
          // Fallback: use last swing low if no HL labeled yet
          events.push({
            type: "CHoCH",
            dir: "down",
            i: i,
            level: lastSwingLow.price,
            swingI: lastSwingLow.i,
            trendBefore: "up"
          });
          trend = "sideways";
        }
      } else if (trend === "down") {
        if (lastSwingLow && close < lastSwingLow.price) {
          events.push({
            type: "BOS",
            dir: "down",
            i: i,
            level: lastSwingLow.price,
            swingI: lastSwingLow.i,
            trendBefore: trend
          });
        } else if (lastLH && close > lastLH.price) {
          events.push({
            type: "CHoCH",
            dir: "up",
            i: i,
            level: lastLH.price,
            swingI: lastLH.i,
            trendBefore: trend
          });
          trend = "sideways";
        } else if (lastSwingHigh && !lastLH && close > lastSwingHigh.price) {
          events.push({
            type: "CHoCH",
            dir: "up",
            i: i,
            level: lastSwingHigh.price,
            swingI: lastSwingHigh.i,
            trendBefore: "down"
          });
          trend = "sideways";
        }
      } else {
        // Sideways / unset: a close beyond last swing can seed structure as BOS
        if (lastSwingHigh && close > lastSwingHigh.price) {
          events.push({
            type: "BOS",
            dir: "up",
            i: i,
            level: lastSwingHigh.price,
            swingI: lastSwingHigh.i,
            trendBefore: trend
          });
          trend = "up";
        } else if (lastSwingLow && close < lastSwingLow.price) {
          events.push({
            type: "BOS",
            dir: "down",
            i: i,
            level: lastSwingLow.price,
            swingI: lastSwingLow.i,
            trendBefore: trend
          });
          trend = "down";
        }
      }
    }
    return events;
  }

  /**
   * FVG at c1 index i (needs i+2). Returns null or
   * { i, kind:'bull'|'bear', top, bottom, c1, c2, c3 }.
   */
  function fvgAt(candles, i) {
    if (!candles || i < 0 || i + 2 >= candles.length) return null;
    var c1 = candles[i], c2 = candles[i + 1], c3 = candles[i + 2];
    var h1 = Number(c1.h), l1 = Number(c1.l);
    var h3 = Number(c3.h), l3 = Number(c3.l);
    if (![h1, l1, h3, l3].every(isFinite)) return null;
    // Bull FVG: High(c1) < Low(c3); zone High(c1) → Low(c3)
    if (h1 < l3) {
      return {
        i: i,
        kind: "bull",
        bottom: h1,
        top: l3,
        c1: i,
        c2: i + 1,
        c3: i + 2
      };
    }
    // Bear FVG: Low(c1) > High(c3); zone High(c3) → Low(c1)
    if (l1 > h3) {
      return {
        i: i,
        kind: "bear",
        bottom: h3,
        top: l1,
        c1: i,
        c2: i + 1,
        c3: i + 2
      };
    }
    return null;
  }

  /** Filled = entire zone traversed by a later candle's range (through asOf). */
  function isFvgFilled(candles, fvg, asOf) {
    if (!fvg || !candles) return false;
    var end = clampAsOf(candles, asOf);
    var start = fvg.c3 + 1;
    if (start > end) return false;
    var top = Number(fvg.top), bottom = Number(fvg.bottom);
    for (var i = start; i <= end; i++) {
      var h = Number(candles[i].h), l = Number(candles[i].l);
      if (isFinite(h) && isFinite(l) && l <= bottom && h >= top) return true;
    }
    return false;
  }

  /**
   * Open (unfilled) FVGs up to asOf, newest first, max 10.
   */
  function findOpenFvgs(candles, asOf, maxOpen) {
    var end = clampAsOf(candles, asOf);
    var cap = maxOpen == null ? 10 : Math.max(0, Math.floor(Number(maxOpen)) || 0);
    var open = [];
    if (end < 2) return open;
    // c1 can be at most end-2 so c3 exists
    for (var i = end - 2; i >= 0; i--) {
      var f = fvgAt(candles, i);
      if (!f) continue;
      // Only count FVGs whose c3 is within asOf
      if (f.c3 > end) continue;
      if (isFvgFilled(candles, f, end)) continue;
      open.push(f);
      if (open.length >= cap) break;
    }
    return open;
  }

  function isBullCandle(c) {
    return c && isFinite(Number(c.c)) && isFinite(Number(c.o)) && Number(c.c) >= Number(c.o);
  }
  function isBearCandle(c) {
    return c && isFinite(Number(c.c)) && isFinite(Number(c.o)) && Number(c.c) < Number(c.o);
  }

  /**
   * Order Block: last opposite-color candle before a displacement that leads to BOS.
   * Bull OB = last bearish candle before bullish impulse + BOS up.
   * Bear OB = last bullish candle before bearish impulse + BOS down.
   * Zone = High–Low of that candle. Invalid when a later Close trades beyond the zone
   * (bull: Close < Low; bear: Close > High). asOf-safe; deduped by origin index.
   */
  function findOrderBlocks(candles, lastInclusive, maxKeep) {
    var end = clampAsOf(candles, lastInclusive);
    var cap = maxKeep == null ? 10 : Math.max(0, Math.floor(Number(maxKeep)) || 0);
    var out = [];
    if (end < 6) return out;

    var breaks = findStructureBreaks(candles, end);
    var bos = breaks.filter(function (e) { return e.type === "BOS"; });
    var seen = {};

    for (var bi = 0; bi < bos.length; bi++) {
      var ev = bos[bi];
      if (ev.i > end) continue;
      var kind = ev.dir === "up" ? "bull" : "bear";
      // Walk back from BOS bar to find start of same-direction impulse, then last opposite candle.
      var j = ev.i - 1;
      while (j >= 1) {
        var cj = candles[j];
        if (kind === "bull") {
          if (isBullCandle(cj)) { j -= 1; continue; }
          break;
        }
        if (isBearCandle(cj)) { j -= 1; continue; }
        break;
      }
      // j is first non-impulse (opposite or doji-ish). Prefer a true opposite candle.
      var obI = -1;
      for (var k = j; k >= 0 && k >= j - 3; k--) {
        if (kind === "bull" && isBearCandle(candles[k])) { obI = k; break; }
        if (kind === "bear" && isBullCandle(candles[k])) { obI = k; break; }
      }
      if (obI < 0) continue;
      if (seen[obI]) continue;
      seen[obI] = true;

      var ob = candles[obI];
      var top = Number(ob.h);
      var bottom = Number(ob.l);
      var bodyTop = Math.max(Number(ob.o), Number(ob.c));
      var bodyBottom = Math.min(Number(ob.o), Number(ob.c));
      if (![top, bottom, bodyTop, bodyBottom].every(isFinite)) continue;

      var valid = true;
      var invalidAt = null;
      for (var x = ev.i + 1; x <= end; x++) {
        var cl = Number(candles[x].c);
        if (!isFinite(cl)) continue;
        if (kind === "bull" && cl < bottom) { valid = false; invalidAt = x; break; }
        if (kind === "bear" && cl > top) { valid = false; invalidAt = x; break; }
      }

      out.push({
        i: obI,
        kind: kind,
        top: top,
        bottom: bottom,
        bodyTop: bodyTop,
        bodyBottom: bodyBottom,
        bosI: ev.i,
        bosLevel: ev.level,
        valid: valid,
        invalidAt: invalidAt
      });
    }

    // Newest first, keep valid preferentially, then cap
    out.sort(function (a, b) { return b.i - a.i; });
    var kept = [];
    for (var n = 0; n < out.length; n++) {
      if (!out[n].valid) continue;
      kept.push(out[n]);
      if (kept.length >= cap) break;
    }
    // If fewer than cap valid, still expose recent invalid for tests via analyze.orderBlocksAll
    return kept;
  }

  function findOrderBlocksAll(candles, lastInclusive) {
    var end = clampAsOf(candles, lastInclusive);
    if (end < 6) return [];
    // Re-run without filtering invalid for callers that need history
    var breaks = findStructureBreaks(candles, end);
    var bos = breaks.filter(function (e) { return e.type === "BOS"; });
    var seen = {};
    var out = [];
    for (var bi = 0; bi < bos.length; bi++) {
      var ev = bos[bi];
      if (ev.i > end) continue;
      var kind = ev.dir === "up" ? "bull" : "bear";
      var j = ev.i - 1;
      while (j >= 1) {
        var cj = candles[j];
        if (kind === "bull") {
          if (isBullCandle(cj)) { j -= 1; continue; }
          break;
        }
        if (isBearCandle(cj)) { j -= 1; continue; }
        break;
      }
      var obI = -1;
      for (var k = j; k >= 0 && k >= j - 3; k--) {
        if (kind === "bull" && isBearCandle(candles[k])) { obI = k; break; }
        if (kind === "bear" && isBullCandle(candles[k])) { obI = k; break; }
      }
      if (obI < 0 || seen[obI]) continue;
      seen[obI] = true;
      var ob = candles[obI];
      var top = Number(ob.h), bottom = Number(ob.l);
      var bodyTop = Math.max(Number(ob.o), Number(ob.c));
      var bodyBottom = Math.min(Number(ob.o), Number(ob.c));
      var valid = true, invalidAt = null;
      for (var x = ev.i + 1; x <= end; x++) {
        var cl = Number(candles[x].c);
        if (!isFinite(cl)) continue;
        if (kind === "bull" && cl < bottom) { valid = false; invalidAt = x; break; }
        if (kind === "bear" && cl > top) { valid = false; invalidAt = x; break; }
      }
      out.push({
        i: obI, kind: kind, top: top, bottom: bottom,
        bodyTop: bodyTop, bodyBottom: bodyBottom,
        bosI: ev.i, bosLevel: ev.level, valid: valid, invalidAt: invalidAt
      });
    }
    out.sort(function (a, b) { return b.i - a.i; });
    return out;
  }

  /**
   * Full analysis snapshot at asOf (inclusive). Never uses future bars.
   */
  function analyze(candles, asOf) {
    var end = clampAsOf(candles, asOf);
    var view = end < 0 ? [] : candles.slice(0, end + 1);
    var swings = findSwings(view, end);
    var labeled = labelSwings(swings);
    var trend = inferTrend(labeled);
    var breaks = findStructureBreaks(view, end);
    var openFvgs = findOpenFvgs(view, end, 10);
    var orderBlocks = findOrderBlocks(view, end, 10);
    return {
      asOf: end,
      swings: labeled,
      trend: trend,
      breaks: breaks,
      openFvgs: openFvgs,
      orderBlocks: orderBlocks
    };
  }

  var api = {
    clampAsOf: clampAsOf,
    sliceTo: sliceTo,
    isSwingHigh: isSwingHigh,
    isSwingLow: isSwingLow,
    findSwings: findSwings,
    labelSwings: labelSwings,
    inferTrend: inferTrend,
    isWickOnlyBreak: isWickOnlyBreak,
    findStructureBreaks: findStructureBreaks,
    fvgAt: fvgAt,
    isFvgFilled: isFvgFilled,
    findOpenFvgs: findOpenFvgs,
    findOrderBlocks: findOrderBlocks,
    findOrderBlocksAll: findOrderBlocksAll,
    analyze: analyze
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LearnMath = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
