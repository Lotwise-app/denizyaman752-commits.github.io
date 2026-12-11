/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  function clampAsOf(candles, asOf) {
    if (!candles || !candles.length) return -1;
    if (asOf == null || asOf === void 0) return candles.length - 1;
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
  function findSwings(candles, lastInclusive) {
    var end = clampAsOf(candles, lastInclusive);
    var out = [];
    if (end < 4) return out;
    var maxPivot = end - 2;
    for (var i = 2; i <= maxPivot; i++) {
      if (isSwingHigh(candles, i)) {
        out.push({ i, type: "high", price: Number(candles[i].h) });
      }
      if (isSwingLow(candles, i)) {
        out.push({ i, type: "low", price: Number(candles[i].l) });
      }
    }
    out.sort(function(a, b) {
      return a.i - b.i || (a.type < b.type ? -1 : 1);
    });
    return out;
  }
  function labelSwings(swings) {
    var lastH = null, lastL = null;
    return (swings || []).map(function(s) {
      var label = null;
      var ref = false;
      if (s.type === "high") {
        ref = lastH != null;
        if (lastH == null) label = "HH";
        else label = s.price > lastH.price ? "HH" : "LH";
        lastH = s;
      } else if (s.type === "low") {
        ref = lastL != null;
        if (lastL == null) label = "HL";
        else label = s.price > lastL.price ? "HL" : "LL";
        lastL = s;
      }
      return { i: s.i, type: s.type, price: s.price, label, ref };
    });
  }
  function inferTrend(labeled) {
    if (!labeled || !labeled.length) return "sideways";
    var highs = labeled.filter(function(s) {
      return s.type === "high";
    });
    var lows = labeled.filter(function(s) {
      return s.type === "low";
    });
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
  function findStructureBreaks(candles, lastInclusive) {
    var end = clampAsOf(candles, lastInclusive);
    var events = [];
    if (end < 4) return events;
    var swings = findSwings(candles, end);
    if (!swings.length) return events;
    var labeled = labelSwings(swings);
    var lastSwingHigh = null;
    var lastSwingLow = null;
    var lastHL = null;
    var lastLH = null;
    var trend = "sideways";
    var swingIdx = 0;
    var used = {};
    var lastBreakI = -1;
    function refreshLabelsUpTo(barI) {
      var changed = false;
      while (swingIdx < labeled.length && labeled[swingIdx].i <= barI) {
        var s = labeled[swingIdx];
        if (s.type === "high") {
          lastSwingHigh = s;
          if (s.label === "LH" && s.ref) lastLH = s;
        } else {
          lastSwingLow = s;
          if (s.label === "HL" && s.ref) lastHL = s;
        }
        swingIdx += 1;
        changed = true;
      }
      if (changed && labeled[swingIdx - 1].i > lastBreakI) {
        var known = labeled.filter(function(x) {
          return x.i <= barI;
        });
        var t = inferTrend(known);
        if (t !== "sideways") trend = t;
      }
    }
    function free(s) {
      return s && !used[s.type + s.i];
    }
    function emit(type, dir, i2, s, before) {
      used[s.type + s.i] = true;
      lastBreakI = i2;
      events.push({ type, dir, i: i2, level: s.price, swingI: s.i, trendBefore: before });
    }
    for (var i = 4; i <= end; i++) {
      refreshLabelsUpTo(i - 2);
      var close = Number(candles[i].c);
      if (!isFinite(close)) continue;
      if (trend === "up") {
        if (free(lastSwingHigh) && close > lastSwingHigh.price) {
          emit("BOS", "up", i, lastSwingHigh, trend);
        } else if (free(lastHL) && close < lastHL.price) {
          emit("CHoCH", "down", i, lastHL, trend);
          trend = "down";
        } else if (!lastHL && free(lastSwingLow) && close < lastSwingLow.price) {
          emit("CHoCH", "down", i, lastSwingLow, trend);
          trend = "down";
        }
      } else if (trend === "down") {
        if (free(lastSwingLow) && close < lastSwingLow.price) {
          emit("BOS", "down", i, lastSwingLow, trend);
        } else if (free(lastLH) && close > lastLH.price) {
          emit("CHoCH", "up", i, lastLH, trend);
          trend = "up";
        } else if (!lastLH && free(lastSwingHigh) && close > lastSwingHigh.price) {
          emit("CHoCH", "up", i, lastSwingHigh, trend);
          trend = "up";
        }
      } else {
        if (free(lastSwingHigh) && close > lastSwingHigh.price) {
          emit("BOS", "up", i, lastSwingHigh, trend);
          trend = "up";
        } else if (free(lastSwingLow) && close < lastSwingLow.price) {
          emit("BOS", "down", i, lastSwingLow, trend);
          trend = "down";
        }
      }
    }
    return events;
  }
  function fvgAt(candles, i) {
    if (!candles || i < 0 || i + 2 >= candles.length) return null;
    var c1 = candles[i], c2 = candles[i + 1], c3 = candles[i + 2];
    var h1 = Number(c1.h), l1 = Number(c1.l);
    var h3 = Number(c3.h), l3 = Number(c3.l);
    if (![h1, l1, h3, l3].every(isFinite)) return null;
    if (h1 < l3) {
      return {
        i,
        kind: "bull",
        bottom: h1,
        top: l3,
        c1: i,
        c2: i + 1,
        c3: i + 2
      };
    }
    if (l1 > h3) {
      return {
        i,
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
  function findOpenFvgs(candles, asOf, maxOpen) {
    var end = clampAsOf(candles, asOf);
    var cap = maxOpen == null ? 10 : Math.max(0, Math.floor(Number(maxOpen)) || 0);
    var open = [];
    if (end < 2) return open;
    for (var i = end - 2; i >= 0; i--) {
      var f = fvgAt(candles, i);
      if (!f) continue;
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
  function findOrderBlocks(candles, lastInclusive, maxKeep) {
    var end = clampAsOf(candles, lastInclusive);
    var cap = maxKeep == null ? 10 : Math.max(0, Math.floor(Number(maxKeep)) || 0);
    var out = [];
    if (end < 6) return out;
    var breaks = findStructureBreaks(candles, end);
    var bos = breaks;
    var seen = {};
    for (var bi = 0; bi < bos.length; bi++) {
      var ev = bos[bi];
      if (ev.i > end) continue;
      var kind = ev.dir === "up" ? "bull" : "bear";
      var j = ev.i - 1;
      while (j >= 1) {
        var cj = candles[j];
        if (kind === "bull") {
          if (isBullCandle(cj)) {
            j -= 1;
            continue;
          }
          break;
        }
        if (isBearCandle(cj)) {
          j -= 1;
          continue;
        }
        break;
      }
      var obI = -1;
      for (var k = j; k >= 0 && k >= j - 3; k--) {
        if (kind === "bull" && isBearCandle(candles[k])) {
          obI = k;
          break;
        }
        if (kind === "bear" && isBullCandle(candles[k])) {
          obI = k;
          break;
        }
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
        if (kind === "bull" && cl < bottom) {
          valid = false;
          invalidAt = x;
          break;
        }
        if (kind === "bear" && cl > top) {
          valid = false;
          invalidAt = x;
          break;
        }
      }
      var mitigatedAt = null;
      for (var mx = ev.i + 1; mx <= end; mx++) {
        if (kind === "bull" && Number(candles[mx].l) <= top) {
          mitigatedAt = mx;
          break;
        }
        if (kind === "bear" && Number(candles[mx].h) >= bottom) {
          mitigatedAt = mx;
          break;
        }
      }
      out.push({
        mitigatedAt,
        i: obI,
        kind,
        top,
        bottom,
        bodyTop,
        bodyBottom,
        bosI: ev.i,
        bosLevel: ev.level,
        valid,
        invalidAt
      });
    }
    out.sort(function(a, b) {
      return b.i - a.i;
    });
    var kept = [];
    for (var n = 0; n < out.length; n++) {
      if (!out[n].valid) continue;
      kept.push(out[n]);
      if (kept.length >= cap) break;
    }
    return kept;
  }
  function findOrderBlocksAll(candles, lastInclusive) {
    var end = clampAsOf(candles, lastInclusive);
    if (end < 6) return [];
    var breaks = findStructureBreaks(candles, end);
    var bos = breaks;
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
          if (isBullCandle(cj)) {
            j -= 1;
            continue;
          }
          break;
        }
        if (isBearCandle(cj)) {
          j -= 1;
          continue;
        }
        break;
      }
      var obI = -1;
      for (var k = j; k >= 0 && k >= j - 3; k--) {
        if (kind === "bull" && isBearCandle(candles[k])) {
          obI = k;
          break;
        }
        if (kind === "bear" && isBullCandle(candles[k])) {
          obI = k;
          break;
        }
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
        if (kind === "bull" && cl < bottom) {
          valid = false;
          invalidAt = x;
          break;
        }
        if (kind === "bear" && cl > top) {
          valid = false;
          invalidAt = x;
          break;
        }
      }
      var mitAt = null;
      for (var my = ev.i + 1; my <= end; my++) {
        if (kind === "bull" && Number(candles[my].l) <= top) {
          mitAt = my;
          break;
        }
        if (kind === "bear" && Number(candles[my].h) >= bottom) {
          mitAt = my;
          break;
        }
      }
      out.push({
        mitigatedAt: mitAt,
        i: obI,
        kind,
        top,
        bottom,
        bodyTop,
        bodyBottom,
        bosI: ev.i,
        bosLevel: ev.level,
        valid,
        invalidAt
      });
    }
    out.sort(function(a, b) {
      return b.i - a.i;
    });
    return out;
  }
  function findSweeps(candles, lastInclusive, tol) {
    var end = clampAsOf(candles, lastInclusive);
    var out = [];
    if (end < 5) return out;
    var tolerance = tol == null ? 1e-3 : Number(tol);
    var swings = findSwings(candles, end);
    swings.forEach(function(s, si) {
      var equal = false;
      var level = s.price;
      for (var k = si - 1; k >= 0; k--) {
        var p = swings[k];
        if (p.type !== s.type) continue;
        if (Math.abs(p.price - s.price) <= Math.abs(s.price) * tolerance) {
          equal = true;
          level = s.type === "low" ? Math.min(p.price, s.price) : Math.max(p.price, s.price);
        }
        break;
      }
      for (var j = s.i + 3; j <= end; j++) {
        var c = candles[j];
        var h = Number(c.h), l = Number(c.l), cl = Number(c.c);
        if (s.type === "low") {
          if (cl < level) break;
          if (l < level && cl > level) {
            out.push({ i: j, dir: "up", level, swingI: s.i, equal });
            break;
          }
        } else {
          if (cl > level) break;
          if (h > level && cl < level) {
            out.push({ i: j, dir: "down", level, swingI: s.i, equal });
            break;
          }
        }
      }
    });
    out.sort(function(a, b) {
      return a.i - b.i;
    });
    return out;
  }
  function parts(c) {
    var o = Number(c.o), h = Number(c.h), l = Number(c.l), cl = Number(c.c);
    var range = h - l;
    var body = Math.abs(cl - o);
    return {
      o,
      h,
      l,
      c: cl,
      range,
      body,
      upper: h - Math.max(o, cl),
      lower: Math.min(o, cl) - l
    };
  }
  function isDoji(c) {
    if (!c) return false;
    var p = parts(c);
    return p.range > 0 && p.body <= p.range * 0.1;
  }
  function pinBar(c) {
    if (!c) return null;
    var p = parts(c);
    if (!(p.range > 0) || p.body > p.range / 3) return null;
    if (p.lower >= 2 * p.body && p.lower >= p.range * 0.6 && p.upper <= p.range * 0.25) return "bull";
    if (p.upper >= 2 * p.body && p.upper >= p.range * 0.6 && p.lower <= p.range * 0.25) return "bear";
    return null;
  }
  function engulfing(prev, cur) {
    if (!prev || !cur) return null;
    var a = parts(prev), b = parts(cur);
    if (!(b.body > a.body)) return null;
    if (a.c < a.o && b.c > b.o && b.o <= a.c && b.c >= a.o) return "bull";
    if (a.c > a.o && b.c < b.o && b.o >= a.c && b.c <= a.o) return "bear";
    return null;
  }
  function isInsideBar(prev, cur) {
    if (!prev || !cur) return false;
    return Number(cur.h) < Number(prev.h) && Number(cur.l) > Number(prev.l);
  }
  function candlePatternsAt(candles, i) {
    var out = [];
    var c = candles[i], p = i > 0 ? candles[i - 1] : null;
    if (!c) return out;
    var e = engulfing(p, c);
    if (e) out.push(e === "bull" ? "bullEngulfing" : "bearEngulfing");
    var pb = pinBar(c);
    if (pb) out.push(pb === "bull" ? "bullPin" : "bearPin");
    if (isDoji(c)) out.push("doji");
    if (isInsideBar(p, c)) out.push("insideBar");
    return out;
  }
  function fvgFillIndex(candles, fvg, asOf) {
    if (!fvg || !candles) return null;
    var end = clampAsOf(candles, asOf);
    for (var i = fvg.c3 + 1; i <= end; i++) {
      var h = Number(candles[i].h), l = Number(candles[i].l);
      if (l <= Number(fvg.bottom) && h >= Number(fvg.top)) return i;
    }
    return null;
  }
  function sdKind(c) {
    var p = parts(c);
    if (!(p.range > 0) || !isFinite(p.body)) return "base";
    if (p.body <= p.range * 0.5) return "base";
    return p.c > p.o ? "up" : "down";
  }
  function findSupplyDemandZones(candles, lastInclusive, opts) {
    var o = opts || {};
    var maxBase = o.maxBase == null ? 3 : o.maxBase;
    var minDep = o.minDeparture == null ? 2 : o.minDeparture;
    var maxLeg = o.maxLegOut == null ? 5 : o.maxLegOut;
    var end = clampAsOf(candles, lastInclusive);
    var out = [];
    if (end < 2) return out;
    var kinds = [];
    for (var k = 0; k <= end; k++) kinds.push(sdKind(candles[k]));
    var swings = findSwings(candles, end);
    for (var s = 1; s <= end; s++) {
      if (kinds[s] !== "base" || kinds[s - 1] === "base") continue;
      var n = 0;
      while (s + n <= end && kinds[s + n] === "base") n += 1;
      var lo = s + n;
      if (lo > end || n > maxBase) continue;
      var dir = kinds[lo];
      var le = lo;
      while (le + 1 <= end && kinds[le + 1] === dir && le + 1 - lo < maxLeg) le += 1;
      var demand = dir === "up";
      var top = -Infinity, bottom = Infinity, i;
      for (i = s; i < lo; i++) {
        var p = parts(candles[i]);
        if (demand) {
          top = Math.max(top, Math.max(p.o, p.c));
          bottom = Math.min(bottom, p.l);
        } else {
          bottom = Math.min(bottom, Math.min(p.o, p.c));
          top = Math.max(top, p.h);
        }
      }
      if (demand) bottom = Math.min(bottom, Number(candles[lo].l));
      else top = Math.max(top, Number(candles[lo].h));
      var height = top - bottom;
      if (!(height > 0)) continue;
      var ext = demand ? -Infinity : Infinity;
      for (i = lo; i <= le; i++) ext = demand ? Math.max(ext, Number(candles[i].h)) : Math.min(ext, Number(candles[i].l));
      var departure = demand ? ext - top : bottom - ext;
      if (!(departure >= minDep * height)) continue;
      var fvg = false;
      for (i = lo - 1; i <= le - 2; i++) {
        var f = fvgAt(candles, i);
        if (f && f.c3 <= end && f.kind === (demand ? "bull" : "bear")) {
          fvg = true;
          break;
        }
      }
      var ref = null;
      for (var w = swings.length - 1; w >= 0; w--) {
        var sw = swings[w];
        if (sw.i < s && sw.i + 2 <= le && sw.type === (demand ? "high" : "low")) {
          ref = sw;
          break;
        }
      }
      var bos = false;
      if (ref) {
        for (i = lo; i <= le; i++) {
          var cl = Number(candles[i].c);
          if (demand ? cl > ref.price : cl < ref.price) {
            bos = true;
            break;
          }
        }
      }
      var touches = 0, firstTouch = null, inside = false, brokenAt = null;
      for (i = le + 1; i <= end; i++) {
        var c = candles[i];
        var hit = demand ? Number(c.l) <= top : Number(c.h) >= bottom;
        if (hit && !inside) {
          touches += 1;
          if (firstTouch === null) firstTouch = i;
        }
        inside = hit;
        if (demand ? Number(c.c) < bottom : Number(c.c) > top) {
          brokenAt = i;
          break;
        }
      }
      var legInUp = kinds[s - 1] === "up";
      var type = demand ? legInUp ? "RBR" : "DBR" : legInUp ? "RBD" : "DBD";
      out.push({
        kind: demand ? "demand" : "supply",
        type,
        legIn: s - 1,
        baseStart: s,
        baseEnd: lo - 1,
        legOutStart: lo,
        legOutEnd: le,
        top,
        bottom,
        height,
        departure,
        fvg,
        bos,
        bosLevel: ref ? ref.price : null,
        touches,
        firstTouch,
        broken: brokenAt !== null,
        brokenAt,
        fresh: touches === 0 && brokenAt === null,
        status: brokenAt !== null ? "broken" : touches === 0 ? "fresh" : touches === 1 ? "tested" : "used"
      });
      s = lo - 1;
    }
    return out;
  }
  function rangeIou(aTop, aBottom, bTop, bBottom) {
    var t1 = Math.max(aTop, aBottom), b1 = Math.min(aTop, aBottom);
    var t2 = Math.max(bTop, bBottom), b2 = Math.min(bTop, bBottom);
    var inter = Math.min(t1, t2) - Math.max(b1, b2);
    var union = Math.max(t1, t2) - Math.min(b1, b2);
    return inter > 0 && union > 0 ? inter / union : 0;
  }
  function compareZone(user, zones, opts) {
    var tol = opts && opts.tol != null ? opts.tol : 0.5;
    var list = (zones || []).filter(function(z) {
      return z && !z.broken;
    });
    if (!user || !isFinite(user.top) || !isFinite(user.bottom) || user.top === user.bottom) return { code: "invalid", zone: null, iou: 0 };
    if (!list.length) return { code: "noZone", zone: null, iou: 0 };
    var uTop = Math.max(user.top, user.bottom), uBot = Math.min(user.top, user.bottom);
    if (isFinite(user.i0) && isFinite(user.i1)) {
      var a = Math.min(user.i0, user.i1) - 3, b = Math.max(user.i0, user.i1) + 3;
      var near = list.filter(function(z) {
        return z.baseEnd >= a && z.baseStart <= b;
      });
      if (near.length) list = near;
    }
    var best = null, bestIou = -1;
    list.forEach(function(z) {
      var v = rangeIou(uTop, uBot, z.top, z.bottom);
      var d = Math.abs((uTop + uBot) / 2 - (z.top + z.bottom) / 2);
      if (v > bestIou || v === bestIou && best && d < Math.abs((uTop + uBot) / 2 - (best.top + best.bottom) / 2)) {
        best = z;
        bestIou = v;
      }
    });
    var uH = uTop - uBot, zH = best.top - best.bottom;
    var code;
    if (bestIou >= tol) code = "match";
    else if (uTop >= best.top && uBot <= best.bottom && uH > 2 * zH) code = "tooWide";
    else if (best.top >= uTop && best.bottom <= uBot && uH < 0.5 * zH) code = "tooNarrow";
    else if (bestIou > 0) code = "offset";
    else code = "miss";
    return { code, zone: best, iou: bestIou };
  }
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
      trend,
      breaks,
      openFvgs,
      orderBlocks
    };
  }
  var api = {
    clampAsOf,
    sliceTo,
    isSwingHigh,
    isSwingLow,
    findSwings,
    labelSwings,
    inferTrend,
    isWickOnlyBreak,
    findStructureBreaks,
    fvgAt,
    isFvgFilled,
    findOpenFvgs,
    findOrderBlocks,
    findOrderBlocksAll,
    analyze,
    findSweeps,
    isDoji,
    pinBar,
    engulfing,
    isInsideBar,
    candlePatternsAt,
    fvgFillIndex,
    sdKind,
    findSupplyDemandZones,
    rangeIou,
    compareZone
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LearnMath = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
