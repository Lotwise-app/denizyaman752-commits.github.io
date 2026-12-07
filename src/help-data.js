/**
 * Offline help knowledge base (EN/DE/TR). No network, no AI.
 * Each entry: id, q/a per language, keywords, link href+label, related ids.
 */
var LOTWISE_HELP_DATA = [
  {
    id: "position-size",
    q: {
      en: "How do I calculate position size?",
      de: "Wie berechne ich die Positionsgröße?",
      tr: "Pozisyon büyüklüğünü nasıl hesaplarım?"
    },
    a: {
      en: "Pick how much of your account you may lose if the stop hits (e.g. 1%). Enter entry and stop-loss. Lotwise sizes the position so that loss at the stop matches that risk. Leverage only changes margin, not that risk.",
      de: "Lege fest, wie viel vom Konto du verlieren darfst, wenn der Stop greift (z. B. 1 %). Trage Entry und Stop-Loss ein. Lotwise berechnet die Positionsgröße so, dass der Verlust am Stop diesem Risiko entspricht. Der Hebel ändert nur die Margin, nicht dieses Risiko.",
      tr: "Stop çalışırsa hesabın ne kadarını kaybedebileceğinizi seçin (örn. %1). Giriş ve stop-loss girin. Lotwise, stoptaki zarar bu riske eşit olacak şekilde pozisyon büyüklüğünü hesaplar. Kaldıraç yalnızca teminatı değiştirir, bu riski değil."
    },
    keywords: {
      en: ["position", "size", "risk", "calculate", "qty", "how much"],
      de: ["positionsgröße", "größe", "risiko", "berechnen", "menge", "rechnen"],
      tr: ["pozisyon", "büyüklük", "risk", "hesapla", "miktar"]
    },
    link: { path: "/#", label: { en: "Open calculator", de: "Rechner öffnen", tr: "Hesaplayıcıyı aç" } },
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
      en: "On futures, liquidation is when the exchange closes your position because margin is nearly gone. On isolated margin it is roughly Long ≈ Entry × (1 − 1/leverage + maintenance) and Short ≈ Entry × (1 + 1/leverage − maintenance). Treat Lotwise’s number as an estimate – each venue differs. Put your stop clearly before liquidation. Example (lesson 6): Long 50,000 · 10× · 0.5% maintenance → liq ≈ 45,250.",
      de: "Bei Futures schließt die Börse deine Position, wenn die Margin fast aufgebraucht ist. Bei isolierter Margin gilt grob Long ≈ Entry × (1 − 1/Hebel + Wartungsmargin) und Short ≈ Entry × (1 + 1/Hebel − Wartungsmargin). Die Lotwise-Zahl ist eine Schätzung – Börsen rechnen unterschiedlich. Stop deutlich vor der Liquidation setzen. Beispiel (Lektion 6): Long 50.000 · 10× · 0,5 % Wartung → Liq ≈ 45.250.",
      tr: "Vadeli işlemlerde teminat neredeyse bitince borsa pozisyonu kapatır. İzole teminatta kabaca Long ≈ Giriş × (1 − 1/kaldıraç + bakım) ve Short ≈ Giriş × (1 + 1/kaldıraç − bakım). Lotwise değeri tahmindir – borsalar farklı hesaplar. Stop’u likidasyondan önce koyun. Örnek (ders 6): Long 50.000 · 10× · %0,5 bakım → tasfiye ≈ 45.250."
    },
    keywords: {
      en: ["liquidation", "liq", "margin call", "wiped", "leverage"],
      de: ["liquidation", "liquidierung", "liq", "hebel", "margin"],
      tr: ["likidasyon", "likidite", "teminat", "kaldıraç"]
    },
    link: { path: "/#lesson6", label: { en: "Lesson 6 · Leverage & liquidation", de: "Lektion 6 · Hebel & Liquidation", tr: "Ders 6 · Kaldıraç ve likidasyon" } },
    related: ["leverage-vs-risk", "stop-before-liq", "isolated-margin"]
  },
  {
    id: "replay-practice",
    q: {
      en: "How do I practice with Replay?",
      de: "Wie übe ich mit Replay?",
      tr: "Replay ile nasıl pratik yaparım?"
    },
    a: {
      en: "On Practice, switch to Replay, pick a past start time and Load. Step candle by candle. Set stop and target before you enter. Review after at least ~20 trades with fixed risk – not after one lucky win.",
      de: "Unter Üben auf Replay stellen, Startzeit wählen und Laden. Kerze für Kerze steppen. Stop und Ziel vor dem Einstieg setzen. Erst nach mindestens ~20 Trades mit festem Risiko auswerten – nicht nach einem Glückstreffer.",
      tr: "Pratik’te Replay’e geçin, geçmiş bir başlangıç seçip Yükle’ye basın. Mum mum ilerleyin. Girişten önce stop ve hedef koyun. En az ~20 sabit riskli işlemden sonra değerlendirin – tek şanslı kazançtan sonra değil."
    },
    keywords: {
      en: ["replay", "practice", "history", "candles", "step", "backtest"],
      de: ["replay", "üben", "übung", "kerzen", "steppen", "vergangen"],
      tr: ["replay", "pratik", "geçmiş", "mum", "adım"]
    },
    link: { path: "/trade/", label: { en: "Open Practice / Replay", de: "Üben / Replay öffnen", tr: "Pratik / Replay’i aç" } },
    related: ["paper-vs-real", "journal-why", "risk-first"]
  },
  {
    id: "paper-vs-real",
    q: {
      en: "Is this real money?",
      de: "Ist das echtes Geld?",
      tr: "Bu gerçek para mı?"
    },
    a: {
      en: "No. Lotwise is a calculator and paper-trading simulator. It never places real orders, never connects to your exchange wallet, and never moves real funds.",
      de: "Nein. Lotwise ist ein Rechner und Paper-Trading-Simulator. Es platziert keine echten Orders, verbindet sich nicht mit deinem Börsen-Wallet und bewegt kein echtes Geld.",
      tr: "Hayır. Lotwise bir hesaplayıcı ve paper-trading simülatörüdür. Gerçek emir göndermez, borsa cüzdanınıza bağlanmaz ve gerçek para hareket ettirmez."
    },
    keywords: {
      en: ["real money", "real orders", "demo", "paper", "virtual", "fake", "live trading"],
      de: ["echtes geld", "echte orders", "demo", "paper", "virtuell", "spielgeld"],
      tr: ["gerçek para", "gerçek emir", "demo", "paper", "sanal", "canlı işlem"]
    },
    link: { path: "/datenschutz/", label: { en: "Privacy · what we store", de: "Datenschutz · was gespeichert wird", tr: "Gizlilik · ne saklanır" } },
    related: ["what-is-lotwise", "privacy-local", "no-signals"]
  },
  {
    id: "risk-first",
    q: {
      en: "Why risk first, size second?",
      de: "Warum zuerst Risiko, dann Größe?",
      tr: "Neden önce risk, sonra büyüklük?"
    },
    a: {
      en: "Decide the USDT (or %) you can lose on one trade, then let stop distance set size. That keeps risk stable when stops are wide or tight. See lesson 1.",
      de: "Lege zuerst fest, wie viele USDT (oder %) ein Trade kosten darf – dann bestimmt der Stop-Abstand die Größe. So bleibt das Risiko stabil, egal ob der Stop eng oder weit ist. Siehe Lektion 1.",
      tr: "Önce bir işlemde kaybedebileceğiniz USDT (veya %) kararını verin; stop mesafesi büyüklüğü belirlesin. Stop dar veya geniş olsa da risk sabit kalır. Ders 1’e bakın."
    },
    keywords: {
      en: ["risk first", "lesson 1", "budget", "per trade"],
      de: ["risiko zuerst", "lektion 1", "budget", "pro trade"],
      tr: ["önce risk", "ders 1", "bütçe"]
    },
    link: { path: "/#lesson1", label: { en: "Lesson 1", de: "Lektion 1", tr: "Ders 1" } },
    related: ["position-size", "risk-percent", "drawdown"]
  },
  {
    id: "stop-placement",
    q: {
      en: "Where should I place the stop-loss?",
      de: "Wohin gehört der Stop-Loss?",
      tr: "Stop-loss nereye konur?"
    },
    a: {
      en: "At the price that proves your idea wrong – not where the loss “feels” small. Then size to that stop. Long: stop below entry. Short: stop above. Lesson 2.",
      de: "Dorthin, wo deine Idee widerlegt ist – nicht dorthin, wo der Verlust „klein wirkt“. Danach die Größe anpassen. Long: Stop unter Entry. Short: darüber. Lektion 2.",
      tr: "Fikrinizi çürüten fiyata – kayıp “küçük gelsin” diye değil. Sonra büyüklüğü buna göre ayarlayın. Long: stop girişin altında. Short: üstünde. Ders 2."
    },
    keywords: {
      en: ["stop", "stop-loss", "sl", "placement", "invalidation"],
      de: ["stop", "stop-loss", "sl", "platzierung", "ungültig"],
      tr: ["stop", "stop-loss", "sl", "geçersiz"]
    },
    link: { path: "/#lesson2", label: { en: "Lesson 2", de: "Lektion 2", tr: "Ders 2" } },
    related: ["position-size", "long-short", "stop-before-liq"]
  },
  {
    id: "risk-reward",
    q: {
      en: "What is risk/reward (R:R)?",
      de: "Was ist Risk/Reward (CRV / R:R)?",
      tr: "Risk/ödül (R:R) nedir?"
    },
    a: {
      en: "R:R compares potential win to risked amount. Higher R:R means you need fewer winners to break even (before costs). Example from lesson 3: 1R → 50% winners needed · 2R → 33.3% · 3R → 25%.",
      de: "R:R / CRV vergleicht möglichen Gewinn mit dem Risiko. Höheres R:R heißt: du brauchst weniger Treffer zum Break-even (vor Kosten). Beispiel aus Lektion 3: 1R → 50 % · 2R → 33,3 % · 3R → 25 %.",
      tr: "R:R, olası kazancı riske edilen tutarla karşılaştırır. Daha yüksek R:R, başa baş için daha az kazanan işlem demektir (maliyet öncesi). Ders 3 örneği: 1R → %50 · 2R → %33,3 · 3R → %25."
    },
    keywords: {
      en: ["rr", "r:r", "risk reward", "win rate", "crv"],
      de: ["rr", "r:r", "crv", "chance", "trefferquote"],
      tr: ["rr", "r:r", "risk ödül", "kazanma oranı"]
    },
    link: { path: "/#lesson3", label: { en: "Lesson 3", de: "Lektion 3", tr: "Ders 3" } },
    related: ["fees-eat-r", "take-profit", "position-size"]
  },
  {
    id: "fees-eat-r",
    q: {
      en: "How do fees affect my risk?",
      de: "Wie beeinflussen Gebühren mein Risiko?",
      tr: "Komisyonlar riskimi nasıl etkiler?"
    },
    a: {
      en: "Fees and slippage are charged on the whole position value, not just margin. On tight stops they can eat a large share of your planned risk. Lesson 4 example: 500 USDT position · 0.05% fee in and out = 0.50 USDT = 5% of a 10 USDT risk.",
      de: "Gebühren und Slippage gelten auf den ganzen Positionswert, nicht nur auf die Margin. Bei engen Stops fressen sie einen großen Teil deines geplanten Risikos. Beispiel Lektion 4: 500 USDT Position · 0,05 % Gebühr rein und raus = 0,50 USDT = 5 % eines 10-USDT-Risikos.",
      tr: "Komisyon ve kayma tüm pozisyon değeri üzerinden alınır, yalnızca teminattan değil. Dar stoplarda planlanan riskin büyük kısmını yer. Ders 4 örneği: 500 USDT pozisyon · %0,05 komisyon giriş ve çıkış = 0,50 USDT = 10 USDT riskin %5’i."
    },
    keywords: {
      en: ["fees", "commission", "taker", "maker", "costs"],
      de: ["gebühren", "gebühr", "taker", "maker", "kosten"],
      tr: ["komisyon", "ücret", "taker", "maker", "maliyet"]
    },
    link: { path: "/#lesson4", label: { en: "Lesson 4", de: "Lektion 4", tr: "Ders 4" } },
    related: ["slippage", "risk-reward", "break-even"]
  },
  {
    id: "long-short",
    q: {
      en: "Do Long and Short use the same rules?",
      de: "Gelten für Long und Short dieselben Regeln?",
      tr: "Long ve Short aynı kuralları mı kullanır?"
    },
    a: {
      en: "Yes for risk sizing. Long: stop below, target above. Short: stop above, target below. Plan both sides before entry. Lesson 5.",
      de: "Ja für die Risikogröße. Long: Stop unten, Ziel oben. Short: Stop oben, Ziel unten. Beide Seiten vor dem Einstieg planen. Lektion 5.",
      tr: "Risk boyutlandırmada evet. Long: stop altta, hedef üstte. Short: stop üstte, hedef altta. Girişten önce her iki tarafı planlayın. Ders 5."
    },
    keywords: {
      en: ["long", "short", "direction", "side"],
      de: ["long", "short", "richtung", "seite"],
      tr: ["long", "short", "yön", "taraf"]
    },
    link: { path: "/#lesson5", label: { en: "Lesson 5", de: "Lektion 5", tr: "Ders 5" } },
    related: ["stop-placement", "position-size", "take-profit"]
  },
  {
    id: "leverage-vs-risk",
    q: {
      en: "Does higher leverage increase my risk?",
      de: "Erhöht mehr Hebel mein Risiko?",
      tr: "Daha yüksek kaldıraç riskimi artırır mı?"
    },
    a: {
      en: "If you keep the same stop and same risk %, leverage mainly changes locked margin and how close liquidation sits. Risk in USDT at the stop stays what you set – unless liquidation hits first. Lesson 6.",
      de: "Bei gleichem Stop und gleichem Risiko-% ändert der Hebel vor allem die Margin und den Liquidationsabstand. Das USDT-Risiko am Stop bleibt – außer die Liquidation kommt früher. Lektion 6.",
      tr: "Aynı stop ve aynı risk % ile kaldıraç esas olarak kilitlenen teminatı ve likidasyon uzaklığını değiştirir. Stoptaki USDT riski sizin ayarladığınızdır – likidasyon önce gelmezse. Ders 6."
    },
    keywords: {
      en: ["leverage", "margin", "10x", "risk"],
      de: ["hebel", "leverage", "margin", "10x", "risiko"],
      tr: ["kaldıraç", "teminat", "10x", "risk"]
    },
    link: { path: "/#lesson6", label: { en: "Lesson 6", de: "Lektion 6", tr: "Ders 6" } },
    related: ["liquidation", "stop-before-liq", "risk-percent"]
  },
  {
    id: "funding",
    q: {
      en: "What is funding on perpetuals?",
      de: "Was ist Funding bei Perpetuals?",
      tr: "Perpetual’larda funding nedir?"
    },
    a: {
      en: "Longs and shorts periodically exchange funding (often every 8h; Hyperliquid is hourly). Positive rate: longs pay shorts. For longer holds, enter expected funding in Advanced. Lesson 7.",
      de: "Longs und Shorts tauschen regelmäßig Funding (oft alle 8 Std.; Hyperliquid stündlich). Positiver Satz: Longs zahlen an Shorts. Bei längerer Haltung unter Erweitert eintragen. Lektion 7.",
      tr: "Long ve short’lar düzenli funding alışverişi yapar (genelde 8 saatte bir; Hyperliquid saatlik). Pozitif oran: long’lar short’lara öder. Uzun tutuşlarda Gelişmiş’e girin. Ders 7."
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
      tr: "Neden işlem başına risk küçük tutulur?"
    },
    a: {
      en: "Losses need larger percentage gains to recover. Lesson 8: −10% → +11.1% · −20% → +25% · −30% → +42.9% · −50% → +100%. Small risk per trade softens drawdowns.",
      de: "Verluste brauchen größere %-Gewinne zur Erholung. Lektion 8: −10 % → +11,1 % · −20 % → +25 % · −30 % → +42,9 % · −50 % → +100 %. Kleines Risiko pro Trade dämpft Drawdowns.",
      tr: "Kayıplar toparlanmak için daha büyük % kazanç ister. Ders 8: −%10 → +%11,1 · −%20 → +%25 · −%30 → +%42,9 · −%50 → +%100. İşlem başına küçük risk düşüşleri yumuşatır."
    },
    keywords: {
      en: ["drawdown", "recovery", "compound", "small risk"],
      de: ["drawdown", "erholung", "verlustserie", "kleines risiko"],
      tr: ["düşüş", "toparlanma", "küçük risk"]
    },
    link: { path: "/#lesson8", label: { en: "Lesson 8", de: "Lektion 8", tr: "Ders 8" } },
    related: ["risk-first", "risk-percent", "journal-why"]
  },
  {
    id: "journal-why",
    q: {
      en: "Why keep a trading journal?",
      de: "Warum ein Trading-Journal führen?",
      tr: "Neden işlem günlüğü tutulur?"
    },
    a: {
      en: "Log every trade (including losses), measure results in R, note rule breaks, review weekly. Lotwise Journal stores data only in your browser. Lesson 9.",
      de: "Jeden Trade loggen (auch Verluste), in R messen, Regelbrüche notieren, wöchentlich reviewen. Das Lotwise-Journal speichert nur lokal im Browser. Lektion 9.",
      tr: "Her işlemi kaydedin (kayıplar dahil), sonucu R ile ölçün, kural ihlallerini not edin, haftalık gözden geçirin. Lotwise Günlük yalnızca tarayıcıda saklar. Ders 9."
    },
    keywords: {
      en: ["journal", "log", "statistics", "review", "r multiple"],
      de: ["journal", "tagebuch", "statistik", "review", "r"],
      tr: ["günlük", "journal", "istatistik", "inceleme"]
    },
    link: { path: "/journal/", label: { en: "Open Journal", de: "Journal öffnen", tr: "Günlüğü aç" } },
    related: ["privacy-local", "replay-practice", "drawdown"]
  },
  {
    id: "risk-percent",
    q: {
      en: "What does the risk % field mean?",
      de: "Was bedeutet das Risiko-%-Feld?",
      tr: "Risk % alanı ne anlama gelir?"
    },
    a: {
      en: "How much of your account you accept to lose if the stop is hit. Many traders use about 0.5–2%. You can also enter a fixed USDT risk.",
      de: "Wie viel vom Konto du verlieren willst, wenn der Stop erreicht wird. Viele Trader nehmen etwa 0,5–2 %. Alternativ festen USDT-Betrag eintragen.",
      tr: "Stop çalışırsa hesabın ne kadarını kaybetmeyi kabul ettiğiniz. Birçok trader yaklaşık %0,5–2 kullanır. Sabit USDT riski de girebilirsiniz."
    },
    keywords: {
      en: ["risk percent", "risk %", "account risk", "hint"],
      de: ["risiko %", "risikoprozent", "konto", "hinweis"],
      tr: ["risk %", "yüzde", "hesap riski"]
    },
    link: { path: "/#", label: { en: "Calculator · risk field (?)", de: "Rechner · Risiko-Feld (?)", tr: "Hesaplayıcı · risk alanı (?)" } },
    related: ["position-size", "risk-first", "equity-field"]
  },
  {
    id: "equity-field",
    q: {
      en: "What is account size / equity in the calculator?",
      de: "Was ist Kontogröße / Equity im Rechner?",
      tr: "Hesaplayıcıda hesap büyüklüğü / equity nedir?"
    },
    a: {
      en: "The money in your futures account that you trade with (balance or equity). Risk % is taken from this number.",
      de: "Das Geld auf deinem Futures-Konto, mit dem du handelst (Guthaben bzw. Equity). Das Risiko-% bezieht sich darauf.",
      tr: "İşlem yaptığınız vadeli hesaptaki para (bakiye veya özkaynak). Risk % bu tutardan alınır."
    },
    keywords: {
      en: ["equity", "balance", "account size", "capital"],
      de: ["equity", "guthaben", "kontogröße", "kapital"],
      tr: ["equity", "bakiye", "hesap", "sermaye"]
    },
    link: { path: "/#", label: { en: "Calculator", de: "Rechner", tr: "Hesaplayıcı" } },
    related: ["risk-percent", "position-size"]
  },
  {
    id: "entry-stop-hints",
    q: {
      en: "What are entry and stop in the calculator?",
      de: "Was sind Entry und Stop im Rechner?",
      tr: "Hesaplayıcıda giriş ve stop nedir?"
    },
    a: {
      en: "Entry is the (planned) open price. Stop is where you exit if wrong: long below entry, short above. Tap the ? next to each field for the built-in explanation.",
      de: "Entry ist der (geplante) Einstiegspreis. Stop ist der Ausstieg, wenn die Idee falsch ist: Long darunter, Short darüber. Tippe auf ? neben dem Feld für die Erklärung.",
      tr: "Giriş, (planlanan) açılış fiyatıdır. Stop, fikir yanlışsa çıkış noktasıdır: long’da altında, short’ta üstünde. Her alanın yanındaki ? açıklamayı açar."
    },
    keywords: {
      en: ["entry", "stop", "explain", "hint", "?"],
      de: ["entry", "einstieg", "stop", "erklären", "hinweis"],
      tr: ["giriş", "entry", "stop", "açıkla"]
    },
    link: { path: "/#", label: { en: "Calculator", de: "Rechner", tr: "Hesaplayıcı" } },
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
      de: "Nein. TP ist optional und dient nur Gewinn- und R:R-Zeilen. Die Größe kommt weiter aus Equity, Risiko und Stop.",
      tr: "Hayır. TP isteğe bağlıdır; yalnızca kâr ve R:R satırları için. Büyüklük yine equity, risk ve stoptan gelir."
    },
    keywords: {
      en: ["take profit", "tp", "target", "optional"],
      de: ["take profit", "tp", "ziel", "optional"],
      tr: ["take profit", "tp", "hedef", "isteğe"]
    },
    link: { path: "/#", label: { en: "Calculator · TP (?)", de: "Rechner · TP (?)", tr: "Hesaplayıcı · TP (?)" } },
    related: ["risk-reward", "entry-stop-hints"]
  },
  {
    id: "leverage-field",
    q: {
      en: "What does leverage do in the calculator?",
      de: "Was macht der Hebel im Rechner?",
      tr: "Hesaplayıcıda kaldıraç ne işe yarar?"
    },
    a: {
      en: "It changes only the margin the exchange would lock – not your loss at the stop (unless liquidation comes first). See the ? hint on the leverage field.",
      de: "Er ändert nur die Margin, die die Börse blockieren würde – nicht den Verlust am Stop (außer Liquidation kommt früher). Siehe ? am Hebel-Feld.",
      tr: "Yalnızca borsanın kilitleyeceği teminatı değiştirir – stoptaki zararı değil (likidasyon önce gelmezse). Kaldıraç alanındaki ?’ya bakın."
    },
    keywords: {
      en: ["leverage field", "margin locked", "hint"],
      de: ["hebel feld", "margin", "hinweis"],
      tr: ["kaldıraç alanı", "teminat", "ipucu"]
    },
    link: { path: "/#", label: { en: "Calculator · leverage (?)", de: "Rechner · Hebel (?)", tr: "Hesaplayıcı · kaldıraç (?)" } },
    related: ["leverage-vs-risk", "liquidation"]
  },
  {
    id: "lot-step",
    q: {
      en: "What is quantity step / lot size?",
      de: "Was ist Mengenschritt / Lot-Größe?",
      tr: "Miktar adımı / lot nedir?"
    },
    a: {
      en: "The smallest quantity change the exchange allows (e.g. 0.001 BTC). Lotwise rounds size DOWN to that step so you never risk more than planned.",
      de: "Kleinste Mengenänderung der Börse (z. B. 0,001 BTC). Lotwise rundet die Größe darauf AB, damit du nie mehr riskierst als geplant.",
      tr: "Borsanın izin verdiği en küçük miktar değişimi (örn. 0,001 BTC). Lotwise büyüklüğü aşağı yuvarlar; planlanandan fazla risk almazsınız."
    },
    keywords: {
      en: ["step", "lot", "qty step", "round down"],
      de: ["mengenschritt", "lot", "abrunden", "schritt"],
      tr: ["adım", "lot", "yuvarlama", "miktar"]
    },
    link: { path: "/#", label: { en: "Calculator · step (?)", de: "Rechner · Schritt (?)", tr: "Hesaplayıcı · adım (?)" } },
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
      en: "Slippage is not a fee – it is a worse fill than planned. Entered in basis points (1 bp = 0.01%). Market and stop orders often slip a few bp.",
      de: "Slippage ist keine Gebühr, sondern ein schlechterer Fill als geplant. In Basispunkten (1 bp = 0,01 %). Market- und Stop-Orders rutschen oft ein paar bp.",
      tr: "Kayma komisyon değildir; planlanandan kötü gerçekleşmedir. Baz puan cinsinden (1 bp = %0,01). Piyasa ve stop emirleri genelde birkaç bp kayar."
    },
    keywords: {
      en: ["slippage", "slip", "bps", "fill"],
      de: ["slippage", "rutschen", "bp", "fill"],
      tr: ["kayma", "slippage", "bp", "gerçekleşme"]
    },
    link: { path: "/#", label: { en: "Calculator · slippage (?)", de: "Rechner · Slippage (?)", tr: "Hesaplayıcı · kayma (?)" } },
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
      de: "Börsenregeln für kleinste Ordermenge und kleinsten Orderwert (oft ~5 USDT). Unbekannt → leer lassen; Paarwechsel kann sie aus öffentlichen Daten laden.",
      tr: "En küçük emir miktarı ve değeri (genelde ~5 USDT) için borsa kuralları. Bilmiyorsanız boş bırakın; parite değişimi herkese açık veriden doldurabilir."
    },
    keywords: {
      en: ["min qty", "min notional", "minimum order"],
      de: ["mindestmenge", "min notional", "mindestorder"],
      tr: ["min miktar", "min notional", "minimum emir"]
    },
    link: { path: "/#", label: { en: "Calculator", de: "Rechner", tr: "Hesaplayıcı" } },
    related: ["lot-step", "position-size"]
  },
  {
    id: "pnl-tab",
    q: {
      en: "What is the Trade PnL tab for?",
      de: "Wofür ist der Tab Gewinn/Verlust?",
      tr: "İşlem K/Z sekmesi ne için?"
    },
    a: {
      en: "It reconstructs realized PnL from entry, exit, size, fees, funding and optional planned risk – useful after a trade or for what-if checks.",
      de: "Er rechnet den realisierten GuV aus Entry, Exit, Größe, Gebühren, Funding und optionalem Planrisiko – nach dem Trade oder für Was-wäre-wenn.",
      tr: "Giriş, çıkış, büyüklük, komisyon, funding ve isteğe bağlı planlanan riskten gerçekleşen K/Z’yi hesaplar – işlem sonrası veya senaryo için."
    },
    keywords: {
      en: ["pnl", "profit", "loss", "tab", "realized"],
      de: ["guv", "gewinn", "verlust", "tab", "pnl"],
      tr: ["k/z", "kâr", "zarar", "sekme", "pnl"]
    },
    link: { path: "/#", label: { en: "Calculator · Trade PnL", de: "Rechner · Gewinn/Verlust", tr: "Hesaplayıcı · K/Z" } },
    related: ["break-even", "fees-eat-r", "journal-why"]
  },
  {
    id: "break-even",
    q: {
      en: "What is the break-even tab?",
      de: "Was macht der Break-even-Tab?",
      tr: "Başa baş sekmesi ne yapar?"
    },
    a: {
      en: "It shows the exit price needed to cover fees (and optional slippage/funding) so the trade is flat after costs.",
      de: "Er zeigt den Exit-Preis, der Gebühren (und optional Slippage/Funding) deckt, damit der Trade nach Kosten ±0 ist.",
      tr: "Maliyetler sonrası başa baş için gereken çıkış fiyatını gösterir (komisyon ve isteğe bağlı kayma/funding)."
    },
    keywords: {
      en: ["break even", "breakeven", "cover fees"],
      de: ["break-even", "breakeven", "kosten decken"],
      tr: ["başa baş", "break even", "komisyon"]
    },
    link: { path: "/#", label: { en: "Calculator · Break-even", de: "Rechner · Break-even", tr: "Hesaplayıcı · Başa baş" } },
    related: ["fees-eat-r", "pnl-tab", "slippage"]
  },
  {
    id: "live-only",
    q: {
      en: "Why are Bybit, MEXC and BingX live only?",
      de: "Warum sind Bybit, MEXC und BingX nur Live?",
      tr: "Bybit, MEXC ve BingX neden yalnızca Canlı?"
    },
    a: {
      en: "Their public REST candle APIs are blocked by browser CORS from a static site, so Replay cannot load history. Live WebSocket prices still work. Lotwise may show borrowed OKX/Binance history for the chart while you trade on the live venue.",
      de: "Ihre öffentlichen REST-Kerzen-APIs blockiert der Browser per CORS von einer statischen Seite – Replay kann keinen Verlauf laden. Live-WebSocket-Kurse funktionieren. Der Chart kann OKX-/Binance-Verlauf zeigen, während du live an der gewählten Börse übst.",
      tr: "Herkese açık REST mum API’leri statik siteden tarayıcı CORS ile engellenir; Replay geçmiş yükleyemez. Canlı WebSocket fiyatları çalışır. Siz canlı borsada işlem yaparken grafik OKX/Binance geçmişi gösterebilir."
    },
    keywords: {
      en: ["live only", "bybit", "mexc", "bingx", "cors", "replay unavailable"],
      de: ["nur live", "live only", "bybit", "mexc", "bingx", "cors", "replay"],
      tr: ["yalnızca canlı", "live only", "bybit", "mexc", "bingx", "cors", "replay"]
    },
    link: { path: "/trade/", label: { en: "Practice · exchanges", de: "Üben · Börsen", tr: "Pratik · borsalar" } },
    related: ["exchange-blocked", "replay-practice", "paper-vs-real"]
  },
  {
    id: "exchange-blocked",
    q: {
      en: "Why does an exchange show as blocked or fall back to OKX?",
      de: "Warum gilt eine Börse als gesperrt oder wechselt zu OKX?",
      tr: "Bir borsa neden engelli görünür veya OKX’e düşer?"
    },
    a: {
      en: "Some regions get HTTP 451/403 from a venue, or the browser cannot reach it (network). Lotwise marks that and can fall back to OKX for market data. You can reselect the venue manually when it works again.",
      de: "In manchen Regionen antwortet die Börse mit HTTP 451/403, oder der Browser erreicht sie nicht. Lotwise merkt das und kann für Marktdaten auf OKX ausweichen. Du kannst die Börse manuell wieder wählen, wenn sie erreichbar ist.",
      tr: "Bazı bölgelerde borsa HTTP 451/403 döner veya tarayıcı ulaşamaz. Lotwise bunu işaretler ve piyasa verisi için OKX’e düşebilir. Yeniden erişilince borsayı elle seçebilirsiniz."
    },
    keywords: {
      en: ["blocked", "451", "forbidden", "fallback", "okx", "unavailable", "geo"],
      de: ["gesperrt", "451", "nicht erreichbar", "fallback", "okx", "standort"],
      tr: ["engelli", "451", "erişilemiyor", "yedek", "okx", "konum"]
    },
    link: { path: "/trade/", label: { en: "Practice", de: "Üben", tr: "Pratik" } },
    related: ["live-only", "privacy-exchanges", "paper-vs-real"]
  },
  {
    id: "stop-before-liq",
    q: {
      en: "Why must the stop be before liquidation?",
      de: "Warum muss der Stop vor der Liquidation liegen?",
      tr: "Stop neden likidasyondan önce olmalı?"
    },
    a: {
      en: "If liquidation hits first, the exchange closes you and you can lose the whole margin – your planned stop never fills. Practice refuses stops behind estimated liquidation on isolated margin.",
      de: "Kommt die Liquidation zuerst, schließt die Börse dich und die ganze Margin kann weg sein – dein geplanter Stop greift nicht. Üben lehnt Stops hinter der geschätzten Liquidation ab.",
      tr: "Likidasyon önce gelirse borsa kapatır ve tüm teminat gidebilir – planlanan stop çalışmaz. Pratik, tahmini likidasyonun arkasındaki stopları reddeder."
    },
    keywords: {
      en: ["stop before", "liquidation first", "isolated"],
      de: ["stop vorher", "liquidation zuerst", "isolated"],
      tr: ["stop önce", "likidasyon önce", "izole"]
    },
    link: { path: "/#lesson6", label: { en: "Lesson 6", de: "Lektion 6", tr: "Ders 6" } },
    related: ["liquidation", "leverage-vs-risk", "isolated-margin"]
  },
  {
    id: "isolated-margin",
    q: {
      en: "What margin mode does Practice assume?",
      de: "Welchen Margin-Modus nimmt Üben an?",
      tr: "Pratik hangi teminat modunu varsayar?"
    },
    a: {
      en: "Isolated margin. Liquidation is estimated; at liquidation the whole margin for that position can be lost.",
      de: "Isolated Margin. Liquidation ist geschätzt; bei Liquidation kann die gesamte Margin dieser Position verloren gehen.",
      tr: "İzole teminat. Likidasyon tahmindir; likidasyonda o pozisyonun tüm teminatı gidebilir."
    },
    keywords: {
      en: ["isolated", "cross", "margin mode"],
      de: ["isolated", "cross", "margin modus"],
      tr: ["izole", "cross", "teminat modu"]
    },
    link: { path: "/trade/", label: { en: "Practice", de: "Üben", tr: "Pratik" } },
    related: ["liquidation", "paper-vs-real"]
  },
  {
    id: "privacy-local",
    q: {
      en: "Does Lotwise send or store my data on a server?",
      de: "Sendet oder speichert Lotwise meine Daten auf einem Server?",
      tr: "Lotwise verilerimi sunucuya gönderir veya saklar mı?"
    },
    a: {
      en: "No server-side account. Calculator and journal data stay in your browser (e.g. localStorage). Market prices are fetched from public exchange APIs in your browser. The help assistant keeps chat only until you close it – nothing is uploaded.",
      de: "Kein Server-Konto. Rechner- und Journaldaten bleiben im Browser (z. B. localStorage). Kurse holt dein Browser von öffentlichen Börsen-APIs. Der Hilfe-Assistent behält den Chat nur bis zum Schließen – nichts wird hochgeladen.",
      tr: "Sunucu hesabı yok. Hesaplayıcı ve günlük verileri tarayıcıda kalır (örn. localStorage). Fiyatları tarayıcınız herkese açık borsa API’lerinden alır. Yardım asistanı sohbeti yalnızca kapatana kadar tutar – hiçbir şey yüklenmez."
    },
    keywords: {
      en: ["privacy", "localStorage", "server", "tracking", "cookies", "gdpr", "send data", "upload", "no server"],
      de: ["datenschutz", "localStorage", "server", "tracking", "cookies", "dsgvo", "daten senden", "hochladen"],
      tr: ["gizlilik", "localStorage", "sunucu", "çerez", "takip", "veri gönderme", "yükleme"]
    },
    link: { path: "/datenschutz/", label: { en: "Privacy policy", de: "Datenschutz", tr: "Gizlilik" } },
    related: ["paper-vs-real", "privacy-exchanges", "what-is-lotwise"]
  },
  {
    id: "privacy-exchanges",
    q: {
      en: "Which exchange data does the site load?",
      de: "Welche Börsendaten lädt die Seite?",
      tr: "Site hangi borsa verilerini yükler?"
    },
    a: {
      en: "Public market data from venues such as Binance, OKX, Bybit and others – for charts and examples only. That is not order placement.",
      de: "Öffentliche Marktdaten von Börsen wie Binance, OKX, Bybit u. a. – nur für Charts und Beispiele. Das ist keine Orderausführung.",
      tr: "Binance, OKX, Bybit ve diğerlerinden herkese açık piyasa verisi – yalnızca grafik ve örnekler için. Emir gönderimi değildir."
    },
    keywords: {
      en: ["exchange api", "binance", "okx", "market data"],
      de: ["börsen api", "binance", "okx", "marktdaten"],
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
      de: "Ein kostenloses Open-Source-Lernwerkzeug: Positionsgrößen-Rechner, Paper-Trading mit Charts und Journal. Keine Signale, kein Auto-Trading, keine Anlageberatung.",
      tr: "Ücretsiz, açık kaynak öğrenme aracı: pozisyon boyutu hesaplayıcı, grafiklerle paper trading ve günlük. Sinyal, otomatik işlem veya yatırım tavsiyesi yok."
    },
    keywords: {
      en: ["what is", "about", "lotwise", "tool"],
      de: ["was ist", "über", "lotwise", "werkzeug"],
      tr: ["nedir", "hakkında", "lotwise", "araç"]
    },
    link: { path: "/#", label: { en: "Home / calculator", de: "Start / Rechner", tr: "Ana sayfa / hesaplayıcı" } },
    related: ["paper-vs-real", "no-signals", "privacy-local"]
  },
  {
    id: "no-signals",
    q: {
      en: "Does Lotwise give trading signals?",
      de: "Gibt Lotwise Trading-Signale?",
      tr: "Lotwise alım-satım sinyali verir mi?"
    },
    a: {
      en: "No. Lotwise never recommends what to buy or sell. It only helps you size risk and practice process. For risk math, use the calculator.",
      de: "Nein. Lotwise empfiehlt nie, was du kaufen oder verkaufen sollst. Es hilft nur bei Risiko und Übung. Für die Rechnung: Rechner nutzen.",
      tr: "Hayır. Lotwise ne alıp satacağınızı önermez. Yalnızca risk boyutlandırma ve süreç pratiği içindir. Hesap için hesaplayıcıyı kullanın."
    },
    keywords: {
      en: ["signals", "advice", "recommendation", "alert"],
      de: ["signale", "empfehlung", "anlageberatung", "tipp"],
      tr: ["sinyal", "tavsiye", "öneri", "alert"]
    },
    link: { path: "/#", label: { en: "Calculator", de: "Rechner", tr: "Hesaplayıcı" } },
    related: ["paper-vs-real", "what-is-lotwise", "position-size"]
  },
  {
    id: "contact-help",
    q: {
      en: "How can I contact you?",
      de: "Wie kann ich euch kontaktieren?",
      tr: "Size nasıl ulaşabilirim?"
    },
    a: {
      en: "Use the Contact page (GitHub issues / Fiverr). This help box only answers from the built-in FAQ – it does not send messages.",
      de: "Über die Kontaktseite (GitHub Issues / Fiverr). Dieses Hilfefenster beantwortet nur die eingebaute FAQ – es sendet keine Nachrichten.",
      tr: "İletişim sayfasından (GitHub issues / Fiverr). Bu yardım kutusu yalnızca yerleşik SSS’den yanıtlar – mesaj göndermez."
    },
    keywords: {
      en: ["contact", "email", "support", "write"],
      de: ["kontakt", "email", "support", "schreiben"],
      tr: ["iletişim", "e-posta", "destek", "yaz"]
    },
    link: { path: "/kontakt/", label: { en: "Contact", de: "Kontakt", tr: "İletişim" } },
    related: ["privacy-local", "what-is-lotwise"]
  },
  {
    id: "paper-orders",
    q: {
      en: "How does paper trading work?",
      de: "Wie funktioniert Paper-Trading?",
      tr: "Paper trading nasıl çalışır?"
    },
    a: {
      en: "On Practice (Live), you open simulated longs/shorts with virtual equity against public prices. Nothing is sent to an exchange as a real order. Journal entries can be saved locally.",
      de: "Unter Üben (Live) eröffnest du simulierte Longs/Shorts mit virtuellem Equity gegen öffentliche Kurse. Es geht keine echte Order an eine Börse. Journal-Einträge können lokal gespeichert werden.",
      tr: "Pratik (Canlı) altında sanal equity ile herkese açık fiyatlara karşı simüle long/short açarsınız. Borsaya gerçek emir gitmez. Günlük kayıtları yerelde saklanabilir."
    },
    keywords: {
      en: ["paper trading", "practice", "virtual", "simulate"],
      de: ["paper trading", "üben", "virtuell", "simul"],
      tr: ["paper trading", "pratik", "sanal", "simüle"]
    },
    link: { path: "/trade/", label: { en: "Practice", de: "Üben", tr: "Pratik" } },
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
      en: "CPI (Consumer Price Index) measures US consumer inflation. Lotwise lists official BLS release times on Markets today. Large moves in gold and crypto are possible on the release – that is information, not a signal.",
      de: "CPI (Consumer Price Index) misst die Inflation in den USA. Lotwise listet die offiziellen BLS-Termine unter Markt heute. Am Termin sind große Kursbewegungen bei Gold und Krypto möglich – das ist Information, kein Signal.",
      tr: "CPI (Consumer Price Index) ABD tüketici enflasyonunu ölçer. Lotwise resmi BLS saatlerini Piyasa bugün’de listeler. Açıklamada altın ve kripto’da büyük hareketler olabilir – bu bilgi, sinyal değildir."
    },
    keywords: {
      en: ["cpi", "inflation", "consumer price", "bls"],
      de: ["cpi", "inflation", "verbraucherpreise"],
      tr: ["cpi", "enflasyon", "tüketici"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bugün" } },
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
      en: "NFP usually means the US Employment Situation report (nonfarm payrolls) from BLS. Official dates are on Markets today. It often moves the US dollar, gold and crypto – still not a trade signal.",
      de: "NFP meint meist den US-Arbeitsmarktbericht (Employment Situation) von BLS. Offizielle Termine stehen unter Markt heute. Er bewegt oft US-Dollar, Gold und Krypto – trotzdem kein Handelssignal.",
      tr: "NFP genellikle BLS’nin ABD istihdam raporunu (Employment Situation) kasteder. Resmi tarihler Piyasa bugün’de. Dolar, altın ve kriptoyu sık hareket ettirir – yine de işlem sinyali değildir."
    },
    keywords: {
      en: ["nfp", "payrolls", "employment", "jobs"],
      de: ["nfp", "arbeitsmarkt", "beschäftigung", "payroll"],
      tr: ["nfp", "istihdam", "istihdam raporu", "işsizlik"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bugün" } },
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
      de: "Das FOMC ist der Zinssausschuss der US-Notenbank. Lotwise zeigt offizielle Termine von federalreserve.gov unter Markt heute. Bewegungen können groß sein; Lotwise empfiehlt keine Richtung.",
      tr: "FOMC, ABD Merkez Bankası’nın faiz kararını alan komitedir. Lotwise federalreserve.gov’daki resmi saatleri Piyasa bugün’de gösterir. Hareketler büyük olabilir; Lotwise yön önermez."
    },
    keywords: {
      en: ["fomc", "fed", "rate decision", "interest rate"],
      de: ["fomc", "fed", "zinsentscheid", "notenbank"],
      tr: ["fomc", "fed", "faiz", "merkez bankası"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bugün" } },
    related: ["what-is-cpi", "what-is-nfp"]
  },
  {
    id: "prior-day-high",
    q: {
      en: "What does prior-day high mean?",
      de: "Was bedeutet Vortag-Hoch?",
      tr: "Önceki gün yüksek ne demek?"
    },
    a: {
      en: "Prior-day high/low are the highest and lowest traded prices of the previous UTC day (00:00–24:00 UTC). They are past facts on Markets today, not a forecast or signal.",
      de: "Vortag-Hoch/-Tief sind der höchste und tiefste gehandelte Preis des vorherigen UTC-Tages (00:00–24:00 UTC). Auf Markt heute sind das vergangene Fakten, keine Vorhersage und kein Signal.",
      tr: "Önceki gün yüksek/düşük, bir önceki UTC gününün (00:00–24:00 UTC) en yüksek ve en düşük işlem fiyatıdır. Piyasa bugün’de geçmiş bilgidir; tahmin veya sinyal değildir."
    },
    keywords: {
      en: ["prior day", "yesterday high", "previous day", "high low"],
      de: ["vortag", "vortag-hoch", "gestern", "hoch tief"],
      tr: ["önceki gün", "dün", "yüksek", "düşük"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bugün" } },
    related: ["which-session", "markets-today"]
  },
  {
    id: "which-session",
    q: {
      en: "Which session is active now?",
      de: "Welche Session ist gerade?",
      tr: "Şu an hangi seans?"
    },
    a: {
      en: "On Markets today, sessions are in UTC: Asia 00–08, London 07–16, New York 13–22. Overlaps are possible (e.g. London and New York). The live session(s) are marked on each market card.",
      de: "Unter Markt heute gelten Sessions in UTC: Asien 00–08, London 07–16, New York 13–22. Überlappungen sind möglich. Die laufende(n) Session(s) sind auf jeder Marktkarte markiert.",
      tr: "Piyasa bugün’de seanslar UTC’dir: Asya 00–08, Londra 07–16, New York 13–22. Çakışmalar olabilir. Canlı seans(lar) her piyasa kartında işaretlenir."
    },
    keywords: {
      en: ["session", "asia", "london", "new york", "utc", "which session"],
      de: ["session", "asien", "london", "new york", "sitzung"],
      tr: ["seans", "asya", "londra", "new york", "oturum"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bugün" } },
    related: ["prior-day-high", "markets-today"]
  },
  {
    id: "markets-today",
    q: {
      en: "What is Markets today?",
      de: "Was ist Markt heute?",
      tr: "Piyasa bugün nedir?"
    },
    a: {
      en: "Markets today shows factual highs/lows, session ranges and a static US calendar for BTC, ETH, gold and silver. No signals and no recommendations. Prices need a network; the calendar works offline.",
      de: "Markt heute zeigt Fakten zu Hoch/Tief, Sessions und einen statischen US-Kalender für BTC, ETH, Gold und Silber. Keine Signale und keine Empfehlungen. Preise brauchen Netz; der Kalender funktioniert offline.",
      tr: "Piyasa bugün; BTC, ETH, altın ve gümüş için yüksek/düşük, seans aralıkları ve sabit ABD takvimini gösterir. Sinyal ve öneri yoktur. Fiyatlar ağ ister; takvim çevrimdışı çalışır."
    },
    keywords: {
      en: ["markets today", "gold", "silver", "calendar", "session"],
      de: ["markt heute", "gold", "silber", "kalender", "session"],
      tr: ["piyasa bugün", "altın", "gümüş", "takvim", "seans"]
    },
    link: { path: "/markets/", label: { en: "Markets today", de: "Markt heute", tr: "Piyasa bugün" } },
    related: ["what-is-cpi", "prior-day-high", "which-session"]
  },

];
