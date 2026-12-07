/* Generated from src/ – do not edit, run npm run build */
var LOTWISE_HELP_DATA = [
  {
    id: "position-size",
    q: {
      en: "How do I calculate position size?",
      de: "Wie berechne ich die Positionsgr\xF6\xDFe?",
      tr: "Pozisyon b\xFCy\xFCkl\xFC\u011F\xFCn\xFC nas\u0131l hesaplar\u0131m?"
    },
    a: {
      en: "Pick how much of your account you may lose if the stop hits (e.g. 1%). Enter entry and stop-loss. Lotwise sizes the position so that loss at the stop matches that risk. Leverage only changes margin, not that risk.",
      de: "Lege fest, wie viel vom Konto du verlieren darfst, wenn der Stop greift (z. B. 1 %). Trage Entry und Stop-Loss ein. Lotwise berechnet die Positionsgr\xF6\xDFe so, dass der Verlust am Stop diesem Risiko entspricht. Der Hebel \xE4ndert nur die Margin, nicht dieses Risiko.",
      tr: "Stop \xE7al\u0131\u015F\u0131rsa hesab\u0131n ne kadar\u0131n\u0131 kaybedebilece\u011Finizi se\xE7in (\xF6rn. %1). Giri\u015F ve stop-loss girin. Lotwise, stoptaki zarar bu riske e\u015Fit olacak \u015Fekilde pozisyon b\xFCy\xFCkl\xFC\u011F\xFCn\xFC hesaplar. Kald\u0131ra\xE7 yaln\u0131zca teminat\u0131 de\u011Fi\u015Ftirir, bu riski de\u011Fil."
    },
    keywords: {
      en: ["position", "size", "risk", "calculate", "qty", "how much"],
      de: ["positionsgr\xF6\xDFe", "gr\xF6\xDFe", "risiko", "berechnen", "menge", "rechnen"],
      tr: ["pozisyon", "b\xFCy\xFCkl\xFCk", "risk", "hesapla", "miktar"]
    },
    link: { path: "/#", label: { en: "Open calculator", de: "Rechner \xF6ffnen", tr: "Hesaplay\u0131c\u0131y\u0131 a\xE7" } },
    related: ["risk-percent", "stop-placement", "leverage-vs-risk"]
  },
  {
    id: "liquidation",
    q: {
      en: "What is liquidation?",
      de: "Was ist Liquidation?",
      tr: "Likidasyon nedir?"
    },
    a: {
      en: "On futures, liquidation is when the exchange closes your position because margin is nearly gone. On isolated margin it is roughly Long \u2248 Entry \xD7 (1 \u2212 1/leverage + maintenance) and Short \u2248 Entry \xD7 (1 + 1/leverage \u2212 maintenance). Treat Lotwise\u2019s number as an estimate \u2013 each venue differs. Put your stop clearly before liquidation. Example (lesson 6): Long 50,000 \xB7 10\xD7 \xB7 0.5% maintenance \u2192 liq \u2248 45,250.",
      de: "Bei Futures schlie\xDFt die B\xF6rse deine Position, wenn die Margin fast aufgebraucht ist. Bei isolierter Margin gilt grob Long \u2248 Entry \xD7 (1 \u2212 1/Hebel + Wartungsmargin) und Short \u2248 Entry \xD7 (1 + 1/Hebel \u2212 Wartungsmargin). Die Lotwise-Zahl ist eine Sch\xE4tzung \u2013 B\xF6rsen rechnen unterschiedlich. Stop deutlich vor der Liquidation setzen. Beispiel (Lektion 6): Long 50.000 \xB7 10\xD7 \xB7 0,5 % Wartung \u2192 Liq \u2248 45.250.",
      tr: "Vadeli i\u015Flemlerde teminat neredeyse bitince borsa pozisyonu kapat\u0131r. \u0130zole teminatta kabaca Long \u2248 Giri\u015F \xD7 (1 \u2212 1/kald\u0131ra\xE7 + bak\u0131m) ve Short \u2248 Giri\u015F \xD7 (1 + 1/kald\u0131ra\xE7 \u2212 bak\u0131m). Lotwise de\u011Feri tahmindir \u2013 borsalar farkl\u0131 hesaplar. Stop\u2019u likidasyondan \xF6nce koyun. \xD6rnek (ders 6): Long 50.000 \xB7 10\xD7 \xB7 %0,5 bak\u0131m \u2192 tasfiye \u2248 45.250."
    },
    keywords: {
      en: ["liquidation", "liq", "margin call", "wiped", "leverage"],
      de: ["liquidation", "liquidierung", "liq", "hebel", "margin"],
      tr: ["likidasyon", "likidite", "teminat", "kald\u0131ra\xE7"]
    },
    link: { path: "/#lesson6", label: { en: "Lesson 6 \xB7 Leverage & liquidation", de: "Lektion 6 \xB7 Hebel & Liquidation", tr: "Ders 6 \xB7 Kald\u0131ra\xE7 ve likidasyon" } },
    related: ["leverage-vs-risk", "stop-before-liq", "isolated-margin"]
  },
  {
    id: "replay-practice",
    q: {
      en: "How do I practice with Replay?",
      de: "Wie \xFCbe ich mit Replay?",
      tr: "Replay ile nas\u0131l pratik yapar\u0131m?"
    },
    a: {
      en: "On Practice, switch to Replay, pick a past start time and Load. Step candle by candle. Set stop and target before you enter. Review after at least ~20 trades with fixed risk \u2013 not after one lucky win.",
      de: "Unter \xDCben auf Replay stellen, Startzeit w\xE4hlen und Laden. Kerze f\xFCr Kerze steppen. Stop und Ziel vor dem Einstieg setzen. Erst nach mindestens ~20 Trades mit festem Risiko auswerten \u2013 nicht nach einem Gl\xFCckstreffer.",
      tr: "Pratik\u2019te Replay\u2019e ge\xE7in, ge\xE7mi\u015F bir ba\u015Flang\u0131\xE7 se\xE7ip Y\xFCkle\u2019ye bas\u0131n. Mum mum ilerleyin. Giri\u015Ften \xF6nce stop ve hedef koyun. En az ~20 sabit riskli i\u015Flemden sonra de\u011Ferlendirin \u2013 tek \u015Fansl\u0131 kazan\xE7tan sonra de\u011Fil."
    },
    keywords: {
      en: ["replay", "practice", "history", "candles", "step", "backtest"],
      de: ["replay", "\xFCben", "\xFCbung", "kerzen", "steppen", "vergangen"],
      tr: ["replay", "pratik", "ge\xE7mi\u015F", "mum", "ad\u0131m"]
    },
    link: { path: "/trade/", label: { en: "Open Practice / Replay", de: "\xDCben / Replay \xF6ffnen", tr: "Pratik / Replay\u2019i a\xE7" } },
    related: ["paper-vs-real", "journal-why", "risk-first"]
  },
  {
    id: "paper-vs-real",
    q: {
      en: "Is this real money?",
      de: "Ist das echtes Geld?",
      tr: "Bu ger\xE7ek para m\u0131?"
    },
    a: {
      en: "No. Lotwise is a calculator and paper-trading simulator. It never places real orders, never connects to your exchange wallet, and never moves real funds.",
      de: "Nein. Lotwise ist ein Rechner und Paper-Trading-Simulator. Es platziert keine echten Orders, verbindet sich nicht mit deinem B\xF6rsen-Wallet und bewegt kein echtes Geld.",
      tr: "Hay\u0131r. Lotwise bir hesaplay\u0131c\u0131 ve paper-trading sim\xFClat\xF6r\xFCd\xFCr. Ger\xE7ek emir g\xF6ndermez, borsa c\xFCzdan\u0131n\u0131za ba\u011Flanmaz ve ger\xE7ek para hareket ettirmez."
    },
    keywords: {
      en: ["real money", "real orders", "demo", "paper", "virtual", "fake", "live trading"],
      de: ["echtes geld", "echte orders", "demo", "paper", "virtuell", "spielgeld"],
      tr: ["ger\xE7ek para", "ger\xE7ek emir", "demo", "paper", "sanal", "canl\u0131 i\u015Flem"]
    },
    link: { path: "/datenschutz/", label: { en: "Privacy \xB7 what we store", de: "Datenschutz \xB7 was gespeichert wird", tr: "Gizlilik \xB7 ne saklan\u0131r" } },
    related: ["what-is-lotwise", "privacy-local", "no-signals"]
  },
  {
    id: "risk-first",
    q: {
      en: "Why risk first, size second?",
      de: "Warum zuerst Risiko, dann Gr\xF6\xDFe?",
      tr: "Neden \xF6nce risk, sonra b\xFCy\xFCkl\xFCk?"
    },
    a: {
      en: "Decide the USDT (or %) you can lose on one trade, then let stop distance set size. That keeps risk stable when stops are wide or tight. See lesson 1.",
      de: "Lege zuerst fest, wie viele USDT (oder %) ein Trade kosten darf \u2013 dann bestimmt der Stop-Abstand die Gr\xF6\xDFe. So bleibt das Risiko stabil, egal ob der Stop eng oder weit ist. Siehe Lektion 1.",
      tr: "\xD6nce bir i\u015Flemde kaybedebilece\u011Finiz USDT (veya %) karar\u0131n\u0131 verin; stop mesafesi b\xFCy\xFCkl\xFC\u011F\xFC belirlesin. Stop dar veya geni\u015F olsa da risk sabit kal\u0131r. Ders 1\u2019e bak\u0131n."
    },
    keywords: {
      en: ["risk first", "lesson 1", "budget", "per trade"],
      de: ["risiko zuerst", "lektion 1", "budget", "pro trade"],
      tr: ["\xF6nce risk", "ders 1", "b\xFCt\xE7e"]
    },
    link: { path: "/#lesson1", label: { en: "Lesson 1", de: "Lektion 1", tr: "Ders 1" } },
    related: ["position-size", "risk-percent", "drawdown"]
  },
  {
    id: "stop-placement",
    q: {
      en: "Where should I place the stop-loss?",
      de: "Wohin geh\xF6rt der Stop-Loss?",
      tr: "Stop-loss nereye konur?"
    },
    a: {
      en: "At the price that proves your idea wrong \u2013 not where the loss \u201Cfeels\u201D small. Then size to that stop. Long: stop below entry. Short: stop above. Lesson 2.",
      de: "Dorthin, wo deine Idee widerlegt ist \u2013 nicht dorthin, wo der Verlust \u201Eklein wirkt\u201C. Danach die Gr\xF6\xDFe anpassen. Long: Stop unter Entry. Short: dar\xFCber. Lektion 2.",
      tr: "Fikrinizi \xE7\xFCr\xFCten fiyata \u2013 kay\u0131p \u201Ck\xFC\xE7\xFCk gelsin\u201D diye de\u011Fil. Sonra b\xFCy\xFCkl\xFC\u011F\xFC buna g\xF6re ayarlay\u0131n. Long: stop giri\u015Fin alt\u0131nda. Short: \xFCst\xFCnde. Ders 2."
    },
    keywords: {
      en: ["stop", "stop-loss", "sl", "placement", "invalidation"],
      de: ["stop", "stop-loss", "sl", "platzierung", "ung\xFCltig"],
      tr: ["stop", "stop-loss", "sl", "ge\xE7ersiz"]
    },
    link: { path: "/#lesson2", label: { en: "Lesson 2", de: "Lektion 2", tr: "Ders 2" } },
    related: ["position-size", "long-short", "stop-before-liq"]
  },
  {
    id: "risk-reward",
    q: {
      en: "What is risk/reward (R:R)?",
      de: "Was ist Risk/Reward (CRV / R:R)?",
      tr: "Risk/\xF6d\xFCl (R:R) nedir?"
    },
    a: {
      en: "R:R compares potential win to risked amount. Higher R:R means you need fewer winners to break even (before costs). Example from lesson 3: 1R \u2192 50% winners needed \xB7 2R \u2192 33.3% \xB7 3R \u2192 25%.",
      de: "R:R / CRV vergleicht m\xF6glichen Gewinn mit dem Risiko. H\xF6heres R:R hei\xDFt: du brauchst weniger Treffer zum Break-even (vor Kosten). Beispiel aus Lektion 3: 1R \u2192 50 % \xB7 2R \u2192 33,3 % \xB7 3R \u2192 25 %.",
      tr: "R:R, olas\u0131 kazanc\u0131 riske edilen tutarla kar\u015F\u0131la\u015Ft\u0131r\u0131r. Daha y\xFCksek R:R, ba\u015Fa ba\u015F i\xE7in daha az kazanan i\u015Flem demektir (maliyet \xF6ncesi). Ders 3 \xF6rne\u011Fi: 1R \u2192 %50 \xB7 2R \u2192 %33,3 \xB7 3R \u2192 %25."
    },
    keywords: {
      en: ["rr", "r:r", "risk reward", "win rate", "crv"],
      de: ["rr", "r:r", "crv", "chance", "trefferquote"],
      tr: ["rr", "r:r", "risk \xF6d\xFCl", "kazanma oran\u0131"]
    },
    link: { path: "/#lesson3", label: { en: "Lesson 3", de: "Lektion 3", tr: "Ders 3" } },
    related: ["fees-eat-r", "take-profit", "position-size"]
  },
  {
    id: "fees-eat-r",
    q: {
      en: "How do fees affect my risk?",
      de: "Wie beeinflussen Geb\xFChren mein Risiko?",
      tr: "Komisyonlar riskimi nas\u0131l etkiler?"
    },
    a: {
      en: "Fees and slippage are charged on the whole position value, not just margin. On tight stops they can eat a large share of your planned risk. Lesson 4 example: 500 USDT position \xB7 0.05% fee in and out = 0.50 USDT = 5% of a 10 USDT risk.",
      de: "Geb\xFChren und Slippage gelten auf den ganzen Positionswert, nicht nur auf die Margin. Bei engen Stops fressen sie einen gro\xDFen Teil deines geplanten Risikos. Beispiel Lektion 4: 500 USDT Position \xB7 0,05 % Geb\xFChr rein und raus = 0,50 USDT = 5 % eines 10-USDT-Risikos.",
      tr: "Komisyon ve kayma t\xFCm pozisyon de\u011Feri \xFCzerinden al\u0131n\u0131r, yaln\u0131zca teminattan de\u011Fil. Dar stoplarda planlanan riskin b\xFCy\xFCk k\u0131sm\u0131n\u0131 yer. Ders 4 \xF6rne\u011Fi: 500 USDT pozisyon \xB7 %0,05 komisyon giri\u015F ve \xE7\u0131k\u0131\u015F = 0,50 USDT = 10 USDT riskin %5\u2019i."
    },
    keywords: {
      en: ["fees", "commission", "taker", "maker", "costs"],
      de: ["geb\xFChren", "geb\xFChr", "taker", "maker", "kosten"],
      tr: ["komisyon", "\xFCcret", "taker", "maker", "maliyet"]
    },
    link: { path: "/#lesson4", label: { en: "Lesson 4", de: "Lektion 4", tr: "Ders 4" } },
    related: ["slippage", "risk-reward", "break-even"]
  },
  {
    id: "long-short",
    q: {
      en: "Do Long and Short use the same rules?",
      de: "Gelten f\xFCr Long und Short dieselben Regeln?",
      tr: "Long ve Short ayn\u0131 kurallar\u0131 m\u0131 kullan\u0131r?"
    },
    a: {
      en: "Yes for risk sizing. Long: stop below, target above. Short: stop above, target below. Plan both sides before entry. Lesson 5.",
      de: "Ja f\xFCr die Risikogr\xF6\xDFe. Long: Stop unten, Ziel oben. Short: Stop oben, Ziel unten. Beide Seiten vor dem Einstieg planen. Lektion 5.",
      tr: "Risk boyutland\u0131rmada evet. Long: stop altta, hedef \xFCstte. Short: stop \xFCstte, hedef altta. Giri\u015Ften \xF6nce her iki taraf\u0131 planlay\u0131n. Ders 5."
    },
    keywords: {
      en: ["long", "short", "direction", "side"],
      de: ["long", "short", "richtung", "seite"],
      tr: ["long", "short", "y\xF6n", "taraf"]
    },
    link: { path: "/#lesson5", label: { en: "Lesson 5", de: "Lektion 5", tr: "Ders 5" } },
    related: ["stop-placement", "position-size", "take-profit"]
  },
  {
    id: "leverage-vs-risk",
    q: {
      en: "Does higher leverage increase my risk?",
      de: "Erh\xF6ht mehr Hebel mein Risiko?",
      tr: "Daha y\xFCksek kald\u0131ra\xE7 riskimi art\u0131r\u0131r m\u0131?"
    },
    a: {
      en: "If you keep the same stop and same risk %, leverage mainly changes locked margin and how close liquidation sits. Risk in USDT at the stop stays what you set \u2013 unless liquidation hits first. Lesson 6.",
      de: "Bei gleichem Stop und gleichem Risiko-% \xE4ndert der Hebel vor allem die Margin und den Liquidationsabstand. Das USDT-Risiko am Stop bleibt \u2013 au\xDFer die Liquidation kommt fr\xFCher. Lektion 6.",
      tr: "Ayn\u0131 stop ve ayn\u0131 risk % ile kald\u0131ra\xE7 esas olarak kilitlenen teminat\u0131 ve likidasyon uzakl\u0131\u011F\u0131n\u0131 de\u011Fi\u015Ftirir. Stoptaki USDT riski sizin ayarlad\u0131\u011F\u0131n\u0131zd\u0131r \u2013 likidasyon \xF6nce gelmezse. Ders 6."
    },
    keywords: {
      en: ["leverage", "margin", "10x", "risk"],
      de: ["hebel", "leverage", "margin", "10x", "risiko"],
      tr: ["kald\u0131ra\xE7", "teminat", "10x", "risk"]
    },
    link: { path: "/#lesson6", label: { en: "Lesson 6", de: "Lektion 6", tr: "Ders 6" } },
    related: ["liquidation", "stop-before-liq", "risk-percent"]
  },
  {
    id: "funding",
    q: {
      en: "What is funding on perpetuals?",
      de: "Was ist Funding bei Perpetuals?",
      tr: "Perpetual\u2019larda funding nedir?"
    },
    a: {
      en: "Longs and shorts periodically exchange funding (often every 8h; Hyperliquid is hourly). Positive rate: longs pay shorts. For longer holds, enter expected funding in Advanced. Lesson 7.",
      de: "Longs und Shorts tauschen regelm\xE4\xDFig Funding (oft alle 8 Std.; Hyperliquid st\xFCndlich). Positiver Satz: Longs zahlen an Shorts. Bei l\xE4ngerer Haltung unter Erweitert eintragen. Lektion 7.",
      tr: "Long ve short\u2019lar d\xFCzenli funding al\u0131\u015Fveri\u015Fi yapar (genelde 8 saatte bir; Hyperliquid saatlik). Pozitif oran: long\u2019lar short\u2019lara \xF6der. Uzun tutu\u015Flarda Geli\u015Fmi\u015F\u2019e girin. Ders 7."
    },
    keywords: {
      en: ["funding", "perpetual", "8h", "rate"],
      de: ["funding", "perpetual", "8h", "satz"],
      tr: ["funding", "perpetual", "oran", "saatlik"]
    },
    link: { path: "/#lesson7", label: { en: "Lesson 7", de: "Lektion 7", tr: "Ders 7" } },
    related: ["fees-eat-r", "what-is-lotwise", "live-only"]
  },
  {
    id: "drawdown",
    q: {
      en: "Why keep risk per trade small?",
      de: "Warum kleines Risiko pro Trade?",
      tr: "Neden i\u015Flem ba\u015F\u0131na risk k\xFC\xE7\xFCk tutulur?"
    },
    a: {
      en: "Losses need larger percentage gains to recover. Lesson 8: \u221210% \u2192 +11.1% \xB7 \u221220% \u2192 +25% \xB7 \u221230% \u2192 +42.9% \xB7 \u221250% \u2192 +100%. Small risk per trade softens drawdowns.",
      de: "Verluste brauchen gr\xF6\xDFere %-Gewinne zur Erholung. Lektion 8: \u221210 % \u2192 +11,1 % \xB7 \u221220 % \u2192 +25 % \xB7 \u221230 % \u2192 +42,9 % \xB7 \u221250 % \u2192 +100 %. Kleines Risiko pro Trade d\xE4mpft Drawdowns.",
      tr: "Kay\u0131plar toparlanmak i\xE7in daha b\xFCy\xFCk % kazan\xE7 ister. Ders 8: \u2212%10 \u2192 +%11,1 \xB7 \u2212%20 \u2192 +%25 \xB7 \u2212%30 \u2192 +%42,9 \xB7 \u2212%50 \u2192 +%100. \u0130\u015Flem ba\u015F\u0131na k\xFC\xE7\xFCk risk d\xFC\u015F\xFC\u015Fleri yumu\u015Fat\u0131r."
    },
    keywords: {
      en: ["drawdown", "recovery", "compound", "small risk"],
      de: ["drawdown", "erholung", "verlustserie", "kleines risiko"],
      tr: ["d\xFC\u015F\xFC\u015F", "toparlanma", "k\xFC\xE7\xFCk risk"]
    },
    link: { path: "/#lesson8", label: { en: "Lesson 8", de: "Lektion 8", tr: "Ders 8" } },
    related: ["risk-first", "risk-percent", "journal-why"]
  },
  {
    id: "journal-why",
    q: {
      en: "Why keep a trading journal?",
      de: "Warum ein Trading-Journal f\xFChren?",
      tr: "Neden i\u015Flem g\xFCnl\xFC\u011F\xFC tutulur?"
    },
    a: {
      en: "Log every trade (including losses), measure results in R, note rule breaks, review weekly. Lotwise Journal stores data only in your browser. Lesson 9.",
      de: "Jeden Trade loggen (auch Verluste), in R messen, Regelbr\xFCche notieren, w\xF6chentlich reviewen. Das Lotwise-Journal speichert nur lokal im Browser. Lektion 9.",
      tr: "Her i\u015Flemi kaydedin (kay\u0131plar dahil), sonucu R ile \xF6l\xE7\xFCn, kural ihlallerini not edin, haftal\u0131k g\xF6zden ge\xE7irin. Lotwise G\xFCnl\xFCk yaln\u0131zca taray\u0131c\u0131da saklar. Ders 9."
    },
    keywords: {
      en: ["journal", "log", "statistics", "review", "r multiple"],
      de: ["journal", "tagebuch", "statistik", "review", "r"],
      tr: ["g\xFCnl\xFCk", "journal", "istatistik", "inceleme"]
    },
    link: { path: "/journal/", label: { en: "Open Journal", de: "Journal \xF6ffnen", tr: "G\xFCnl\xFC\u011F\xFC a\xE7" } },
    related: ["privacy-local", "replay-practice", "drawdown"]
  },
  {
    id: "risk-percent",
    q: {
      en: "What does the risk % field mean?",
      de: "Was bedeutet das Risiko-%-Feld?",
      tr: "Risk % alan\u0131 ne anlama gelir?"
    },
    a: {
      en: "How much of your account you accept to lose if the stop is hit. Many traders use about 0.5\u20132%. You can also enter a fixed USDT risk.",
      de: "Wie viel vom Konto du verlieren willst, wenn der Stop erreicht wird. Viele Trader nehmen etwa 0,5\u20132 %. Alternativ festen USDT-Betrag eintragen.",
      tr: "Stop \xE7al\u0131\u015F\u0131rsa hesab\u0131n ne kadar\u0131n\u0131 kaybetmeyi kabul etti\u011Finiz. Bir\xE7ok trader yakla\u015F\u0131k %0,5\u20132 kullan\u0131r. Sabit USDT riski de girebilirsiniz."
    },
    keywords: {
      en: ["risk percent", "risk %", "account risk", "hint"],
      de: ["risiko %", "risikoprozent", "konto", "hinweis"],
      tr: ["risk %", "y\xFCzde", "hesap riski"]
    },
    link: { path: "/#", label: { en: "Calculator \xB7 risk field (?)", de: "Rechner \xB7 Risiko-Feld (?)", tr: "Hesaplay\u0131c\u0131 \xB7 risk alan\u0131 (?)" } },
    related: ["position-size", "risk-first", "equity-field"]
  },
  {
    id: "equity-field",
    q: {
      en: "What is account size / equity in the calculator?",
      de: "Was ist Kontogr\xF6\xDFe / Equity im Rechner?",
      tr: "Hesaplay\u0131c\u0131da hesap b\xFCy\xFCkl\xFC\u011F\xFC / equity nedir?"
    },
    a: {
      en: "The money in your futures account that you trade with (balance or equity). Risk % is taken from this number.",
      de: "Das Geld auf deinem Futures-Konto, mit dem du handelst (Guthaben bzw. Equity). Das Risiko-% bezieht sich darauf.",
      tr: "\u0130\u015Flem yapt\u0131\u011F\u0131n\u0131z vadeli hesaptaki para (bakiye veya \xF6zkaynak). Risk % bu tutardan al\u0131n\u0131r."
    },
    keywords: {
      en: ["equity", "balance", "account size", "capital"],
      de: ["equity", "guthaben", "kontogr\xF6\xDFe", "kapital"],
      tr: ["equity", "bakiye", "hesap", "sermaye"]
    },
    link: { path: "/#", label: { en: "Calculator", de: "Rechner", tr: "Hesaplay\u0131c\u0131" } },
    related: ["risk-percent", "position-size"]
  },
  {
    id: "entry-stop-hints",
    q: {
      en: "What are entry and stop in the calculator?",
      de: "Was sind Entry und Stop im Rechner?",
      tr: "Hesaplay\u0131c\u0131da giri\u015F ve stop nedir?"
    },
    a: {
      en: "Entry is the (planned) open price. Stop is where you exit if wrong: long below entry, short above. Tap the ? next to each field for the built-in explanation.",
      de: "Entry ist der (geplante) Einstiegspreis. Stop ist der Ausstieg, wenn die Idee falsch ist: Long darunter, Short dar\xFCber. Tippe auf ? neben dem Feld f\xFCr die Erkl\xE4rung.",
      tr: "Giri\u015F, (planlanan) a\xE7\u0131l\u0131\u015F fiyat\u0131d\u0131r. Stop, fikir yanl\u0131\u015Fsa \xE7\u0131k\u0131\u015F noktas\u0131d\u0131r: long\u2019da alt\u0131nda, short\u2019ta \xFCst\xFCnde. Her alan\u0131n yan\u0131ndaki ? a\xE7\u0131klamay\u0131 a\xE7ar."
    },
    keywords: {
      en: ["entry", "stop", "explain", "hint", "?"],
      de: ["entry", "einstieg", "stop", "erkl\xE4ren", "hinweis"],
      tr: ["giri\u015F", "entry", "stop", "a\xE7\u0131kla"]
    },
    link: { path: "/#", label: { en: "Calculator", de: "Rechner", tr: "Hesaplay\u0131c\u0131" } },
    related: ["stop-placement", "take-profit", "position-size"]
  },
  {
    id: "take-profit",
    q: {
      en: "Is take-profit required?",
      de: "Ist ein Take-Profit Pflicht?",
      tr: "Take-profit zorunlu mu?"
    },
    a: {
      en: "No. TP is optional and only used for profit and R:R lines in the calculator. Size still comes from equity, risk and stop.",
      de: "Nein. TP ist optional und dient nur Gewinn- und R:R-Zeilen. Die Gr\xF6\xDFe kommt weiter aus Equity, Risiko und Stop.",
      tr: "Hay\u0131r. TP iste\u011Fe ba\u011Fl\u0131d\u0131r; yaln\u0131zca k\xE2r ve R:R sat\u0131rlar\u0131 i\xE7in. B\xFCy\xFCkl\xFCk yine equity, risk ve stoptan gelir."
    },
    keywords: {
      en: ["take profit", "tp", "target", "optional"],
      de: ["take profit", "tp", "ziel", "optional"],
      tr: ["take profit", "tp", "hedef", "iste\u011Fe"]
    },
    link: { path: "/#", label: { en: "Calculator \xB7 TP (?)", de: "Rechner \xB7 TP (?)", tr: "Hesaplay\u0131c\u0131 \xB7 TP (?)" } },
    related: ["risk-reward", "entry-stop-hints"]
  },
  {
    id: "leverage-field",
    q: {
      en: "What does leverage do in the calculator?",
      de: "Was macht der Hebel im Rechner?",
      tr: "Hesaplay\u0131c\u0131da kald\u0131ra\xE7 ne i\u015Fe yarar?"
    },
    a: {
      en: "It changes only the margin the exchange would lock \u2013 not your loss at the stop (unless liquidation comes first). See the ? hint on the leverage field.",
      de: "Er \xE4ndert nur die Margin, die die B\xF6rse blockieren w\xFCrde \u2013 nicht den Verlust am Stop (au\xDFer Liquidation kommt fr\xFCher). Siehe ? am Hebel-Feld.",
      tr: "Yaln\u0131zca borsan\u0131n kilitleyece\u011Fi teminat\u0131 de\u011Fi\u015Ftirir \u2013 stoptaki zarar\u0131 de\u011Fil (likidasyon \xF6nce gelmezse). Kald\u0131ra\xE7 alan\u0131ndaki ?\u2019ya bak\u0131n."
    },
    keywords: {
      en: ["leverage field", "margin locked", "hint"],
      de: ["hebel feld", "margin", "hinweis"],
      tr: ["kald\u0131ra\xE7 alan\u0131", "teminat", "ipucu"]
    },
    link: { path: "/#", label: { en: "Calculator \xB7 leverage (?)", de: "Rechner \xB7 Hebel (?)", tr: "Hesaplay\u0131c\u0131 \xB7 kald\u0131ra\xE7 (?)" } },
    related: ["leverage-vs-risk", "liquidation"]
  },
  {
    id: "lot-step",
    q: {
      en: "What is quantity step / lot size?",
      de: "Was ist Mengenschritt / Lot-Gr\xF6\xDFe?",
      tr: "Miktar ad\u0131m\u0131 / lot nedir?"
    },
    a: {
      en: "The smallest quantity change the exchange allows (e.g. 0.001 BTC). Lotwise rounds size DOWN to that step so you never risk more than planned.",
      de: "Kleinste Mengen\xE4nderung der B\xF6rse (z. B. 0,001 BTC). Lotwise rundet die Gr\xF6\xDFe darauf AB, damit du nie mehr riskierst als geplant.",
      tr: "Borsan\u0131n izin verdi\u011Fi en k\xFC\xE7\xFCk miktar de\u011Fi\u015Fimi (\xF6rn. 0,001 BTC). Lotwise b\xFCy\xFCkl\xFC\u011F\xFC a\u015Fa\u011F\u0131 yuvarlar; planlanandan fazla risk almazs\u0131n\u0131z."
    },
    keywords: {
      en: ["step", "lot", "qty step", "round down"],
      de: ["mengenschritt", "lot", "abrunden", "schritt"],
      tr: ["ad\u0131m", "lot", "yuvarlama", "miktar"]
    },
    link: { path: "/#", label: { en: "Calculator \xB7 step (?)", de: "Rechner \xB7 Schritt (?)", tr: "Hesaplay\u0131c\u0131 \xB7 ad\u0131m (?)" } },
    related: ["position-size", "min-notional"]
  },
  {
    id: "slippage",
    q: {
      en: "What is slippage?",
      de: "Was ist Slippage?",
      tr: "Kayma (slippage) nedir?"
    },
    a: {
      en: "Slippage is not a fee \u2013 it is a worse fill than planned. Entered in basis points (1 bp = 0.01%). Market and stop orders often slip a few bp.",
      de: "Slippage ist keine Geb\xFChr, sondern ein schlechterer Fill als geplant. In Basispunkten (1 bp = 0,01 %). Market- und Stop-Orders rutschen oft ein paar bp.",
      tr: "Kayma komisyon de\u011Fildir; planlanandan k\xF6t\xFC ger\xE7ekle\u015Fmedir. Baz puan cinsinden (1 bp = %0,01). Piyasa ve stop emirleri genelde birka\xE7 bp kayar."
    },
    keywords: {
      en: ["slippage", "slip", "bps", "fill"],
      de: ["slippage", "rutschen", "bp", "fill"],
      tr: ["kayma", "slippage", "bp", "ger\xE7ekle\u015Fme"]
    },
    link: { path: "/#", label: { en: "Calculator \xB7 slippage (?)", de: "Rechner \xB7 Slippage (?)", tr: "Hesaplay\u0131c\u0131 \xB7 kayma (?)" } },
    related: ["fees-eat-r", "break-even"]
  },
  {
    id: "min-notional",
    q: {
      en: "What are min quantity and min notional?",
      de: "Was sind Mindestmenge und Min.-Notional?",
      tr: "Min. miktar ve min. notional nedir?"
    },
    a: {
      en: "Exchange rules for the smallest order quantity and smallest order value (often ~5 USDT). Leave empty if unknown; pair change can load them from public market data.",
      de: "B\xF6rsenregeln f\xFCr kleinste Ordermenge und kleinsten Orderwert (oft ~5 USDT). Unbekannt \u2192 leer lassen; Paarwechsel kann sie aus \xF6ffentlichen Daten laden.",
      tr: "En k\xFC\xE7\xFCk emir miktar\u0131 ve de\u011Feri (genelde ~5 USDT) i\xE7in borsa kurallar\u0131. Bilmiyorsan\u0131z bo\u015F b\u0131rak\u0131n; parite de\u011Fi\u015Fimi herkese a\xE7\u0131k veriden doldurabilir."
    },
    keywords: {
      en: ["min qty", "min notional", "minimum order"],
      de: ["mindestmenge", "min notional", "mindestorder"],
      tr: ["min miktar", "min notional", "minimum emir"]
    },
    link: { path: "/#", label: { en: "Calculator", de: "Rechner", tr: "Hesaplay\u0131c\u0131" } },
    related: ["lot-step", "position-size"]
  },
  {
    id: "pnl-tab",
    q: {
      en: "What is the Trade PnL tab for?",
      de: "Wof\xFCr ist der Tab Gewinn/Verlust?",
      tr: "\u0130\u015Flem K/Z sekmesi ne i\xE7in?"
    },
    a: {
      en: "It reconstructs realized PnL from entry, exit, size, fees, funding and optional planned risk \u2013 useful after a trade or for what-if checks.",
      de: "Er rechnet den realisierten GuV aus Entry, Exit, Gr\xF6\xDFe, Geb\xFChren, Funding und optionalem Planrisiko \u2013 nach dem Trade oder f\xFCr Was-w\xE4re-wenn.",
      tr: "Giri\u015F, \xE7\u0131k\u0131\u015F, b\xFCy\xFCkl\xFCk, komisyon, funding ve iste\u011Fe ba\u011Fl\u0131 planlanan riskten ger\xE7ekle\u015Fen K/Z\u2019yi hesaplar \u2013 i\u015Flem sonras\u0131 veya senaryo i\xE7in."
    },
    keywords: {
      en: ["pnl", "profit", "loss", "tab", "realized"],
      de: ["guv", "gewinn", "verlust", "tab", "pnl"],
      tr: ["k/z", "k\xE2r", "zarar", "sekme", "pnl"]
    },
    link: { path: "/#", label: { en: "Calculator \xB7 Trade PnL", de: "Rechner \xB7 Gewinn/Verlust", tr: "Hesaplay\u0131c\u0131 \xB7 K/Z" } },
    related: ["break-even", "fees-eat-r", "journal-why"]
  },
  {
    id: "break-even",
    q: {
      en: "What is the break-even tab?",
      de: "Was macht der Break-even-Tab?",
      tr: "Ba\u015Fa ba\u015F sekmesi ne yapar?"
    },
    a: {
      en: "It shows the exit price needed to cover fees (and optional slippage/funding) so the trade is flat after costs.",
      de: "Er zeigt den Exit-Preis, der Geb\xFChren (und optional Slippage/Funding) deckt, damit der Trade nach Kosten \xB10 ist.",
      tr: "Maliyetler sonras\u0131 ba\u015Fa ba\u015F i\xE7in gereken \xE7\u0131k\u0131\u015F fiyat\u0131n\u0131 g\xF6sterir (komisyon ve iste\u011Fe ba\u011Fl\u0131 kayma/funding)."
    },
    keywords: {
      en: ["break even", "breakeven", "cover fees"],
      de: ["break-even", "breakeven", "kosten decken"],
      tr: ["ba\u015Fa ba\u015F", "break even", "komisyon"]
    },
    link: { path: "/#", label: { en: "Calculator \xB7 Break-even", de: "Rechner \xB7 Break-even", tr: "Hesaplay\u0131c\u0131 \xB7 Ba\u015Fa ba\u015F" } },
    related: ["fees-eat-r", "pnl-tab", "slippage"]
  },
  {
    id: "live-only",
    q: {
      en: "Why are Bybit, MEXC and BingX live only?",
      de: "Warum sind Bybit, MEXC und BingX nur Live?",
      tr: "Bybit, MEXC ve BingX neden yaln\u0131zca Canl\u0131?"
    },
    a: {
      en: "Their public REST candle APIs are blocked by browser CORS from a static site, so Replay cannot load history. Live WebSocket prices still work. Lotwise may show borrowed OKX/Binance history for the chart while you trade on the live venue.",
      de: "Ihre \xF6ffentlichen REST-Kerzen-APIs blockiert der Browser per CORS von einer statischen Seite \u2013 Replay kann keinen Verlauf laden. Live-WebSocket-Kurse funktionieren. Der Chart kann OKX-/Binance-Verlauf zeigen, w\xE4hrend du live an der gew\xE4hlten B\xF6rse \xFCbst.",
      tr: "Herkese a\xE7\u0131k REST mum API\u2019leri statik siteden taray\u0131c\u0131 CORS ile engellenir; Replay ge\xE7mi\u015F y\xFCkleyemez. Canl\u0131 WebSocket fiyatlar\u0131 \xE7al\u0131\u015F\u0131r. Siz canl\u0131 borsada i\u015Flem yaparken grafik OKX/Binance ge\xE7mi\u015Fi g\xF6sterebilir."
    },
    keywords: {
      en: ["live only", "bybit", "mexc", "bingx", "cors", "replay unavailable"],
      de: ["nur live", "live only", "bybit", "mexc", "bingx", "cors", "replay"],
      tr: ["yaln\u0131zca canl\u0131", "live only", "bybit", "mexc", "bingx", "cors", "replay"]
    },
    link: { path: "/trade/", label: { en: "Practice \xB7 exchanges", de: "\xDCben \xB7 B\xF6rsen", tr: "Pratik \xB7 borsalar" } },
    related: ["exchange-blocked", "replay-practice", "paper-vs-real"]
  },
  {
    id: "exchange-blocked",
    q: {
      en: "Why does an exchange show as blocked or fall back to OKX?",
      de: "Warum gilt eine B\xF6rse als gesperrt oder wechselt zu OKX?",
      tr: "Bir borsa neden engelli g\xF6r\xFCn\xFCr veya OKX\u2019e d\xFC\u015Fer?"
    },
    a: {
      en: "Some regions get HTTP 451/403 from a venue, or the browser cannot reach it (network). Lotwise marks that and can fall back to OKX for market data. You can reselect the venue manually when it works again.",
      de: "In manchen Regionen antwortet die B\xF6rse mit HTTP 451/403, oder der Browser erreicht sie nicht. Lotwise merkt das und kann f\xFCr Marktdaten auf OKX ausweichen. Du kannst die B\xF6rse manuell wieder w\xE4hlen, wenn sie erreichbar ist.",
      tr: "Baz\u0131 b\xF6lgelerde borsa HTTP 451/403 d\xF6ner veya taray\u0131c\u0131 ula\u015Famaz. Lotwise bunu i\u015Faretler ve piyasa verisi i\xE7in OKX\u2019e d\xFC\u015Febilir. Yeniden eri\u015Filince borsay\u0131 elle se\xE7ebilirsiniz."
    },
    keywords: {
      en: ["blocked", "451", "forbidden", "fallback", "okx", "unavailable", "geo"],
      de: ["gesperrt", "451", "nicht erreichbar", "fallback", "okx", "standort"],
      tr: ["engelli", "451", "eri\u015Filemiyor", "yedek", "okx", "konum"]
    },
    link: { path: "/trade/", label: { en: "Practice", de: "\xDCben", tr: "Pratik" } },
    related: ["live-only", "privacy-exchanges", "paper-vs-real"]
  },
  {
    id: "stop-before-liq",
    q: {
      en: "Why must the stop be before liquidation?",
      de: "Warum muss der Stop vor der Liquidation liegen?",
      tr: "Stop neden likidasyondan \xF6nce olmal\u0131?"
    },
    a: {
      en: "If liquidation hits first, the exchange closes you and you can lose the whole margin \u2013 your planned stop never fills. Practice refuses stops behind estimated liquidation on isolated margin.",
      de: "Kommt die Liquidation zuerst, schlie\xDFt die B\xF6rse dich und die ganze Margin kann weg sein \u2013 dein geplanter Stop greift nicht. \xDCben lehnt Stops hinter der gesch\xE4tzten Liquidation ab.",
      tr: "Likidasyon \xF6nce gelirse borsa kapat\u0131r ve t\xFCm teminat gidebilir \u2013 planlanan stop \xE7al\u0131\u015Fmaz. Pratik, tahmini likidasyonun arkas\u0131ndaki stoplar\u0131 reddeder."
    },
    keywords: {
      en: ["stop before", "liquidation first", "isolated"],
      de: ["stop vorher", "liquidation zuerst", "isolated"],
      tr: ["stop \xF6nce", "likidasyon \xF6nce", "izole"]
    },
    link: { path: "/#lesson6", label: { en: "Lesson 6", de: "Lektion 6", tr: "Ders 6" } },
    related: ["liquidation", "leverage-vs-risk", "isolated-margin"]
  },
  {
    id: "isolated-margin",
    q: {
      en: "What margin mode does Practice assume?",
      de: "Welchen Margin-Modus nimmt \xDCben an?",
      tr: "Pratik hangi teminat modunu varsayar?"
    },
    a: {
      en: "Isolated margin. Liquidation is estimated; at liquidation the whole margin for that position can be lost.",
      de: "Isolated Margin. Liquidation ist gesch\xE4tzt; bei Liquidation kann die gesamte Margin dieser Position verloren gehen.",
      tr: "\u0130zole teminat. Likidasyon tahmindir; likidasyonda o pozisyonun t\xFCm teminat\u0131 gidebilir."
    },
    keywords: {
      en: ["isolated", "cross", "margin mode"],
      de: ["isolated", "cross", "margin modus"],
      tr: ["izole", "cross", "teminat modu"]
    },
    link: { path: "/trade/", label: { en: "Practice", de: "\xDCben", tr: "Pratik" } },
    related: ["liquidation", "paper-vs-real"]
  },
  {
    id: "privacy-local",
    q: {
      en: "Does Lotwise send or store my data on a server?",
      de: "Sendet oder speichert Lotwise meine Daten auf einem Server?",
      tr: "Lotwise verilerimi sunucuya g\xF6nderir veya saklar m\u0131?"
    },
    a: {
      en: "No server-side account. Calculator and journal data stay in your browser (e.g. localStorage). Market prices are fetched from public exchange APIs in your browser. The help assistant keeps chat only until you close it \u2013 nothing is uploaded.",
      de: "Kein Server-Konto. Rechner- und Journaldaten bleiben im Browser (z. B. localStorage). Kurse holt dein Browser von \xF6ffentlichen B\xF6rsen-APIs. Der Hilfe-Assistent beh\xE4lt den Chat nur bis zum Schlie\xDFen \u2013 nichts wird hochgeladen.",
      tr: "Sunucu hesab\u0131 yok. Hesaplay\u0131c\u0131 ve g\xFCnl\xFCk verileri taray\u0131c\u0131da kal\u0131r (\xF6rn. localStorage). Fiyatlar\u0131 taray\u0131c\u0131n\u0131z herkese a\xE7\u0131k borsa API\u2019lerinden al\u0131r. Yard\u0131m asistan\u0131 sohbeti yaln\u0131zca kapatana kadar tutar \u2013 hi\xE7bir \u015Fey y\xFCklenmez."
    },
    keywords: {
      en: ["privacy", "localStorage", "server", "tracking", "cookies", "gdpr", "send data", "upload", "no server"],
      de: ["datenschutz", "localStorage", "server", "tracking", "cookies", "dsgvo", "daten senden", "hochladen"],
      tr: ["gizlilik", "localStorage", "sunucu", "\xE7erez", "takip", "veri g\xF6nderme", "y\xFCkleme"]
    },
    link: { path: "/datenschutz/", label: { en: "Privacy policy", de: "Datenschutz", tr: "Gizlilik" } },
    related: ["paper-vs-real", "privacy-exchanges", "what-is-lotwise"]
  },
  {
    id: "privacy-exchanges",
    q: {
      en: "Which exchange data does the site load?",
      de: "Welche B\xF6rsendaten l\xE4dt die Seite?",
      tr: "Site hangi borsa verilerini y\xFCkler?"
    },
    a: {
      en: "Public market data from venues such as Binance, OKX, Bybit and others \u2013 for charts and examples only. That is not order placement.",
      de: "\xD6ffentliche Marktdaten von B\xF6rsen wie Binance, OKX, Bybit u. a. \u2013 nur f\xFCr Charts und Beispiele. Das ist keine Orderausf\xFChrung.",
      tr: "Binance, OKX, Bybit ve di\u011Ferlerinden herkese a\xE7\u0131k piyasa verisi \u2013 yaln\u0131zca grafik ve \xF6rnekler i\xE7in. Emir g\xF6nderimi de\u011Fildir."
    },
    keywords: {
      en: ["exchange api", "binance", "okx", "market data"],
      de: ["b\xF6rsen api", "binance", "okx", "marktdaten"],
      tr: ["borsa api", "binance", "okx", "piyasa verisi"]
    },
    link: { path: "/datenschutz/", label: { en: "Privacy", de: "Datenschutz", tr: "Gizlilik" } },
    related: ["live-only", "exchange-blocked", "paper-vs-real"]
  },
  {
    id: "what-is-lotwise",
    q: {
      en: "What is Lotwise?",
      de: "Was ist Lotwise?",
      tr: "Lotwise nedir?"
    },
    a: {
      en: "A free, open-source learning tool: position-size calculator, paper trading with charts, and a journal. No signals, no auto-trading, no investment advice.",
      de: "Ein kostenloses Open-Source-Lernwerkzeug: Positionsgr\xF6\xDFen-Rechner, Paper-Trading mit Charts und Journal. Keine Signale, kein Auto-Trading, keine Anlageberatung.",
      tr: "\xDCcretsiz, a\xE7\u0131k kaynak \xF6\u011Frenme arac\u0131: pozisyon boyutu hesaplay\u0131c\u0131, grafiklerle paper trading ve g\xFCnl\xFCk. Sinyal, otomatik i\u015Flem veya yat\u0131r\u0131m tavsiyesi yok."
    },
    keywords: {
      en: ["what is", "about", "lotwise", "tool"],
      de: ["was ist", "\xFCber", "lotwise", "werkzeug"],
      tr: ["nedir", "hakk\u0131nda", "lotwise", "ara\xE7"]
    },
    link: { path: "/#", label: { en: "Home / calculator", de: "Start / Rechner", tr: "Ana sayfa / hesaplay\u0131c\u0131" } },
    related: ["paper-vs-real", "no-signals", "privacy-local"]
  },
  {
    id: "no-signals",
    q: {
      en: "Does Lotwise give trading signals?",
      de: "Gibt Lotwise Trading-Signale?",
      tr: "Lotwise al\u0131m-sat\u0131m sinyali verir mi?"
    },
    a: {
      en: "No. Lotwise never recommends what to buy or sell. It only helps you size risk and practice process. For risk math, use the calculator.",
      de: "Nein. Lotwise empfiehlt nie, was du kaufen oder verkaufen sollst. Es hilft nur bei Risiko und \xDCbung. F\xFCr die Rechnung: Rechner nutzen.",
      tr: "Hay\u0131r. Lotwise ne al\u0131p sataca\u011F\u0131n\u0131z\u0131 \xF6nermez. Yaln\u0131zca risk boyutland\u0131rma ve s\xFCre\xE7 prati\u011Fi i\xE7indir. Hesap i\xE7in hesaplay\u0131c\u0131y\u0131 kullan\u0131n."
    },
    keywords: {
      en: ["signals", "advice", "recommendation", "alert"],
      de: ["signale", "empfehlung", "anlageberatung", "tipp"],
      tr: ["sinyal", "tavsiye", "\xF6neri", "alert"]
    },
    link: { path: "/#", label: { en: "Calculator", de: "Rechner", tr: "Hesaplay\u0131c\u0131" } },
    related: ["paper-vs-real", "what-is-lotwise", "position-size"]
  },
  {
    id: "contact-help",
    q: {
      en: "How can I contact you?",
      de: "Wie kann ich euch kontaktieren?",
      tr: "Size nas\u0131l ula\u015Fabilirim?"
    },
    a: {
      en: "Use the Contact page (GitHub issues / Fiverr). This help box only answers from the built-in FAQ \u2013 it does not send messages.",
      de: "\xDCber die Kontaktseite (GitHub Issues / Fiverr). Dieses Hilfefenster beantwortet nur die eingebaute FAQ \u2013 es sendet keine Nachrichten.",
      tr: "\u0130leti\u015Fim sayfas\u0131ndan (GitHub issues / Fiverr). Bu yard\u0131m kutusu yaln\u0131zca yerle\u015Fik SSS\u2019den yan\u0131tlar \u2013 mesaj g\xF6ndermez."
    },
    keywords: {
      en: ["contact", "email", "support", "write"],
      de: ["kontakt", "email", "support", "schreiben"],
      tr: ["ileti\u015Fim", "e-posta", "destek", "yaz"]
    },
    link: { path: "/kontakt/", label: { en: "Contact", de: "Kontakt", tr: "\u0130leti\u015Fim" } },
    related: ["privacy-local", "what-is-lotwise"]
  },
  {
    id: "paper-orders",
    q: {
      en: "How does paper trading work?",
      de: "Wie funktioniert Paper-Trading?",
      tr: "Paper trading nas\u0131l \xE7al\u0131\u015F\u0131r?"
    },
    a: {
      en: "On Practice (Live), you open simulated longs/shorts with virtual equity against public prices. Nothing is sent to an exchange as a real order. Journal entries can be saved locally.",
      de: "Unter \xDCben (Live) er\xF6ffnest du simulierte Longs/Shorts mit virtuellem Equity gegen \xF6ffentliche Kurse. Es geht keine echte Order an eine B\xF6rse. Journal-Eintr\xE4ge k\xF6nnen lokal gespeichert werden.",
      tr: "Pratik (Canl\u0131) alt\u0131nda sanal equity ile herkese a\xE7\u0131k fiyatlara kar\u015F\u0131 sim\xFCle long/short a\xE7ars\u0131n\u0131z. Borsaya ger\xE7ek emir gitmez. G\xFCnl\xFCk kay\u0131tlar\u0131 yerelde saklanabilir."
    },
    keywords: {
      en: ["paper trading", "practice", "virtual", "simulate"],
      de: ["paper trading", "\xFCben", "virtuell", "simul"],
      tr: ["paper trading", "pratik", "sanal", "sim\xFCle"]
    },
    link: { path: "/trade/", label: { en: "Practice", de: "\xDCben", tr: "Pratik" } },
    related: ["paper-vs-real", "replay-practice", "journal-why"]
  },
  {
    id: "what-is-cpi",
    q: {
      en: "What is CPI?",
      de: "Was ist CPI?",
      tr: "CPI nedir?"
    },
    a: {
      en: "CPI (Consumer Price Index) measures US consumer inflation. Lotwise lists official BLS release times on Markets today. Large moves in gold and crypto are possible on the release \u2013 that is information, not a signal.",
      de: "CPI (Consumer Price Index) misst die Inflation in den USA. Lotwise listet die offiziellen BLS-Termine unter Markt heute. Am Termin sind gro\xDFe Kursbewegungen bei Gold und Krypto m\xF6glich \u2013 das ist Information, kein Signal.",
      tr: "CPI (Consumer Price Index) ABD t\xFCketici enflasyonunu \xF6l\xE7er. Lotwise resmi BLS saatlerini Piyasa bug\xFCn\u2019de listeler. A\xE7\u0131klamada alt\u0131n ve kripto\u2019da b\xFCy\xFCk hareketler olabilir \u2013 bu bilgi, sinyal de\u011Fildir."
    },
    keywords: {
      en: ["cpi", "inflation", "consumer price", "bls"],
      de: ["cpi", "inflation", "verbraucherpreise"],
      tr: ["cpi", "enflasyon", "t\xFCketici"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bug\xFCn" } },
    related: ["what-is-nfp", "what-is-fomc", "markets-today"]
  },
  {
    id: "what-is-nfp",
    q: {
      en: "What is NFP?",
      de: "Was ist NFP?",
      tr: "NFP nedir?"
    },
    a: {
      en: "NFP usually means the US Employment Situation report (nonfarm payrolls) from BLS. Official dates are on Markets today. It often moves the US dollar, gold and crypto \u2013 still not a trade signal.",
      de: "NFP meint meist den US-Arbeitsmarktbericht (Employment Situation) von BLS. Offizielle Termine stehen unter Markt heute. Er bewegt oft US-Dollar, Gold und Krypto \u2013 trotzdem kein Handelssignal.",
      tr: "NFP genellikle BLS\u2019nin ABD istihdam raporunu (Employment Situation) kasteder. Resmi tarihler Piyasa bug\xFCn\u2019de. Dolar, alt\u0131n ve kriptoyu s\u0131k hareket ettirir \u2013 yine de i\u015Flem sinyali de\u011Fildir."
    },
    keywords: {
      en: ["nfp", "payrolls", "employment", "jobs"],
      de: ["nfp", "arbeitsmarkt", "besch\xE4ftigung", "payroll"],
      tr: ["nfp", "istihdam", "istihdam raporu", "i\u015Fsizlik"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bug\xFCn" } },
    related: ["what-is-cpi", "what-is-fomc"]
  },
  {
    id: "what-is-fomc",
    q: {
      en: "What is FOMC?",
      de: "Was ist FOMC?",
      tr: "FOMC nedir?"
    },
    a: {
      en: "The FOMC is the Federal Reserve committee that sets US interest rates. Lotwise shows official meeting/decision times from federalreserve.gov on Markets today. Moves can be large; Lotwise never recommends a direction.",
      de: "Das FOMC ist der Zinssausschuss der US-Notenbank. Lotwise zeigt offizielle Termine von federalreserve.gov unter Markt heute. Bewegungen k\xF6nnen gro\xDF sein; Lotwise empfiehlt keine Richtung.",
      tr: "FOMC, ABD Merkez Bankas\u0131\u2019n\u0131n faiz karar\u0131n\u0131 alan komitedir. Lotwise federalreserve.gov\u2019daki resmi saatleri Piyasa bug\xFCn\u2019de g\xF6sterir. Hareketler b\xFCy\xFCk olabilir; Lotwise y\xF6n \xF6nermez."
    },
    keywords: {
      en: ["fomc", "fed", "rate decision", "interest rate"],
      de: ["fomc", "fed", "zinsentscheid", "notenbank"],
      tr: ["fomc", "fed", "faiz", "merkez bankas\u0131"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bug\xFCn" } },
    related: ["what-is-cpi", "what-is-nfp"]
  },
  {
    id: "prior-day-high",
    q: {
      en: "What does prior-day high mean?",
      de: "Was bedeutet Vortag-Hoch?",
      tr: "\xD6nceki g\xFCn y\xFCksek ne demek?"
    },
    a: {
      en: "Prior-day high/low are the highest and lowest traded prices of the previous UTC day (00:00\u201324:00 UTC). They are past facts on Markets today, not a forecast or signal.",
      de: "Vortag-Hoch/-Tief sind der h\xF6chste und tiefste gehandelte Preis des vorherigen UTC-Tages (00:00\u201324:00 UTC). Auf Markt heute sind das vergangene Fakten, keine Vorhersage und kein Signal.",
      tr: "\xD6nceki g\xFCn y\xFCksek/d\xFC\u015F\xFCk, bir \xF6nceki UTC g\xFCn\xFCn\xFCn (00:00\u201324:00 UTC) en y\xFCksek ve en d\xFC\u015F\xFCk i\u015Flem fiyat\u0131d\u0131r. Piyasa bug\xFCn\u2019de ge\xE7mi\u015F bilgidir; tahmin veya sinyal de\u011Fildir."
    },
    keywords: {
      en: ["prior day", "yesterday high", "previous day", "high low"],
      de: ["vortag", "vortag-hoch", "gestern", "hoch tief"],
      tr: ["\xF6nceki g\xFCn", "d\xFCn", "y\xFCksek", "d\xFC\u015F\xFCk"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bug\xFCn" } },
    related: ["which-session", "markets-today"]
  },
  {
    id: "which-session",
    q: {
      en: "Which session is active now?",
      de: "Welche Session ist gerade?",
      tr: "\u015Eu an hangi seans?"
    },
    a: {
      en: "On Markets today, sessions are in UTC: Asia 00\u201308, London 07\u201316, New York 13\u201322. Overlaps are possible (e.g. London and New York). The live session(s) are marked on each market card.",
      de: "Unter Markt heute gelten Sessions in UTC: Asien 00\u201308, London 07\u201316, New York 13\u201322. \xDCberlappungen sind m\xF6glich. Die laufende(n) Session(s) sind auf jeder Marktkarte markiert.",
      tr: "Piyasa bug\xFCn\u2019de seanslar UTC\u2019dir: Asya 00\u201308, Londra 07\u201316, New York 13\u201322. \xC7ak\u0131\u015Fmalar olabilir. Canl\u0131 seans(lar) her piyasa kart\u0131nda i\u015Faretlenir."
    },
    keywords: {
      en: ["session", "asia", "london", "new york", "utc", "which session"],
      de: ["session", "asien", "london", "new york", "sitzung"],
      tr: ["seans", "asya", "londra", "new york", "oturum"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bug\xFCn" } },
    related: ["prior-day-high", "markets-today"]
  },
  {
    id: "markets-today",
    q: {
      en: "What is Markets today?",
      de: "Was ist Markt heute?",
      tr: "Piyasa bug\xFCn nedir?"
    },
    a: {
      en: "Markets today shows factual highs/lows, session ranges and a static US calendar for BTC, ETH, gold and silver. No signals and no recommendations. Prices need a network; the calendar works offline.",
      de: "Markt heute zeigt Fakten zu Hoch/Tief, Sessions und einen statischen US-Kalender f\xFCr BTC, ETH, Gold und Silber. Keine Signale und keine Empfehlungen. Preise brauchen Netz; der Kalender funktioniert offline.",
      tr: "Piyasa bug\xFCn; BTC, ETH, alt\u0131n ve g\xFCm\xFC\u015F i\xE7in y\xFCksek/d\xFC\u015F\xFCk, seans aral\u0131klar\u0131 ve sabit ABD takvimini g\xF6sterir. Sinyal ve \xF6neri yoktur. Fiyatlar a\u011F ister; takvim \xE7evrimd\u0131\u015F\u0131 \xE7al\u0131\u015F\u0131r."
    },
    keywords: {
      en: ["markets today", "gold", "silver", "calendar", "session"],
      de: ["markt heute", "gold", "silber", "kalender", "session"],
      tr: ["piyasa bug\xFCn", "alt\u0131n", "g\xFCm\xFC\u015F", "takvim", "seans"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bug\xFCn" } },
    related: ["what-is-cpi", "prior-day-high", "which-session"]
  }
];
