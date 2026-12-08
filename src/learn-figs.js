/**
 * Learn diagrams built from candle data ({o,h,l,c}) with ONE drawing function.
 * All marks (BOS, CHoCH, FVG, OB, sweep, swing labels) come from the same
 * LearnMath detection functions the Practice overlay uses – so every picture
 * shows exactly what the overlay would detect on these candles.
 * Colour rule (same as the live chart): Close > Open = green, Close < Open = red.
 */
(function (root) {
  "use strict";

  var LM = root.LearnMath || (typeof require === "function" ? require("./learn-math.js") : null);

  var GREEN = "#22C55E", RED = "#EF4444", GRAY = "#94A3B8", DOJI = "#CBD5E1";
  var AMBER = "#F59E0B", VIOLET = "#A78BFA", BLUE = "#3B82F6", ORANGE = "#F97316";
  var W = 280, H = 140;

  function K(o, h, l, c) { return { o: o, h: h, l: l, c: c }; }

  /* ───────────────────────── candle data (Long versions) ───────────────────────── */
  var DATA = {
    // 4.2 BOS: swing high (2/2) at #2 = 108, green #6 closes its BODY above 108
    bos: [K(100, 102, 99, 101.5), K(101.5, 104, 101, 103.5), K(103.5, 108, 103, 104.5), K(104.5, 105.5, 100.5, 101),
      K(101, 103, 99.5, 102.5), K(102.5, 106, 101.5, 105.5), K(105.5, 111, 105, 110.5), K(110.5, 112, 109, 111.5)],
    // Counter-example: wick above 108, close below → NOT a BOS
    noBos: [K(100, 102, 99, 101.5), K(101.5, 104, 101, 103.5), K(103.5, 108, 103, 104.5), K(104.5, 105.5, 100.5, 101),
      K(101, 103, 99.5, 102.5), K(102.5, 106, 101.5, 105.5), K(105.5, 110, 105, 107.5), K(107.5, 108.5, 104, 105)],
    // 4.3 CHoCH up: LH (108) + LL (101), then a close above the last LH
    choch: [K(106, 107.5, 105.5, 107), K(107, 108.5, 106.5, 108), K(108, 110, 106, 106.5), K(106.5, 107, 104.8, 105.2),
      K(105.2, 106, 104, 105.6), K(105.6, 107, 105, 106.8), K(106.8, 108, 106, 106.3), K(106.3, 106.6, 103.5, 103.8),
      K(103.8, 104.2, 101, 101.8), K(101.8, 103.5, 101.5, 103.2), K(103.2, 105.5, 102.8, 105.2), K(105.2, 109.5, 104.8, 109),
      K(109, 110.5, 108.5, 110)],
    // 4.1 Swings: HH / HL
    swings: [K(100, 101, 99.5, 100.8), K(100.8, 102.5, 100.4, 102.2), K(102.2, 104, 101.8, 102.6), K(102.6, 103, 101, 101.4),
      K(101.4, 102, 100.5, 101.8), K(101.8, 104.5, 101.6, 104.2), K(104.2, 106.5, 103.9, 105.6), K(105.6, 106, 103.6, 103.9),
      K(103.9, 104.4, 102.8, 104.1), K(104.1, 107, 103.8, 106.7), K(106.7, 108.8, 106.3, 108.4), K(108.4, 108.5, 107, 107.4),
      K(107.4, 107.8, 106.4, 107.6)],
    // 4.4 Sweep: swing low 100, wick to 99, close back above
    liq: [K(104, 104.5, 102, 102.5), K(102.5, 103, 101, 101.5), K(101.5, 102.5, 100, 102), K(102, 104, 101.5, 103.5),
      K(103.5, 105, 103, 104.5), K(104.5, 105, 102.5, 103), K(103, 103.5, 101.2, 101.6), K(101.6, 102.8, 99, 102.4),
      K(102.4, 104.5, 102, 104)],
    // 4.6 FVG: c1 #1 (High 102), c2 #2, c3 #3 (Low 104) → zone 102–104
    fvg: [K(100, 101, 99, 100.5), K(100.5, 102, 100, 101.5), K(101.5, 107, 101, 106.5), K(106.5, 108, 104, 107.5),
      K(107.5, 108.5, 105.5, 106)],
    // 4.7 Order Block: red #4 = OB, green impulse #5–#7 with FVG and BOS over 106
    ob: [K(103, 104, 102, 103.5), K(103.5, 105.5, 103, 105), K(105, 106, 104, 104.5), K(104.5, 105, 102.5, 103),
      K(103, 103.5, 101, 101.5), K(101.5, 104.5, 101.2, 104.2), K(104.2, 108, 103.4, 107.6), K(107.6, 110, 107, 109.5)],
    // 4.9 Flow: downtrend → 1 sweep → 2 CHoCH → 3 retest into FVG → 4 stop below sweep low
    flow: [K(106, 107.5, 105.5, 107), K(107, 108.5, 106.5, 108), K(108, 110, 106, 106.5), K(106.5, 107, 104.8, 105.2),
      K(105.2, 106, 104, 105.6), K(105.6, 107, 105, 106.8), K(106.8, 108, 106, 106.3), K(106.3, 106.6, 103.5, 103.8),
      K(103.8, 104.2, 101, 101.8), K(101.8, 103.6, 101.5, 103.3), K(103.3, 104.8, 102.9, 104), K(104, 104.3, 102.2, 102.5),
      K(102.5, 103, 100.2, 102.6), K(102.6, 105.6, 102.4, 105.4), K(105.4, 107.2, 104.6, 106.9), K(106.9, 107.3, 105.6, 105.9),
      K(105.9, 106.2, 103.8, 105), K(105, 107.5, 104.8, 107.2)],
    // 2.1 single candle
    candle: [K(101, 106, 99, 104.5)],
    // 2.3 patterns – the LAST candle is the pattern candle
    bullEngulfing: [K(104, 104.4, 102.8, 103.1), K(102.5, 103, 101.4, 101.6), K(101.4, 103.6, 101, 103.3)],
    bullPin: [K(105, 105.3, 103.6, 103.9), K(103.9, 104.2, 102.6, 102.9), K(103.3, 104, 100, 103.8)],
    doji: [K(100.2, 101, 99.8, 100.9), K(101, 102.5, 100.5, 102.2), K(102, 103.2, 100.9, 102.05)],
    insideBar: [K(100.5, 101, 99.8, 100.2), K(100, 104.5, 99.5, 104), K(103.8, 104.2, 102.6, 103.1)]
  };
  DATA.disp = DATA.ob;

  /** Short version = mirror image (prices flipped, so green ↔ red automatically). */
  function mirror(arr) {
    var hi = -Infinity, lo = Infinity;
    arr.forEach(function (c) { hi = Math.max(hi, c.h); lo = Math.min(lo, c.l); });
    var P = hi + lo;
    function r(x) { return Math.round(x * 1000) / 1000; }
    return arr.map(function (c) { return K(r(P - c.o), r(P - c.l), r(P - c.h), r(P - c.c)); });
  }

  function candles(name, side) {
    var base = DATA[name];
    if (!base) return null;
    return side === "short" ? mirror(base) : base.map(function (c) { return K(c.o, c.h, c.l, c.c); });
  }

  /* ───────────────────────── analysis via LearnMath ───────────────────────── */
  function analyzeFig(name, side) {
    var cs = candles(name, side);
    if (!cs || !LM) return null;
    var last = cs.length - 1;
    var out = { candles: cs, name: name, side: side || "long" };
    out.swings = LM.labelSwings(LM.findSwings(cs, last));
    out.breaks = LM.findStructureBreaks(cs, last);
    out.fvgs = LM.findOpenFvgs(cs, last, 5);
    out.orderBlocks = LM.findOrderBlocks(cs, last, 3);
    out.sweeps = LM.findSweeps(cs, last);
    out.patterns = LM.candlePatternsAt(cs, last);
    if (name === "noBos") {
      // level = the confirmed swing high/low that the wick pokes through
      var sw = out.swings.filter(function (s) { return s.type === (side === "short" ? "low" : "high"); })[0];
      out.wickOnly = sw ? { i: 6, level: sw.price, swingI: sw.i,
        ok: LM.isWickOnlyBreak(cs[6], sw.price, side === "short" ? "down" : "up") } : null;
    }
    if (name === "flow") {
      var dirUp = side !== "short";
      var sweep = out.sweeps.filter(function (s) { return s.dir === (dirUp ? "up" : "down"); })[0] || null;
      var ch = out.breaks.filter(function (e) { return e.type === "CHoCH" && e.dir === (dirUp ? "up" : "down") && sweep && e.i > sweep.i; })[0] || null;
      var zone = ch ? LM.findOpenFvgs(cs, last, 5).filter(function (f) { return f.c1 >= sweep.i; })[0] : null;
      var retest = null;
      if (zone) {
        for (var i = zone.c3 + 1; i <= last; i++) {
          if (dirUp ? cs[i].l <= zone.top : cs[i].h >= zone.bottom) { retest = i; break; }
        }
      }
      var stop = sweep ? (dirUp ? cs[sweep.i].l : cs[sweep.i].h) : null;
      out.flow = { sweep: sweep, choch: ch, zone: zone, retest: retest, stopI: sweep ? sweep.i : null, stop: stop };
    }
    return out;
  }

  /* ───────────────────────── drawing ───────────────────────── */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function n1(x) { return Math.round(x * 10) / 10; }

  /** Scale: prices → y (higher price = higher on screen), index → x. */
  function scale(cs, extra) {
    var hi = -Infinity, lo = Infinity;
    cs.forEach(function (c) { hi = Math.max(hi, c.h); lo = Math.min(lo, c.l); });
    (extra || []).forEach(function (p) { if (isFinite(p)) { hi = Math.max(hi, p); lo = Math.min(lo, p); } });
    var pad = (hi - lo) * 0.12 || 1;
    hi += pad; lo -= pad;
    var top = 14, bottom = H - 12;
    var n = cs.length;
    var step = Math.min(30, (W - 70) / Math.max(1, n));
    var x0 = (W - 50 - step * n) / 2 + step / 2 + 6;
    return {
      y: function (p) { return n1(bottom - (p - lo) / (hi - lo) * (bottom - top)); },
      x: function (i) { return n1(x0 + i * step); },
      w: Math.max(4, Math.min(14, step * 0.62)),
      step: step,
      right: W - 8
    };
  }

  function candleColor(c) {
    if (c.c > c.o) return GREEN;
    if (c.c < c.o) return RED;
    return DOJI;
  }

  /** THE single candle drawing function. */
  function drawCandles(cs, sc, opts) {
    var o = opts || {};
    var s = "";
    cs.forEach(function (c, i) {
      var col = (o.gray && o.gray.indexOf(i) >= 0) ? GRAY : candleColor(c);
      var x = sc.x(i), w = sc.w;
      var yTop = sc.y(Math.max(c.o, c.c)), yBot = sc.y(Math.min(c.o, c.c));
      s += '<line x1="' + x + '" y1="' + sc.y(c.h) + '" x2="' + x + '" y2="' + sc.y(c.l) + '" stroke="' + col + '" stroke-width="1.5" stroke-linecap="round"/>';
      s += '<rect x="' + n1(x - w / 2) + '" y="' + yTop + '" width="' + w + '" height="' + Math.max(1.5, n1(yBot - yTop)) + '" fill="' + col + '" rx="1"' +
        ' data-i="' + i + '" data-dir="' + (c.c > c.o ? "up" : c.c < c.o ? "down" : "flat") + '"/>';
    });
    return s;
  }

  function text(x, y, str, col, size, anchor) {
    return '<text x="' + n1(x) + '" y="' + n1(y) + '" fill="' + col + '" font-size="' + (size || 10) + '" font-weight="600"' +
      (anchor ? ' text-anchor="' + anchor + '"' : "") + ' font-family="ui-sans-serif,system-ui,sans-serif">' + esc(str) + "</text>";
  }
  function hline(x1, x2, y, col, dash) {
    return '<line x1="' + n1(x1) + '" y1="' + y + '" x2="' + n1(x2) + '" y2="' + y + '" stroke="' + col + '" stroke-width="1.3"' +
      (dash ? ' stroke-dasharray="4 3"' : "") + "/>";
  }
  function box(x1, x2, yA, yB, fill, stroke) {
    var y = Math.min(yA, yB), h = Math.max(2, Math.abs(yB - yA));
    return '<rect x="' + n1(x1) + '" y="' + n1(y) + '" width="' + n1(Math.max(2, x2 - x1)) + '" height="' + n1(h) + '" fill="' + fill + '" stroke="' + stroke + '"/>';
  }
  function badge(x, y, num, col) {
    return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="7" fill="' + col + '"/>' +
      text(x, y + 3.5, String(num), "#0B1220", 10, "middle");
  }

  function frame(inner, aria) {
    return '<svg class="lf-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(aria || "") +
      '" direction="ltr" style="direction:ltr"><rect width="' + W + '" height="' + H + '" fill="#0B1220" rx="6"/>' + inner + "</svg>";
  }

  /**
   * Render a figure. opts: { bare: bool (no marks), labels: {noBos:"…"}, aria, letters: {...} }
   */
  function render(name, side, opts) {
    var o = opts || {};
    var an = analyzeFig(name, side);
    if (!an) return null;
    var cs = an.candles;
    var extra = [];
    if (an.flow && an.flow.stop != null) extra.push(an.flow.stop + (side === "short" ? 0.6 : -0.6));
    var sc = scale(cs, extra);
    var last = cs.length - 1;
    var lab = o.labels || {};
    var under = "", over = "";
    var bare = !!o.bare;

    if (!bare) {
      if (name === "fvg" || name === "ob" || name === "disp" || name === "flow") {
        an.fvgs.forEach(function (f) {
          var bull = f.kind === "bull";
          under += box(sc.x(f.c1) - sc.w / 2, sc.right - 4, sc.y(f.top), sc.y(f.bottom),
            bull ? "rgba(34,197,94,.20)" : "rgba(239,68,68,.20)", bull ? "rgba(34,197,94,.7)" : "rgba(239,68,68,.7)");
          over += text(sc.right - 6, Math.min(sc.y(f.top), sc.y(f.bottom)) - 3, "FVG", bull ? "#86EFAC" : "#FCA5A5", 10, "end");
          if (name === "fvg") {
            ["c1", "c2", "c3"].forEach(function (k) {
              var c = cs[f[k]];
              over += text(sc.x(f[k]), bull ? sc.y(c.l) + 12 : sc.y(c.h) - 5, k, "#93A2C0", 9, "middle");
            });
          }
        });
      }
      if (name === "ob") {
        an.orderBlocks.forEach(function (b) {
          var bull = b.kind === "bull";
          under += box(sc.x(b.i) - sc.w / 2 - 2, sc.right - 4, sc.y(b.top), sc.y(b.bottom),
            bull ? "rgba(59,130,246,.18)" : "rgba(249,115,22,.18)", bull ? BLUE : ORANGE);
          over += text(sc.x(b.i) - sc.w / 2 - 2, bull ? sc.y(b.bottom) + 11 : sc.y(b.top) - 4, "OB", bull ? "#93C5FD" : "#FDBA74", 10);
        });
      }
      if (name === "bos" || name === "choch" || name === "ob" || name === "flow") {
        an.breaks.forEach(function (e) {
          if (name === "flow" && e.type !== "CHoCH") return;
          var col = e.type === "BOS" ? AMBER : VIOLET;
          var y = sc.y(e.level);
          over += hline(sc.x(e.swingI), sc.x(e.i) + sc.w, y, col, true);
          var up = e.dir === "up";
          if (name !== "flow") over += text((sc.x(e.swingI) + sc.x(e.i)) / 2, up ? y - 4 : y + 11, e.type, col, 10, "middle");
        });
      }
      if (name === "swings" || name === "choch") {
        an.swings.forEach(function (s) {
          if (!s.ref) return; // first swing of a type has no reference → no label
          var hi = s.type === "high";
          over += text(sc.x(s.i), hi ? sc.y(s.price) - 5 : sc.y(s.price) + 12, s.label, hi ? "#93C5FD" : "#FCA5A5", 9, "middle");
        });
      }
      if (name === "liq") {
        an.sweeps.forEach(function (s) {
          var y = sc.y(s.level);
          over += hline(sc.x(s.swingI) - sc.w, sc.x(s.i) + sc.w, y, "#FCA5A5", true);
          var c = cs[s.i];
          over += '<circle cx="' + sc.x(s.i) + '" cy="' + sc.y(s.dir === "up" ? c.l : c.h) + '" r="5" fill="none" stroke="#FCA5A5"/>';
          over += text(sc.x(s.i) + 10, s.dir === "up" ? y + 13 : y - 5, "Sweep", "#FCA5A5", 10);
        });
      }
      if (name === "noBos" && an.wickOnly) {
        var y0 = sc.y(an.wickOnly.level);
        over += hline(sc.x(an.wickOnly.swingI), sc.x(an.wickOnly.i) + sc.w + 4, y0, GRAY, true);
        over += text(sc.x(an.wickOnly.i) + sc.w, side === "short" ? y0 + 12 : y0 - 5, lab.noBos || "No BOS", "#CBD5E1", 10, "end");
      }
      if (name === "flow" && an.flow) {
        var F = an.flow, upF = side !== "short";
        if (F.sweep) {
          var ys = sc.y(F.sweep.level);
          over += hline(sc.x(F.sweep.swingI) - sc.w, sc.x(F.sweep.i) + sc.w, ys, "#FCA5A5", true);
          over += badge(sc.x(F.sweep.i) - 11, upF ? sc.y(cs[F.sweep.i].l) : sc.y(cs[F.sweep.i].h), 1, "#FCA5A5");
        }
        if (F.choch) over += badge(sc.x(F.choch.i), upF ? sc.y(cs[F.choch.i].h) - 10 : sc.y(cs[F.choch.i].l) + 10, 2, VIOLET);
        if (F.retest != null) over += badge(sc.x(F.retest), upF ? sc.y(cs[F.retest].l) + 10 : sc.y(cs[F.retest].h) - 10, 3, "#86EFAC");
        if (F.stop != null) {
          var yst = sc.y(F.stop + (upF ? -0.35 : 0.35));
          var ystop = upF ? yst + 6 : yst - 6;
          over += hline(sc.x(F.stopI) - sc.w, sc.right - 20, ystop, RED, false);
          over += badge(sc.right - 12, ystop, 4, RED);
          over += text(sc.right - 22, upF ? ystop + 11 : ystop - 4, "SL", "#FCA5A5", 9, "end");
        }
      }
      if (name === "candle") {
        var c0 = cs[0], xL = sc.x(0) + sc.w / 2 + 6;
        over += text(xL, sc.y(c0.h) + 3, "H", "#C5D0E6", 10);
        over += text(xL, sc.y(c0.l) + 3, "L", "#C5D0E6", 10);
        var hiBody = Math.max(c0.o, c0.c), loBody = Math.min(c0.o, c0.c);
        over += text(xL + 14, sc.y(hiBody) + 3, c0.c > c0.o ? "C" : "O", "#C5D0E6", 10);
        over += text(xL + 14, sc.y(loBody) + 3, c0.c > c0.o ? "O" : "C", "#C5D0E6", 10);
      }
    }
    if (o.letters) {
      // letters: [{ i, price, t }] → small marker letters for image questions
      o.letters.forEach(function (L) {
        over += '<circle cx="' + sc.x(L.i) + '" cy="' + sc.y(L.price) + '" r="2.5" fill="#E6ECF7"/>' +
          text(sc.x(L.i) + (L.dx || 8), sc.y(L.price) + 3.5, L.t, "#FDE68A", 11);
      });
    }
    var gray = name === "noBos" && an.wickOnly ? [an.wickOnly.i] : [];
    return frame(under + drawCandles(cs, sc, { gray: gray }) + over, o.aria || "");
  }

  var api = {
    DATA: DATA,
    names: Object.keys(DATA),
    candles: candles,
    mirror: mirror,
    analyzeFig: analyzeFig,
    candleColor: candleColor,
    drawCandles: drawCandles,
    scale: scale,
    render: render,
    frame: frame,
    esc: esc,
    text: text,
    hline: hline,
    box: box,
    colors: { GREEN: GREEN, RED: RED, GRAY: GRAY, AMBER: AMBER, VIOLET: VIOLET, BLUE: BLUE, ORANGE: ORANGE }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LearnFigs = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
