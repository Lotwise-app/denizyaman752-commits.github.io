/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  if (typeof chart === "undefined" || typeof LotwisePro === "undefined" || typeof LotwiseProMath === "undefined") return;
  var P = LotwisePro, M = LotwiseProMath, t = P.t;
  var COLORS = ["#F59E0B", "#3B82F6", "#22C55E", "#EF4444", "#E6ECF7", "#A78BFA"];
  var IND = [
    { id: "ema20", label: "EMA 20", color: "#F59E0B" },
    { id: "ema50", label: "EMA 50", color: "#3B82F6" },
    { id: "ema200", label: "EMA 200", color: "#A78BFA" },
    { id: "vwap", label: "VWAP", color: "#22D3EE" },
    { id: "rsi", label: "RSI 14", color: "#FCA5A5" },
    { id: "atr", label: "ATR 14", color: "#FDE68A" }
  ];
  var TOOLS = [
    { id: "move", icon: "\u2196", key: "c_move" },
    { id: "hline", icon: "\u2015", key: "c_hline" },
    { id: "trend", icon: "\u2571", key: "c_trend" },
    { id: "rect", icon: "\u25AD", key: "c_rect" },
    { id: "fib", icon: "Fib", key: "c_fib" },
    { id: "text", icon: "T", key: "c_text" }
  ];
  function ls(k, def) {
    try {
      var v = JSON.parse(localStorage.getItem(k));
      return v == null ? def : v;
    } catch (e) {
      return def;
    }
  }
  function lsSet(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {
    }
  }
  var S = {
    tool: null,
    color: COLORS[0],
    drawings: [],
    key: null,
    sel: null,
    first: null,
    hoverPt: null,
    moving: null,
    slDrag: null,
    pendingStops: null,
    ind: ls("lw_chart_ind", {}),
    tf2: ls("lw_chart_tf2", "")
  };
  if (typeof S.ind !== "object" || !S.ind) S.ind = {};
  var uid = 0;
  function newId() {
    uid += 1;
    return Date.now().toString(36) + "-" + uid;
  }
  function meta() {
    if (typeof mode !== "undefined" && mode === "replay" && typeof replayMeta !== "undefined" && replayMeta) return replayMeta;
    return { ex: $("#ex").value, base: base(), tf: tf() };
  }
  function drawKey() {
    var m = meta();
    return "lw_draw_" + m.ex + "_" + m.base + "_" + m.tf;
  }
  function validDrawing(d) {
    return d && typeof d === "object" && /^(hline|trend|rect|fib|text)$/.test(d.type) && d.a && isFinite(d.a.p) && isFinite(d.a.t) && (d.type === "hline" || d.type === "text" || d.b && isFinite(d.b.p) && isFinite(d.b.t));
  }
  function ensureLoaded() {
    var k = drawKey();
    if (k === S.key) return;
    S.key = k;
    var arr = ls(k, []);
    S.drawings = Array.isArray(arr) ? arr.filter(validDrawing) : [];
    S.sel = null;
    S.first = null;
    S.moving = null;
    updateUi();
  }
  function persist() {
    if (S.key) lsSet(S.key, S.drawings);
  }
  function byId(id) {
    for (var i = 0; i < S.drawings.length; i++) if (S.drawings[i].id === id) return S.drawings[i];
    return null;
  }
  function tfNow() {
    return chart.tf || 6e4;
  }
  function idxOfT(tm) {
    var d = chart.data, n = d.length, ms = tfNow();
    if (!n) return null;
    if (tm >= d[n - 1].t) return n - 1 + (tm - d[n - 1].t) / ms;
    if (tm <= d[0].t) return (tm - d[0].t) / ms;
    var lo = 0, hi = n - 1;
    while (hi - lo > 1) {
      var mid = lo + hi >> 1;
      if (d[mid].t <= tm) lo = mid;
      else hi = mid;
    }
    return lo + (tm - d[lo].t) / Math.max(1, d[hi].t - d[lo].t);
  }
  function X(tm, g) {
    var i = idxOfT(tm);
    return i == null ? 0 : g.xOf(i);
  }
  function Y(p, g) {
    return g.y(p);
  }
  function tOfX(x, g) {
    var d = chart.data, n = d.length, ms = tfNow();
    var i = n - 1 - chart.offset - (g.pw - chart.rightPad() - x) / chart.bw;
    if (i >= n - 1) return Math.round(d[n - 1].t + (i - (n - 1)) * ms);
    if (i <= 0) return Math.round(d[0].t + i * ms);
    var k = Math.floor(i);
    return Math.round(d[k].t + (i - k) * (d[k + 1].t - d[k].t));
  }
  function pOfY(yy, g) {
    return g.hi - (yy - g.top) / g.h * (g.hi - g.lo);
  }
  function fmtP(p) {
    var dec = typeof pd === "function" ? pd() : 2;
    return Number(p).toFixed(Math.max(0, Math.min(8, dec)));
  }
  function distSeg(px, py, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy;
    var u = L ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / L)) : 0;
    var cx = x1 + u * dx, cy = y1 + u * dy;
    return Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy));
  }
  function hitDrawing(p, g, tol) {
    for (var i = S.drawings.length - 1; i >= 0; i--) {
      var d = S.drawings[i], ya = Y(d.a.p, g), xa = X(d.a.t, g);
      if (d.type === "hline" && Math.abs(p.y - ya) <= tol) return d;
      if (d.type === "text") {
        if (p.x >= xa - 4 && p.x <= xa + 8 + 7 * String(d.text || "").length && Math.abs(p.y - ya) <= tol + 6) return d;
        continue;
      }
      if (!d.b) continue;
      var xb = X(d.b.t, g), yb = Y(d.b.p, g);
      if (d.type === "trend" && distSeg(p.x, p.y, xa, ya, xb, yb) <= tol) return d;
      if (d.type === "rect") {
        var x1 = Math.min(xa, xb), x2 = Math.max(xa, xb), y1 = Math.min(ya, yb), y2 = Math.max(ya, yb);
        if (p.x >= x1 - tol && p.x <= x2 + tol && p.y >= y1 - tol && p.y <= y2 + tol) return d;
      }
      if (d.type === "fib") {
        var fx1 = Math.min(xa, xb), fx2 = Math.max(xa, xb, fx1 + 60);
        if (p.x < fx1 - tol || p.x > fx2 + tol) continue;
        var lv = M.fibLevels(d.b.p, d.a.p);
        for (var k = 0; k < lv.length; k++) if (Math.abs(p.y - Y(lv[k].price, g)) <= tol) return d;
      }
    }
    return null;
  }
  function stopLines() {
    return (chart.lines || []).filter(function(l) {
      return (l.label === "SL" || l.label === "TP") && !(l.dash && l.dash[0] === 2);
    });
  }
  function hitStop(p, g, tol) {
    var best = null, bd = tol + 1;
    stopLines().forEach(function(l) {
      var dy = Math.abs(p.y - Y(l.price, g));
      if (dy <= tol && dy < bd) {
        best = l;
        bd = dy;
      }
    });
    return best;
  }
  function drawOne(g, geo, d, selected, preview) {
    var col = d.color || S.color;
    g.save();
    g.strokeStyle = col;
    g.fillStyle = col;
    g.lineWidth = selected ? 2.2 : 1.4;
    if (preview) g.setLineDash([5, 4]);
    var xa = X(d.a.t, geo), ya = Y(d.a.p, geo);
    if (d.type === "hline") {
      g.beginPath();
      g.moveTo(0, Math.round(ya) + 0.5);
      g.lineTo(geo.pw, Math.round(ya) + 0.5);
      g.stroke();
      g.font = "10px ui-monospace,Menlo,monospace";
      g.textAlign = "left";
      g.fillText(fmtP(d.a.p), 4, ya - 7);
    } else if (d.type === "text") {
      g.font = "12px Inter,system-ui,sans-serif";
      g.textAlign = "left";
      g.fillText(String(d.text || ""), xa, ya);
      if (selected) {
        var w = g.measureText(String(d.text || "")).width;
        g.strokeRect(xa - 3, ya - 9, w + 6, 18);
      }
    } else if (d.b) {
      var xb = X(d.b.t, geo), yb = Y(d.b.p, geo);
      if (d.type === "trend") {
        g.beginPath();
        g.moveTo(xa, ya);
        g.lineTo(xb, yb);
        g.stroke();
      } else if (d.type === "rect") {
        g.globalAlpha = 0.14;
        g.fillRect(Math.min(xa, xb), Math.min(ya, yb), Math.abs(xb - xa), Math.abs(yb - ya));
        g.globalAlpha = 1;
        g.strokeRect(Math.min(xa, xb), Math.min(ya, yb), Math.abs(xb - xa), Math.abs(yb - ya));
      } else if (d.type === "fib") {
        var x1 = Math.min(xa, xb), x2 = Math.max(xa, xb, x1 + 60);
        g.font = "10px ui-monospace,Menlo,monospace";
        g.textAlign = "left";
        M.fibLevels(d.b.p, d.a.p).forEach(function(lv) {
          var yy = Math.round(Y(lv.price, geo)) + 0.5;
          g.globalAlpha = lv.ratio === 0 || lv.ratio === 1 ? 1 : 0.8;
          g.beginPath();
          g.moveTo(x1, yy);
          g.lineTo(x2, yy);
          g.stroke();
          g.fillText(String(lv.ratio) + " \xB7 " + fmtP(lv.price), x1 + 3, yy - 5);
        });
        g.globalAlpha = 1;
        g.setLineDash([2, 3]);
        g.beginPath();
        g.moveTo(xa, ya);
        g.lineTo(xb, yb);
        g.stroke();
      }
      if (selected) [[xa, ya], [xb, yb]].forEach(function(q) {
        g.fillRect(q[0] - 3, q[1] - 3, 6, 6);
      });
    }
    if (selected && d.type === "hline") g.fillRect(geo.pw / 2 - 3, ya - 3, 6, 6);
    g.restore();
  }
  function seriesLine(g, geo, vals, color, dash) {
    g.save();
    g.strokeStyle = color;
    g.lineWidth = 1.3;
    if (dash) g.setLineDash(dash);
    g.beginPath();
    var started = false;
    for (var i = geo.first; i <= Math.min(geo.n - 1, geo.last); i++) {
      var v = vals[i];
      if (v == null || !isFinite(v)) {
        started = false;
        continue;
      }
      var x = geo.xOf(i), yy = geo.y(v);
      if (!started) {
        g.moveTo(x, yy);
        started = true;
      } else g.lineTo(x, yy);
    }
    g.stroke();
    g.restore();
  }
  function strip(g, geo, vals, y0, hgt, color, label, fixed) {
    var lo = Infinity, hi = -Infinity, i;
    for (i = geo.first; i <= Math.min(geo.n - 1, geo.last); i++) {
      var v = vals[i];
      if (v != null && isFinite(v)) {
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
    }
    if (fixed) {
      lo = fixed[0];
      hi = fixed[1];
    }
    if (!isFinite(lo) || hi <= lo) {
      hi = (isFinite(hi) ? hi : 1) + 1;
      lo = (isFinite(lo) ? lo : 0) - 1;
    }
    g.save();
    g.fillStyle = "rgba(16,20,18,.88)";
    g.fillRect(0, y0, geo.pw, hgt);
    g.strokeStyle = "#2A3630";
    g.beginPath();
    g.moveTo(0, y0 + 0.5);
    g.lineTo(geo.pw, y0 + 0.5);
    g.stroke();
    var yv = function(v2) {
      return y0 + 3 + (hi - v2) / (hi - lo) * (hgt - 6);
    };
    if (fixed) {
      g.setLineDash([3, 3]);
      g.strokeStyle = "rgba(161,170,163,.45)";
      [30, 70].forEach(function(lv) {
        var yy = Math.round(yv(lv)) + 0.5;
        g.beginPath();
        g.moveTo(0, yy);
        g.lineTo(geo.pw, yy);
        g.stroke();
      });
      g.setLineDash([]);
    }
    g.strokeStyle = color;
    g.lineWidth = 1.2;
    g.beginPath();
    var started = false;
    for (i = geo.first; i <= Math.min(geo.n - 1, geo.last); i++) {
      var w = vals[i];
      if (w == null || !isFinite(w)) {
        started = false;
        continue;
      }
      var x = geo.xOf(i), yy2 = yv(w);
      if (!started) {
        g.moveTo(x, yy2);
        started = true;
      } else g.lineTo(x, yy2);
    }
    g.stroke();
    g.fillStyle = color;
    g.font = "10px ui-monospace,Menlo,monospace";
    g.textAlign = "left";
    g.fillText(label, 4, y0 + 9);
    g.restore();
  }
  var indCache = { key: "", vals: {} };
  function indicatorValues() {
    var d = chart.data, n = d.length;
    var key = n + ":" + (n ? d[0].t + ":" + d[n - 1].t + ":" + d[n - 1].c + ":" + d[n - 1].h + ":" + d[n - 1].l : "");
    if (key === indCache.key) return indCache.vals;
    var closes = d.map(function(c) {
      return Number(c.c);
    });
    var v = {};
    if (S.ind.ema20) v.ema20 = M.ema(closes, 20);
    if (S.ind.ema50) v.ema50 = M.ema(closes, 50);
    if (S.ind.ema200) v.ema200 = M.ema(closes, 200);
    if (S.ind.vwap) v.vwap = M.vwap(d);
    if (S.ind.rsi) v.rsi = M.rsi(closes, 14);
    if (S.ind.atr) v.atr = M.atrSeries(d, 14);
    indCache = { key: key + JSON.stringify(S.ind), vals: v };
    indCache.key = key;
    return v;
  }
  chart.afterDraw = function(g, geo) {
    ensureLoaded();
    var extra = [];
    var anyInd = IND.some(function(x) {
      return S.ind[x.id];
    });
    var vals = anyInd ? indicatorValues() : {};
    g.save();
    g.beginPath();
    g.rect(0, 0, geo.pw, geo.ph);
    g.clip();
    ["ema20", "ema50", "ema200"].forEach(function(id) {
      if (vals[id]) seriesLine(g, geo, vals[id], IND.filter(function(x) {
        return x.id === id;
      })[0].color);
    });
    if (vals.vwap) seriesLine(g, geo, vals.vwap, "#22D3EE", [6, 3]);
    S.drawings.forEach(function(d) {
      drawOne(g, geo, d, d.id === S.sel, false);
    });
    if (S.first && S.hoverPt && (S.tool === "trend" || S.tool === "rect" || S.tool === "fib")) {
      drawOne(g, geo, { type: S.tool, a: S.first, b: { t: tOfX(S.hoverPt.x, geo), p: pOfY(S.hoverPt.y, geo) }, color: S.color }, false, true);
    }
    var pend = [];
    if (S.slDrag) pend.push({ label: S.slDrag.label, price: S.slDrag.price });
    if (S.pendingStops) ["SL", "TP"].forEach(function(k) {
      if (S.pendingStops[k] != null && !(S.slDrag && S.slDrag.label === k)) pend.push({ label: k, price: S.pendingStops[k] });
    });
    pend.forEach(function(q) {
      var yy = Math.round(geo.y(q.price)) + 0.5;
      g.save();
      g.strokeStyle = q.label === "SL" ? "#FCA5A5" : "#7FE0B0";
      g.setLineDash([8, 4]);
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(0, yy);
      g.lineTo(geo.pw, yy);
      g.stroke();
      g.fillStyle = g.strokeStyle;
      g.font = "11px ui-monospace,Menlo,monospace";
      g.textAlign = "left";
      g.fillText(q.label + " \u2192 " + fmtP(q.price), 6, yy - 8);
      g.restore();
    });
    g.restore();
    var stripH = Math.max(36, geo.volH);
    var y0 = geo.ph - stripH;
    if (vals.rsi) {
      strip(g, geo, vals.rsi, y0, stripH, "#FCA5A5", "RSI 14", [0, 100]);
      y0 -= stripH;
    }
    if (vals.atr) strip(g, geo, vals.atr, y0, stripH, "#FDE68A", "ATR 14", null);
    var hi = chart.hover && chart.hover.i != null && chart.hover.i >= 0 && chart.hover.i < geo.n ? chart.hover.i : geo.n - 1;
    IND.forEach(function(x) {
      if (!vals[x.id]) return;
      var v = vals[x.id][hi];
      extra.push('<span style="color:' + x.color + '">' + x.label + " " + (v == null ? "\u2014" : x.id === "rsi" ? Number(v).toFixed(1) : fmtP(v)) + "</span>");
    });
    if (S.ind.vwap) extra.push("<small>" + P.esc(t("c_vwapNote")) + "</small>");
    chart.legendExtra = extra.join(" \xB7 ");
  };
  function finishPlace(d) {
    d.id = newId();
    d.color = S.color;
    S.drawings.push(d);
    persist();
    S.sel = d.id;
    S.first = null;
    setTool("move");
  }
  chart.tools = {
    down: function(p, e) {
      var geo = chart.geo;
      if (!geo || !chart.data.length || p.x > geo.pw || p.y > geo.ph) return false;
      ensureLoaded();
      var touch = e && /^touch/.test(e.type), tol = touch ? 12 : 6;
      var pt = { t: tOfX(p.x, geo), p: pOfY(p.y, geo) };
      if (S.tool && S.tool !== "move") {
        if (S.tool === "hline") finishPlace({ type: "hline", a: pt });
        else if (S.tool === "text") {
          var txt = window.prompt(t("c_textPrompt"), "");
          if (txt && txt.trim()) finishPlace({ type: "text", a: pt, text: txt.trim().slice(0, 80) });
        } else if (!S.first) {
          S.first = pt;
          S.hoverPt = p;
        } else finishPlace({ type: S.tool, a: S.first, b: pt });
        chart.draw();
        return true;
      }
      var sl = hitStop(p, geo, tol);
      if (sl) {
        S.slDrag = { label: sl.label, price: sl.price };
        chart.draw();
        return true;
      }
      if (S.tool === "move") {
        var hit = hitDrawing(p, geo, tol);
        S.sel = hit ? hit.id : null;
        updateUi();
        if (hit) {
          S.moving = { id: hit.id, t0: pt.t, p0: pt.p, a: { t: hit.a.t, p: hit.a.p }, b: hit.b ? { t: hit.b.t, p: hit.b.p } : null };
          chart.draw();
          return true;
        }
        chart.draw();
      }
      return false;
    },
    move: function(p, dragging) {
      S.hoverPt = p;
      var geo = chart.geo;
      if (!geo) return;
      if (S.slDrag && dragging) S.slDrag.price = pOfY(p.y, geo);
      else if (S.moving && dragging) {
        var d = byId(S.moving.id);
        if (!d) return;
        var dt = tOfX(p.x, geo) - S.moving.t0, dp = pOfY(p.y, geo) - S.moving.p0;
        d.a = { t: S.moving.a.t + dt, p: S.moving.a.p + dp };
        if (S.moving.b) d.b = { t: S.moving.b.t + dt, p: S.moving.b.p + dp };
      }
      var cv = chart.cv;
      if (cv && !dragging) {
        var hov = !S.tool && hitStop(p, geo, 6);
        cv.style.cursor = hov ? "ns-resize" : S.tool && S.tool !== "move" ? "copy" : "crosshair";
      }
    },
    up: function() {
      if (S.slDrag) {
        var k = S.slDrag.label;
        S.pendingStops = S.pendingStops || {};
        S.pendingStops[k] = Number(fmtP(S.slDrag.price));
        S.slDrag = null;
        renderPending();
      }
      if (S.moving) {
        persist();
        S.moving = null;
      }
      chart.draw();
    }
  };
  function renderPending() {
    var box2 = $("#ctPending");
    if (!box2) return;
    var ps = S.pendingStops;
    if (!ps || ps.SL == null && ps.TP == null) {
      box2.hidden = true;
      box2.innerHTML = "";
      return;
    }
    var what = [];
    if (ps.SL != null) what.push("SL " + fmtP(ps.SL));
    if (ps.TP != null) what.push("TP " + fmtP(ps.TP));
    box2.hidden = false;
    box2.innerHTML = "<span>" + P.esc(t("c_pending", { what: what.join(" \xB7 ") })) + '</span> <button type="button" class="btn primary" id="ctApply">' + P.esc(t("c_apply")) + '</button> <button type="button" class="btn" id="ctDiscard">' + P.esc(t("c_discard")) + "</button>";
    $("#ctApply").onclick = applyStops;
    $("#ctDiscard").onclick = function() {
      S.pendingStops = null;
      renderPending();
      chart.draw();
    };
  }
  function applyStops() {
    var ps = S.pendingStops;
    if (!ps) return;
    var a = A();
    if (a.position && sameMarket(a)) {
      var sl = ps.SL != null ? fmtP(ps.SL) : a.position.sl || null;
      var tp = ps.TP != null ? fmtP(ps.TP) : a.position.tp || null;
      try {
        Paper.setStops(a, sl, tp, lastPrice);
        save();
        message(t("c_applied"), true);
      } catch (e) {
        message(errText(e));
      }
    } else {
      if (ps.SL != null) $("#osl").value = fmtP(ps.SL);
      if (ps.TP != null) $("#otp").value = fmtP(ps.TP);
      message(t("c_applied"), true);
    }
    S.pendingStops = null;
    renderPending();
    renderAll();
  }
  var css = document.createElement("style");
  css.textContent = ".ct-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 8px}.ct-bar .ctb{min-width:36px;min-height:36px;padding:0 8px;border-radius:8px;border:1px solid var(--line,#2A3630);background:var(--panel2,#1B2420);color:var(--ink,#E4E8E5);font:700 13px/1 Inter,system-ui,sans-serif;cursor:pointer}.ct-bar .ctb[aria-pressed=true]{background:var(--accent,#35C982);border-color:var(--accent,#35C982);color:#101412}.ct-bar .ctb:disabled{opacity:.45;cursor:default}.ct-sw{width:24px;height:24px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0}.ct-sw[aria-pressed=true]{border-color:#fff}.ct-sep{width:1px;height:24px;background:var(--line,#2A3630)}.ct-opts{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px;font-size:13px;color:var(--muted,#A1AAA3)}.ct-opts details{border:1px solid var(--line,#2A3630);border-radius:8px;padding:4px 8px}.ct-opts summary{cursor:pointer;color:var(--ink,#E4E8E5);font-weight:600}.ct-opts label{display:inline-flex;gap:4px;align-items:center;margin:4px 8px 0 0}.ct-opts select{background:var(--panel2,#1B2420);color:var(--ink,#E4E8E5);border:1px solid var(--line,#2A3630);border-radius:8px;min-height:36px;padding:0 6px}.ct-tip{font-size:12px;color:var(--muted,#A1AAA3);margin:0 0 6px}.ct-pending{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0;padding:8px 10px;border:1px solid var(--warn,#F59E0B);border-radius:10px;background:rgba(245,158,11,.08);font-size:13px}.ct-keys{margin:8px 0;padding:10px 12px;border:1px solid var(--line,#2A3630);border-radius:10px;background:var(--panel2,#1B2420);font-size:13px}.ct-keys ul{margin:6px 0;padding-inline-start:18px}.ct-keys kbd{font:700 12px ui-monospace,Menlo,monospace;background:#101412;border:1px solid var(--line,#2A3630);border-radius:4px;padding:1px 5px}.ct-second{margin-top:10px}.ct-second canvas{display:block;width:100%;height:200px;touch-action:none}.ct-note{font-size:12px;color:var(--muted,#A1AAA3);margin:4px 0 0}@media (pointer:coarse){.ct-bar .ctb{min-width:44px;min-height:44px;font-size:15px}.ct-sw{width:44px;height:44px}.ct-opts select{min-height:44px}.ct-opts label{min-height:44px}.ct-opts input[type=checkbox]{width:22px;height:22px}.ct-opts summary{min-height:44px;display:flex;align-items:center}}";
  document.head.appendChild(css);
  var box = document.querySelector(".chartbox"), wrap = box && box.querySelector(".chartwrap");
  if (!box || !wrap) return;
  var bar = document.createElement("div");
  bar.className = "ct-bar";
  bar.setAttribute("role", "toolbar");
  bar.id = "ctBar";
  bar.setAttribute("aria-label", t("c_tools"));
  var h = "";
  TOOLS.forEach(function(x) {
    h += '<button type="button" class="ctb" data-tool="' + x.id + '" aria-pressed="false" title="' + P.esc(t(x.key)) + '" aria-label="' + P.esc(t(x.key)) + '">' + x.icon + "</button>";
  });
  h += '<span class="ct-sep" aria-hidden="true"></span><span role="group" aria-label="' + P.esc(t("c_color")) + '" style="display:inline-flex;gap:4px">';
  COLORS.forEach(function(c, i) {
    h += '<button type="button" class="ct-sw" data-color="' + c + '" style="background:' + c + '" aria-pressed="' + (i === 0) + '" title="' + P.esc(t("c_color")) + " " + (i + 1) + '" aria-label="' + P.esc(t("c_color")) + " " + (i + 1) + '"></button>';
  });
  h += '</span><span class="ct-sep" aria-hidden="true"></span>';
  h += '<button type="button" class="ctb" id="ctDel" disabled>' + P.esc(t("c_delete")) + "</button>";
  h += '<button type="button" class="ctb" id="ctClear">' + P.esc(t("c_clear")) + "</button>";
  h += '<button type="button" class="ctb" id="ctKeysBtn" aria-expanded="false" aria-controls="ctKeys" title="' + P.esc(t("c_keys")) + '" aria-label="' + P.esc(t("c_keys")) + '">?</button>';
  bar.innerHTML = h;
  var opts = document.createElement("div");
  opts.className = "ct-opts";
  var oh = '<details id="ctInd"><summary>' + P.esc(t("c_indicators")) + "</summary>";
  IND.forEach(function(x) {
    oh += '<label><input type="checkbox" data-ind="' + x.id + '"' + (S.ind[x.id] ? " checked" : "") + '> <span style="color:' + x.color + '">' + x.label + "</span></label>";
  });
  oh += '<p class="ct-note">' + P.esc(t("c_indNote")) + " " + P.esc(t("c_vwapNote")) + "</p></details>";
  oh += "<label>" + P.esc(t("c_second")) + ' <select id="ctTf2"></select></label>';
  opts.innerHTML = oh;
  var tip = document.createElement("p");
  tip.className = "ct-tip";
  tip.id = "ctTip";
  tip.textContent = t("c_tip") + " " + t("c_dragHint");
  var keys = document.createElement("div");
  keys.className = "ct-keys";
  keys.id = "ctKeys";
  keys.hidden = true;
  keys.innerHTML = "<b>" + P.esc(t("c_keys")) + "</b><ul>" + [["B", "c_keyB"], ["S", "c_keyS"], ["Space", "c_keySpace"], ["\u2192", "c_keyRight"], ["Esc", "c_keyEsc"], ["H", "c_keyH"], ["?", "c_keyQ"]].map(function(k) {
    return "<li><kbd>" + k[0] + "</kbd> " + P.esc(t(k[1])) + "</li>";
  }).join("") + '</ul><p class="ct-note">' + P.esc(t("c_keysNote")) + "</p>";
  var pending = document.createElement("div");
  pending.className = "ct-pending";
  pending.id = "ctPending";
  pending.hidden = true;
  pending.setAttribute("role", "status");
  box.insertBefore(bar, wrap);
  box.insertBefore(opts, wrap);
  box.insertBefore(tip, wrap);
  box.insertBefore(keys, wrap);
  if (wrap.nextSibling) box.insertBefore(pending, wrap.nextSibling);
  else box.appendChild(pending);
  function setTool(id) {
    S.tool = S.tool === id && id !== "move" ? null : id;
    if (S.tool !== "trend" && S.tool !== "rect" && S.tool !== "fib") S.first = null;
    updateUi();
    chart.draw();
  }
  function updateUi() {
    bar.querySelectorAll("[data-tool]").forEach(function(b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-tool") === S.tool ? "true" : "false");
    });
    var del = $("#ctDel");
    if (del) del.disabled = !S.sel;
  }
  bar.querySelectorAll("[data-tool]").forEach(function(b) {
    b.addEventListener("click", function() {
      setTool(b.getAttribute("data-tool"));
    });
  });
  bar.querySelectorAll("[data-color]").forEach(function(b) {
    b.addEventListener("click", function() {
      S.color = b.getAttribute("data-color");
      bar.querySelectorAll("[data-color]").forEach(function(x) {
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      var d = S.sel && byId(S.sel);
      if (d) {
        d.color = S.color;
        persist();
      }
      chart.draw();
    });
  });
  function deleteSelected() {
    if (!S.sel) return;
    S.drawings = S.drawings.filter(function(d) {
      return d.id !== S.sel;
    });
    S.sel = null;
    persist();
    updateUi();
    chart.draw();
  }
  $("#ctDel").addEventListener("click", deleteSelected);
  $("#ctClear").addEventListener("click", function() {
    ensureLoaded();
    if (!S.drawings.length || !window.confirm(t("c_clearConfirm"))) return;
    S.drawings = [];
    S.sel = null;
    persist();
    updateUi();
    chart.draw();
  });
  function toggleKeys(force) {
    keys.hidden = force != null ? !force : !keys.hidden;
    $("#ctKeysBtn").setAttribute("aria-expanded", keys.hidden ? "false" : "true");
  }
  $("#ctKeysBtn").addEventListener("click", function() {
    toggleKeys();
  });
  opts.querySelectorAll("[data-ind]").forEach(function(cb) {
    cb.addEventListener("change", function() {
      S.ind[cb.getAttribute("data-ind")] = cb.checked;
      lsSet("lw_chart_ind", S.ind);
      indCache.key = "";
      chart.draw();
    });
  });
  document.addEventListener("keydown", function(e) {
    var tg = e.target, tag = tg && tg.tagName || "";
    if (/INPUT|SELECT|TEXTAREA/.test(tag) || tg && tg.isContentEditable || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key;
    if (k === "b" || k === "B") {
      var lb = document.querySelector('[data-side="LONG"]');
      if (lb) lb.click();
    } else if (k === "s" || k === "S") {
      var sb = document.querySelector('[data-side="SHORT"]');
      if (sb) sb.click();
    } else if (k === "h" || k === "H") setTool("hline");
    else if (k === "?") {
      e.preventDefault();
      toggleKeys();
    } else if (k === "Escape") {
      if (!keys.hidden) toggleKeys(false);
      else if (S.first) S.first = null;
      else if (S.slDrag) S.slDrag = null;
      else {
        S.tool = null;
        S.sel = null;
      }
      updateUi();
      chart.draw();
    } else if ((k === "Delete" || k === "Backspace") && S.sel) {
      e.preventDefault();
      deleteSelected();
    }
  });
  var sec = document.createElement("div");
  sec.className = "ct-second";
  sec.id = "ctSecond";
  sec.hidden = true;
  sec.innerHTML = '<div class="chartwrap"><canvas id="chart2" aria-label="Second chart"></canvas><div class="legend num" id="legend2"></div></div><p class="ct-note" id="ctSecondNote"></p>';
  var rbar = box.querySelector(".rbar");
  if (rbar && rbar.nextSibling) box.insertBefore(sec, rbar.nextSibling);
  else box.appendChild(sec);
  var chart2 = new Chart($("#chart2"), $("#legend2"));
  var S2 = { key: "", higher: [], loadedFrom: 0, loadedTo: 0, fetchedAt: 0, loading: false, failed: false };
  try {
    window.chart2 = chart2;
    window.LotwiseChartTools = { state: S, second: S2 };
  } catch (e) {
  }
  function tf2Options() {
    var main = Paper.TF_MS[meta().tf] || tfNow();
    return (Paper.TF_LIST || ["15m", "1h", "4h", "1d"]).filter(function(x) {
      return Paper.TF_MS[x] > main;
    });
  }
  function fillTf2() {
    var sel = $("#ctTf2"), list = tf2Options();
    var cur = list.indexOf(S.tf2) >= 0 ? S.tf2 : "";
    var html = '<option value="">' + P.esc(t("c_secondOff")) + "</option>";
    list.forEach(function(x) {
      html += '<option value="' + x + '"' + (x === cur ? " selected" : "") + ">" + x + "</option>";
    });
    if (sel.innerHTML !== html) sel.innerHTML = html;
    sel.value = cur;
    return cur;
  }
  $("#ctTf2").addEventListener("change", function() {
    S.tf2 = this.value;
    lsSet("lw_chart_tf2", S.tf2);
    S2.key = "";
    refreshSecond();
  });
  function showSecond(on) {
    sec.hidden = !on;
    if (on) chart2.draw();
  }
  function liveMerge(rows, ms2) {
    var out = rows.map(function(c) {
      return { t: c.t, o: Number(c.o), h: Number(c.h), l: Number(c.l), c: Number(c.c), v: Number(c.v) || 0 };
    });
    var d = chart.data;
    if (!d.length || !out.length) return out;
    var lastMain = d[d.length - 1], bucket = M.bucketStart(lastMain.t, ms2);
    var last = out[out.length - 1];
    if (last.t === bucket) {
      d.forEach(function(c) {
        if (c.t >= bucket) {
          last.h = Math.max(last.h, Number(c.h));
          last.l = Math.min(last.l, Number(c.l));
        }
      });
      last.c = Number(lastMain.c);
    } else if (bucket > last.t) {
      var part = M.aggregate(d.filter(function(c) {
        return c.t >= bucket;
      }), ms2, null);
      if (part.length) out.push(part[part.length - 1]);
    }
    return out;
  }
  function refreshSecond() {
    var cur = fillTf2();
    if (!cur) {
      showSecond(false);
      return;
    }
    var m = meta(), ms2 = Paper.TF_MS[cur];
    var isReplay = typeof mode !== "undefined" && mode === "replay";
    if (isReplay && (typeof replay === "undefined" || !replay)) {
      showSecond(false);
      return;
    }
    var d = chart.data;
    if (!d.length) {
      showSecond(false);
      return;
    }
    showSecond(true);
    $("#ctSecondNote").textContent = isReplay ? t("c_secondNote") : "";
    chart2.title = m.base + " \xB7 " + cur + (isReplay ? " \xB7 Replay" : "");
    var key = [m.ex, m.base, cur, isReplay ? "r" : "l"].join("|");
    var asOf = d[d.length - 1].t + tfNow();
    var needFrom = (isReplay ? asOf : Date.now()) - 120 * ms2;
    var needTo = isReplay ? Math.max(asOf, replayMeta && replayMeta.loadedTo || asOf) : Date.now();
    var stale = !isReplay && Date.now() - S2.fetchedAt > 6e4;
    var covered = S2.key === key && S2.loadedFrom <= needFrom && S2.loadedTo >= Math.min(needTo, asOf);
    if (covered && !stale) return renderSecond(isReplay, ms2, asOf);
    if (S2.key === key && S2.failed && Date.now() - S2.fetchedAt < 6e4) return renderSecond(isReplay, ms2, asOf);
    if (S2.loading) return renderSecond(isReplay, ms2, asOf);
    S2.loading = true;
    var from = needFrom - 30 * ms2, to = needTo;
    fetchRange(from, to, { ex: m.ex, base: m.base, tf: cur }).then(function(rows) {
      S2.loading = false;
      S2.fetchedAt = Date.now();
      S2.key = key;
      S2.higher = (rows || []).map(function(c) {
        return { t: Number(c.t), o: Number(c.o), h: Number(c.h), l: Number(c.l), c: Number(c.c), v: Number(c.v) || 0 };
      });
      S2.loadedFrom = from;
      S2.loadedTo = to;
      S2.failed = !S2.higher.length;
      refreshSecondSoon();
    }, function() {
      S2.loading = false;
      S2.fetchedAt = Date.now();
      S2.key = key;
      S2.higher = [];
      S2.failed = true;
      renderSecond(isReplay, ms2, asOf);
    });
    renderSecond(isReplay, ms2, asOf);
  }
  function renderSecond(isReplay, ms2, asOf) {
    if (S2.failed && !S2.higher.length) {
      chart2.setData([], ms2);
      $("#ctSecondNote").textContent = t("unavailable");
      return;
    }
    var rows;
    if (isReplay) rows = M.syncedCandles(S2.higher, ms2, chart.data, asOf);
    else rows = liveMerge(S2.higher, ms2);
    chart2.setData(rows, ms2);
  }
  var soon = null;
  function refreshSecondSoon() {
    if (soon) return;
    soon = setTimeout(function() {
      soon = null;
      refreshSecond();
    }, 30);
  }
  var lastLiveSecond = 0;
  var _setData = chart.setData;
  chart.setData = function(arr, tfv) {
    var out = _setData.call(this, arr, tfv);
    refreshSecondSoon();
    return out;
  };
  var _upd = chart.updateFromLive;
  chart.updateFromLive = function(candle) {
    var out = _upd.call(this, candle);
    if (!sec.hidden && Date.now() - lastLiveSecond > 1e3) {
      lastLiveSecond = Date.now();
      refreshSecondSoon();
    }
    return out;
  };
  setInterval(function() {
    if (!sec.hidden && typeof mode !== "undefined" && mode === "live") refreshSecond();
  }, 6e4);
  $("#tf").addEventListener("change", function() {
    S2.key = "";
    refreshSecondSoon();
  });
  updateUi();
  refreshSecondSoon();
  chart.draw();
})();
