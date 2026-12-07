/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  function nthWeekday(y, monthIndex, weekday, n) {
    var d = new Date(Date.UTC(y, monthIndex, 1));
    var count = 0;
    while (d.getUTCMonth() === monthIndex) {
      if (d.getUTCDay() === weekday) {
        count++;
        if (count === n) return d.getUTCDate();
      }
      d.setUTCDate(d.getUTCDate() + 1);
    }
    return null;
  }
  function firstWeekday(y, monthIndex, weekday) {
    return nthWeekday(y, monthIndex, weekday, 1);
  }
  function isUsEasternDst(y, m, day) {
    var marchSecondSun = nthWeekday(y, 2, 0, 2);
    var novFirstSun = firstWeekday(y, 10, 0);
    var start = Date.UTC(y, 2, marchSecondSun, 7, 0);
    var end = Date.UTC(y, 10, novFirstSun, 6, 0);
    var t = Date.UTC(y, m - 1, day, 12, 0);
    return t >= start && t < end;
  }
  function etToUtcIso(y, m, d, hh, mm) {
    var offset = isUsEasternDst(y, m, d) ? 4 : 5;
    var ms = Date.UTC(y, m - 1, d, hh + offset, mm || 0, 0);
    return new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  }
  function ev(kind, importance, y, m, d, hh, mm, name, source, sourceUrl) {
    return {
      kind,
      importance,
      utc: etToUtcIso(y, m, d, hh, mm),
      name,
      source,
      sourceUrl
    };
  }
  var FED = "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm";
  var BLS_CPI = "https://www.bls.gov/schedule/news_release/cpi.htm";
  var BLS_NFP = "https://www.bls.gov/schedule/news_release/empsit.htm";
  var BEA = "https://www.bea.gov/news/schedule";
  var FOMC_2026 = [
    [2026, 1, 28],
    [2026, 3, 18],
    [2026, 4, 29],
    [2026, 6, 17],
    [2026, 7, 29],
    [2026, 9, 16],
    [2026, 10, 28],
    [2026, 12, 9]
  ];
  var FOMC_2027 = [
    [2027, 1, 27],
    [2027, 3, 17],
    [2027, 4, 28],
    [2027, 6, 9],
    [2027, 7, 28],
    [2027, 9, 15],
    [2027, 11, 17]
  ];
  var CPI = [
    [2026, 1, 13],
    [2026, 2, 13],
    [2026, 3, 11],
    [2026, 4, 10],
    [2026, 5, 12],
    [2026, 6, 10],
    [2026, 7, 14],
    [2026, 8, 12],
    [2026, 9, 11],
    [2026, 10, 14],
    [2026, 11, 10],
    [2026, 12, 10],
    [2027, 1, 13],
    [2027, 2, 11],
    [2027, 3, 10],
    [2027, 4, 13],
    [2027, 5, 12],
    [2027, 6, 10],
    [2027, 7, 14],
    [2027, 8, 11],
    [2027, 9, 14],
    [2027, 10, 14],
    [2027, 11, 10],
    [2027, 12, 10]
  ];
  var NFP = [
    [2026, 1, 9],
    [2026, 2, 11],
    [2026, 3, 6],
    [2026, 4, 3],
    [2026, 5, 8],
    [2026, 6, 5],
    [2026, 7, 2],
    [2026, 8, 7],
    [2026, 9, 4],
    [2026, 10, 2],
    [2026, 11, 6],
    [2026, 12, 4],
    [2027, 1, 8],
    [2027, 2, 5],
    [2027, 3, 5],
    [2027, 4, 2],
    [2027, 5, 7],
    [2027, 6, 4],
    [2027, 7, 2],
    [2027, 8, 6],
    [2027, 9, 3],
    [2027, 10, 8],
    [2027, 11, 5],
    [2027, 12, 3]
  ];
  var PCE = [
    [2026, 2, 20],
    [2026, 3, 13],
    [2026, 4, 9],
    [2026, 4, 30],
    [2026, 5, 28],
    [2026, 6, 25],
    [2026, 7, 30],
    [2026, 8, 26],
    [2026, 9, 30],
    [2026, 10, 29],
    [2026, 11, 25],
    [2026, 12, 23]
  ];
  var events = [];
  FOMC_2026.concat(FOMC_2027).forEach(function(x) {
    events.push(ev(
      "fomc",
      "high",
      x[0],
      x[1],
      x[2],
      14,
      0,
      "FOMC rate decision",
      "Federal Reserve",
      FED
    ));
  });
  CPI.forEach(function(x) {
    events.push(ev(
      "cpi",
      "high",
      x[0],
      x[1],
      x[2],
      8,
      30,
      "CPI (Consumer Price Index)",
      "BLS",
      BLS_CPI
    ));
  });
  NFP.forEach(function(x) {
    events.push(ev(
      "nfp",
      "high",
      x[0],
      x[1],
      x[2],
      8,
      30,
      "Employment Situation (NFP)",
      "BLS",
      BLS_NFP
    ));
  });
  PCE.forEach(function(x) {
    events.push(ev(
      "pce",
      "medium",
      x[0],
      x[1],
      x[2],
      8,
      30,
      "PCE (Personal Income and Outlays)",
      "BEA",
      BEA
    ));
  });
  events.sort(function(a, b) {
    return a.utc < b.utc ? -1 : a.utc > b.utc ? 1 : 0;
  });
  var explain = {
    en: {
      fomc: "FOMC: the Federal Reserve announces its interest-rate decision. Large moves in gold and crypto are common around the release.",
      cpi: "CPI: measures US consumer inflation. Large moves in gold and crypto are possible on the release.",
      nfp: "NFP / Employment Situation: US jobs report. Often moves the US dollar, gold and crypto.",
      pce: "PCE: the Fed\u2019s preferred inflation gauge in Personal Income and Outlays. Can move gold and crypto."
    },
    de: {
      fomc: "FOMC: die US-Notenbank ver\xF6ffentlicht ihren Zinsentscheid. Um den Termin sind gro\xDFe Bewegungen bei Gold und Krypto \xFCblich.",
      cpi: "CPI: misst die Inflation in den USA. Am Termin sind gro\xDFe Kursbewegungen bei Gold und Krypto m\xF6glich.",
      nfp: "NFP / Employment Situation: US-Arbeitsmarktbericht. Bewegt oft US-Dollar, Gold und Krypto.",
      pce: "PCE: bevorzugtes Inflationsma\xDF der Fed in Personal Income and Outlays. Kann Gold und Krypto bewegen."
    },
    tr: {
      fomc: "FOMC: ABD Merkez Bankas\u0131 faiz karar\u0131n\u0131 a\xE7\u0131klar. A\xE7\u0131klama civar\u0131nda alt\u0131n ve kripto\u2019da b\xFCy\xFCk hareketler s\u0131k g\xF6r\xFCl\xFCr.",
      cpi: "CPI: ABD\u2019deki enflasyonu \xF6l\xE7er. A\xE7\u0131klamada alt\u0131n ve kripto\u2019da b\xFCy\xFCk hareketler olabilir.",
      nfp: "NFP / Employment Situation: ABD istihdam raporu. Genelde dolar, alt\u0131n ve kriptoyu hareket ettirir.",
      pce: "PCE: Fed\u2019in tercih etti\u011Fi enflasyon \xF6l\xE7\xFCs\xFC (Personal Income and Outlays). Alt\u0131n ve kriptoyu etkileyebilir."
    }
  };
  var api = {
    asOf: "2026-12-07",
    events,
    explain,
    etToUtcIso,
    isUsEasternDst,
    eventsOnlyFromFile: function() {
      return events.slice();
    },
    filterToday: function(nowMs, lang) {
      var start = Date.UTC(new Date(nowMs).getUTCFullYear(), new Date(nowMs).getUTCMonth(), new Date(nowMs).getUTCDate());
      var end = start + 864e5;
      return events.filter(function(e) {
        var t = Date.parse(e.utc);
        return t >= start && t < end;
      });
    },
    filterThisWeek: function(nowMs) {
      var d = new Date(nowMs);
      var dow = d.getUTCDay() === 0 ? 7 : d.getUTCDay();
      var start = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - (dow - 1) * 864e5;
      var end = start + 7 * 864e5;
      return events.filter(function(e) {
        var t = Date.parse(e.utc);
        return t >= start && t < end;
      });
    },
    nextImportant: function(nowMs) {
      var n = nowMs || Date.now();
      for (var i = 0; i < events.length; i++) {
        var t = Date.parse(events[i].utc);
        if (t >= n) return events[i];
      }
      return null;
    }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseCalendar = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
