/**
 * Offline help knowledge base (EN/DE/TR/AR/ES/RU/PT). No network, no AI.
 * Each entry: id, q/a per language, keywords, link href+label, related ids.
 */
var LOTWISE_HELP_DATA = [
  {
    "id": "position-size",
    "q": {
      "en": "How do I calculate position size?",
      "de": "Wie berechne ich die Positionsgröße?",
      "tr": "Pozisyon büyüklüğünü nasıl hesaplarım?",
      "ar": "كيف أحسب حجم المركز؟",
      "es": "¿Cómo calculo el tamaño de la posición?",
      "ru": "Как рассчитать размер позиции?",
      "pt": "Como calcular o tamanho da posição?"
    },
    "a": {
      "en": "Pick how much of your account you may lose if the stop hits (e.g. 1%). Enter entry and stop-loss. Lotwise sizes the position so that loss at the stop matches that risk. Leverage only changes margin, not that risk.",
      "de": "Lege fest, wie viel vom Konto du verlieren darfst, wenn der Stop greift (z. B. 1 %). Trage Entry und Stop-Loss ein. Lotwise berechnet die Positionsgröße so, dass der Verlust am Stop diesem Risiko entspricht. Der Hebel ändert nur die Margin, nicht dieses Risiko.",
      "tr": "Stop çalışırsa hesabın ne kadarını kaybedebileceğinizi seçin (örn. %1). Giriş ve stop-loss girin. Lotwise, stoptaki zarar bu riske eşit olacak şekilde pozisyon büyüklüğünü hesaplar. Kaldıraç yalnızca teminatı değiştirir, bu riski değil.",
      "ar": "حدد كم من حسابك يمكن أن تخسره إذا اشتغل الـ Stop-Loss (مثلاً 1%). أدخل سعر الدخول وStop-Loss. يحسب Lotwise الحجم بحيث يطابق الخسارة عند الستوب هذا المخاطرة. الرافعة المالية تغيّر الهامش فقط، لا هذا المخاطرة.",
      "es": "Elige cuánto de tu cuenta puedes perder si se activa el stop (p. ej. 1%). Ingresa entrada y Stop-Loss. Lotwise dimensiona la posición para que la pérdida en el stop coincida con ese riesgo. El apalancamiento solo cambia el margen, no ese riesgo.",
      "ru": "Выберите, сколько счёта можно потерять при срабатывании стоп-лосса (например 1%). Введите вход и стоп-лосс. Lotwise подберёт размер так, чтобы убыток на стопе совпал с риском. Кредитное плечо меняет только маржу, не этот риск.",
      "pt": "Defina quanto da conta você pode perder se o Stop-Loss acionar (ex.: 1%). Informe entrada e Stop-Loss. O Lotwise dimensiona a posição para a perda no stop bater com esse risco. A alavancagem só altera a margem, não esse risco."
    },
    "keywords": {
      "en": [
        "position",
        "size",
        "risk",
        "calculate",
        "qty",
        "how much"
      ],
      "de": [
        "positionsgröße",
        "größe",
        "risiko",
        "berechnen",
        "menge",
        "rechnen"
      ],
      "tr": [
        "pozisyon",
        "büyüklük",
        "risk",
        "hesapla",
        "miktar"
      ],
      "ar": [
        "كيف",
        "أحسب",
        "حجم",
        "المركز"
      ],
      "es": [
        "cómo",
        "calculo",
        "el",
        "tamaño",
        "de",
        "la",
        "posición"
      ],
      "ru": [
        "как",
        "рассчитать",
        "размер",
        "позиции"
      ],
      "pt": [
        "como",
        "calcular",
        "tamanho",
        "da",
        "posição"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Open calculator",
        "de": "Rechner öffnen",
        "tr": "Hesaplayıcıyı aç",
        "ar": "Open calculator",
        "es": "Open calculator",
        "ru": "Open calculator",
        "pt": "Open calculator"
      }
    },
    "related": [
      "risk-percent",
      "stop-placement",
      "leverage-vs-risk"
    ]
  },
  {
    "id": "liquidation",
    "q": {
      "en": "What is liquidation?",
      "de": "Was ist Liquidation?",
      "tr": "Likidasyon nedir?",
      "ar": "ما هي التصفية؟",
      "es": "¿Qué es la liquidación?",
      "ru": "Что такое ликвидация?",
      "pt": "O que é liquidação?"
    },
    "a": {
      "en": "On futures, liquidation is when the exchange closes your position because margin is nearly gone. On isolated margin it is roughly Long ≈ Entry × (1 − 1/leverage + maintenance) and Short ≈ Entry × (1 + 1/leverage − maintenance). Treat Lotwise’s number as an estimate – each venue differs. Put your stop clearly before liquidation. Example (lesson 6): Long 50,000 · 10× · 0.5% maintenance → liq ≈ 45,250.",
      "de": "Bei Futures schließt die Börse deine Position, wenn die Margin fast aufgebraucht ist. Bei isolierter Margin gilt grob Long ≈ Entry × (1 − 1/Hebel + Wartungsmargin) und Short ≈ Entry × (1 + 1/Hebel − Wartungsmargin). Die Lotwise-Zahl ist eine Schätzung – Börsen rechnen unterschiedlich. Stop deutlich vor der Liquidation setzen. Beispiel (Lektion 6): Long 50.000 · 10× · 0,5 % Wartung → Liq ≈ 45.250.",
      "tr": "Vadeli işlemlerde teminat neredeyse bitince borsa pozisyonu kapatır. İzole teminatta kabaca Long ≈ Giriş × (1 − 1/kaldıraç + bakım) ve Short ≈ Giriş × (1 + 1/kaldıraç − bakım). Lotwise değeri tahmindir – borsalar farklı hesaplar. Stop’u likidasyondan önce koyun. Örnek (ders 6): Long 50.000 · 10× · %0,5 bakım → tasfiye ≈ 45.250.",
      "ar": "في العقود الآجلة، التصفية عندما تغلق المنصة مركزك لأن الهامش على وشك النفاد. في الهامش المعزول تقريبًا: Long ≈ الدخول × (1 − 1/الرافعة + الصيانة) وShort ≈ الدخول × (1 + 1/الرافعة − الصيانة). رقم Lotwise تقديري — كل منصة تختلف. ضع Stop-Loss بوضوح قبل التصفية. مثال (الدرس 6): Long 50,000 · 10× · صيانة 0.5% → تصفية ≈ 45,250.",
      "es": "En futuros, la liquidación es cuando el exchange cierra tu posición porque el margen casi se agotó. En margen aislado, aprox.: Long ≈ Entrada × (1 − 1/apalancamiento + mantenimiento) y Short ≈ Entrada × (1 + 1/apalancamiento − mantenimiento). El número de Lotwise es una estimación; cada venue difiere. Coloca el Stop-Loss claramente antes de la liquidación. Ejemplo (lección 6): Long 50.000 · 10× · 0,5% mant. → liq ≈ 45.250.",
      "ru": "На фьючерсах ликвидация — когда биржа закрывает позицию из‑за нехватки маржи. На изолированной марже грубо: Long ≈ Вход × (1 − 1/плечо + maintenance) и Short ≈ Вход × (1 + 1/плечо − maintenance). Число Lotwise — оценка; биржи считают по‑разному. Ставьте стоп-лосс заметно раньше ликвидации. Пример (урок 6): Long 50 000 · 10× · 0,5% → ликв. ≈ 45 250.",
      "pt": "Em futuros, liquidação é quando a exchange fecha sua posição porque a margem quase acabou. Em margem isolada, aprox.: Long ≈ Entrada × (1 − 1/alavancagem + manutenção) e Short ≈ Entrada × (1 + 1/alavancagem − manutenção). O valor do Lotwise é estimativa — cada venue difere. Coloque o Stop-Loss bem antes da liquidação. Exemplo (lição 6): Long 50.000 · 10× · 0,5% manut. → liq ≈ 45.250."
    },
    "keywords": {
      "en": [
        "liquidation",
        "liq",
        "margin call",
        "wiped",
        "leverage"
      ],
      "de": [
        "liquidation",
        "liquidierung",
        "liq",
        "hebel",
        "margin"
      ],
      "tr": [
        "likidasyon",
        "likidite",
        "teminat",
        "kaldıraç"
      ],
      "ar": [
        "ما",
        "هي",
        "التصفية"
      ],
      "es": [
        "qué",
        "es",
        "la",
        "liquidación"
      ],
      "ru": [
        "что",
        "такое",
        "ликвидация"
      ],
      "pt": [
        "que",
        "liquidação"
      ]
    },
    "link": {
      "path": "/#lesson6",
      "label": {
        "en": "Lesson 6 · Leverage & liquidation",
        "de": "Lektion 6 · Hebel & Liquidation",
        "tr": "Ders 6 · Kaldıraç ve likidasyon",
        "ar": "Lesson 6 · Leverage & liquidation",
        "es": "Lesson 6 · Leverage & liquidation",
        "ru": "Lesson 6 · Leverage & liquidation",
        "pt": "Lesson 6 · Leverage & liquidation"
      }
    },
    "related": [
      "leverage-vs-risk",
      "stop-before-liq",
      "isolated-margin"
    ]
  },
  {
    "id": "replay-practice",
    "q": {
      "en": "How do I practice with Replay?",
      "de": "Wie übe ich mit Replay?",
      "tr": "Replay ile nasıl pratik yaparım?",
      "ar": "كيف أتدرّب بـ Replay؟",
      "es": "¿Cómo practico con Replay?",
      "ru": "Как тренироваться с Replay?",
      "pt": "Como praticar com Replay?"
    },
    "a": {
      "en": "On Practice, switch to Replay, pick a past start time and Load. Step candle by candle. Set stop and target before you enter. Review after at least ~20 trades with fixed risk – not after one lucky win.",
      "de": "Unter Üben auf Replay stellen, Startzeit wählen und Laden. Kerze für Kerze steppen. Stop und Ziel vor dem Einstieg setzen. Erst nach mindestens ~20 Trades mit festem Risiko auswerten – nicht nach einem Glückstreffer.",
      "tr": "Pratik’te Replay’e geçin, geçmiş bir başlangıç seçip Yükle’ye basın. Mum mum ilerleyin. Girişten önce stop ve hedef koyun. En az ~20 sabit riskli işlemden sonra değerlendirin – tek şanslı kazançtan sonra değil.",
      "ar": "في التدريب، فعّل Replay، اختر وقت بداية في الماضي واضغط تحميل. تقدّم شمعة بشمعة. ضع Stop-Loss والهدف قبل الدخول. راجع بعد ~20 صفقة على الأقل بمخاطرة ثابتة — لا بعد ربح محظوظ واحد.",
      "es": "En Práctica, activa Replay, elige una hora de inicio pasada y Cargar. Avanza vela a vela. Define stop y objetivo antes de entrar. Revisa tras al menos ~20 trades con riesgo fijo, no tras una sola ganancia suerte.",
      "ru": "В Практике включите Replay, выберите прошлое время старта и Загрузить. Шагайте свеча за свечой. Стоп и цель — до входа. Разбор после минимум ~20 сделок с фиксированным риском, не после одной удачной.",
      "pt": "Em Prática, use Replay, escolha um início no passado e Carregar. Avance vela a vela. Defina Stop-Loss e alvo antes de entrar. Revise após pelo menos ~20 trades com risco fixo — não após um ganho sortudo."
    },
    "keywords": {
      "en": [
        "replay",
        "practice",
        "history",
        "candles",
        "step",
        "backtest"
      ],
      "de": [
        "replay",
        "üben",
        "übung",
        "kerzen",
        "steppen",
        "vergangen"
      ],
      "tr": [
        "replay",
        "pratik",
        "geçmiş",
        "mum",
        "adım"
      ],
      "ar": [
        "كيف",
        "أتدر",
        "بـ",
        "replay"
      ],
      "es": [
        "cómo",
        "practico",
        "con",
        "replay"
      ],
      "ru": [
        "как",
        "тренироваться",
        "replay"
      ],
      "pt": [
        "como",
        "praticar",
        "com",
        "replay"
      ]
    },
    "link": {
      "path": "/trade/",
      "label": {
        "en": "Open Practice / Replay",
        "de": "Üben / Replay öffnen",
        "tr": "Pratik / Replay’i aç",
        "ar": "Open Practice / Replay",
        "es": "Open Practice / Replay",
        "ru": "Open Practice / Replay",
        "pt": "Open Practice / Replay"
      }
    },
    "related": [
      "paper-vs-real",
      "journal-why",
      "risk-first"
    ]
  },
  {
    "id": "paper-vs-real",
    "q": {
      "en": "Is this real money?",
      "de": "Ist das echtes Geld?",
      "tr": "Bu gerçek para mı?",
      "ar": "هل هذا مال حقيقي؟",
      "es": "¿Es dinero real?",
      "ru": "Это реальные деньги?",
      "pt": "Isso é dinheiro real?"
    },
    "a": {
      "en": "No. Lotwise is a calculator and paper-trading simulator. It never places real orders, never connects to your exchange wallet, and never moves real funds.",
      "de": "Nein. Lotwise ist ein Rechner und Paper-Trading-Simulator. Es platziert keine echten Orders, verbindet sich nicht mit deinem Börsen-Wallet und bewegt kein echtes Geld.",
      "tr": "Hayır. Lotwise bir hesaplayıcı ve paper-trading simülatörüdür. Gerçek emir göndermez, borsa cüzdanınıza bağlanmaz ve gerçek para hareket ettirmez.",
      "ar": "لا. Lotwise حاسبة ومحاكي Paper trading. لا يرسل أوامر حقيقية، ولا يتصل بمحفظتك على المنصة، ولا يحرّك أموالًا حقيقية.",
      "es": "No. Lotwise es una calculadora y simulador de Paper trading. No coloca órdenes reales, no se conecta a tu wallet del exchange ni mueve fondos reales.",
      "ru": "Нет. Lotwise — калькулятор и симулятор бумажной торговли. Не выставляет реальные ордера, не подключается к кошельку биржи и не двигает настоящие средства.",
      "pt": "Não. O Lotwise é calculadora e simulador de Paper trading. Não envia ordens reais, não conecta à carteira da exchange nem move fundos reais."
    },
    "keywords": {
      "en": [
        "real money",
        "real orders",
        "demo",
        "paper",
        "virtual",
        "fake",
        "live trading"
      ],
      "de": [
        "echtes geld",
        "echte orders",
        "demo",
        "paper",
        "virtuell",
        "spielgeld"
      ],
      "tr": [
        "gerçek para",
        "gerçek emir",
        "demo",
        "paper",
        "sanal",
        "canlı işlem"
      ],
      "ar": [
        "هل",
        "هذا",
        "مال",
        "حقيقي"
      ],
      "es": [
        "es",
        "dinero",
        "real"
      ],
      "ru": [
        "это",
        "реальные",
        "деньги"
      ],
      "pt": [
        "isso",
        "dinheiro",
        "real"
      ]
    },
    "link": {
      "path": "/datenschutz/",
      "label": {
        "en": "Privacy · what we store",
        "de": "Datenschutz · was gespeichert wird",
        "tr": "Gizlilik · ne saklanır",
        "ar": "Privacy · what we store",
        "es": "Privacy · what we store",
        "ru": "Privacy · what we store",
        "pt": "Privacy · what we store"
      }
    },
    "related": [
      "what-is-lotwise",
      "privacy-local",
      "no-signals"
    ]
  },
  {
    "id": "risk-first",
    "q": {
      "en": "Why risk first, size second?",
      "de": "Warum zuerst Risiko, dann Größe?",
      "tr": "Neden önce risk, sonra büyüklük?",
      "ar": "لماذا المخاطرة أولًا ثم الحجم؟",
      "es": "¿Por qué primero el riesgo y luego el tamaño?",
      "ru": "Почему сначала риск, потом размер?",
      "pt": "Por que risco primeiro e tamanho depois?"
    },
    "a": {
      "en": "Decide the USDT (or %) you can lose on one trade, then let stop distance set size. That keeps risk stable when stops are wide or tight. See lesson 1.",
      "de": "Lege zuerst fest, wie viele USDT (oder %) ein Trade kosten darf – dann bestimmt der Stop-Abstand die Größe. So bleibt das Risiko stabil, egal ob der Stop eng oder weit ist. Siehe Lektion 1.",
      "tr": "Önce bir işlemde kaybedebileceğiniz USDT (veya %) kararını verin; stop mesafesi büyüklüğü belirlesin. Stop dar veya geniş olsa da risk sabit kalır. Ders 1’e bakın.",
      "ar": "قرر أولًا كم USDT (أو %) تتحمل خسارته في صفقة واحدة، ثم يحدد بعد الستوب الحجم. هكذا يبقى المخاطرة ثابتًا سواء كان الستوب ضيقًا أو واسعًا. انظر الدرس 1.",
      "es": "Decide primero cuántos USDT (o %) puedes perder en un trade; la distancia al stop define el tamaño. Así el riesgo se mantiene estable con stops amplios o ajustados. Ver lección 1.",
      "ru": "Сначала решите, сколько USDT (или %) можно потерять в одной сделке — расстояние до стопа задаёт размер. Риск остаётся стабильным при узком или широком стопе. См. урок 1.",
      "pt": "Decida primeiro quantos USDT (ou %) pode perder em um trade; a distância do stop define o tamanho. Assim o risco fica estável com stops apertados ou largos. Ver lição 1."
    },
    "keywords": {
      "en": [
        "risk first",
        "lesson 1",
        "budget",
        "per trade"
      ],
      "de": [
        "risiko zuerst",
        "lektion 1",
        "budget",
        "pro trade"
      ],
      "tr": [
        "önce risk",
        "ders 1",
        "bütçe"
      ],
      "ar": [
        "لماذا",
        "المخاطرة",
        "أول",
        "ثم",
        "الحجم"
      ],
      "es": [
        "por",
        "qué",
        "primero",
        "el",
        "riesgo",
        "luego",
        "el",
        "tamaño"
      ],
      "ru": [
        "почему",
        "сначала",
        "риск",
        "потом",
        "размер"
      ],
      "pt": [
        "por",
        "que",
        "risco",
        "primeiro",
        "tamanho",
        "depois"
      ]
    },
    "link": {
      "path": "/#lesson1",
      "label": {
        "en": "Lesson 1",
        "de": "Lektion 1",
        "tr": "Ders 1",
        "ar": "Lesson 1",
        "es": "Lesson 1",
        "ru": "Lesson 1",
        "pt": "Lesson 1"
      }
    },
    "related": [
      "position-size",
      "risk-percent",
      "drawdown"
    ]
  },
  {
    "id": "stop-placement",
    "q": {
      "en": "Where should I place the stop-loss?",
      "de": "Wohin gehört der Stop-Loss?",
      "tr": "Stop-loss nereye konur?",
      "ar": "أين أضع Stop-Loss؟",
      "es": "¿Dónde colocar el Stop-Loss?",
      "ru": "Куда ставить стоп-лосс?",
      "pt": "Onde colocar o Stop-Loss?"
    },
    "a": {
      "en": "At the price that proves your idea wrong – not where the loss “feels” small. Then size to that stop. Long: stop below entry. Short: stop above. Lesson 2.",
      "de": "Dorthin, wo deine Idee widerlegt ist – nicht dorthin, wo der Verlust „klein wirkt“. Danach die Größe anpassen. Long: Stop unter Entry. Short: darüber. Lektion 2.",
      "tr": "Fikrinizi çürüten fiyata – kayıp “küçük gelsin” diye değil. Sonra büyüklüğü buna göre ayarlayın. Long: stop girişin altında. Short: üstünde. Ders 2.",
      "ar": "عند السعر الذي ينفي فكرتك — لا حيث يبدو الخسارة «صغيرًا». ثم اضبط الحجم لهذا الستوب. Long: ستوب تحت الدخول. Short: فوقه. الدرس 2.",
      "es": "En el precio que invalida tu idea, no donde la pérdida «se sienta» pequeña. Luego ajusta el tamaño a ese stop. Long: stop debajo de la entrada. Short: arriba. Lección 2.",
      "ru": "На цену, где идея опровергнута — не туда, где убыток «кажется» малым. Затем размер под этот стоп. Long: стоп ниже входа. Short: выше. Урок 2.",
      "pt": "No preço que invalida sua ideia — não onde a perda «parece» pequena. Depois ajuste o tamanho a esse stop. Long: stop abaixo da entrada. Short: acima. Lição 2."
    },
    "keywords": {
      "en": [
        "stop",
        "stop-loss",
        "sl",
        "placement",
        "invalidation"
      ],
      "de": [
        "stop",
        "stop-loss",
        "sl",
        "platzierung",
        "ungültig"
      ],
      "tr": [
        "stop",
        "stop-loss",
        "sl",
        "geçersiz"
      ],
      "ar": [
        "أين",
        "أضع",
        "stop-loss"
      ],
      "es": [
        "dónde",
        "colocar",
        "el",
        "stop-loss"
      ],
      "ru": [
        "куда",
        "ставить",
        "стоп-лосс"
      ],
      "pt": [
        "onde",
        "colocar",
        "stop-loss"
      ]
    },
    "link": {
      "path": "/#lesson2",
      "label": {
        "en": "Lesson 2",
        "de": "Lektion 2",
        "tr": "Ders 2",
        "ar": "Lesson 2",
        "es": "Lesson 2",
        "ru": "Lesson 2",
        "pt": "Lesson 2"
      }
    },
    "related": [
      "position-size",
      "long-short",
      "stop-before-liq"
    ]
  },
  {
    "id": "risk-reward",
    "q": {
      "en": "What is risk/reward (R:R)?",
      "de": "Was ist Risk/Reward (CRV / R:R)?",
      "tr": "Risk/ödül (R:R) nedir?",
      "ar": "ما هو المخاطرة/العائد (R:R)؟",
      "es": "¿Qué es riesgo/recompensa (R:R)?",
      "ru": "Что такое риск/прибыль (R:R)?",
      "pt": "O que é risco/recompensa (R:R)?"
    },
    "a": {
      "en": "R:R compares potential win to risked amount. Higher R:R means you need fewer winners to break even (before costs). Example from lesson 3: 1R → 50% winners needed · 2R → 33.3% · 3R → 25%.",
      "de": "R:R / CRV vergleicht möglichen Gewinn mit dem Risiko. Höheres R:R heißt: du brauchst weniger Treffer zum Break-even (vor Kosten). Beispiel aus Lektion 3: 1R → 50 % · 2R → 33,3 % · 3R → 25 %.",
      "tr": "R:R, olası kazancı riske edilen tutarla karşılaştırır. Daha yüksek R:R, başa baş için daha az kazanan işlem demektir (maliyet öncesi). Ders 3 örneği: 1R → %50 · 2R → %33,3 · 3R → %25.",
      "ar": "R:R يقارن الربح المحتمل بالمبلغ المعرّض للمخاطرة. R:R أعلى يعني حاجة لصفقات رابحة أقل للتعادل (قبل التكاليف). مثال الدرس 3: 1R → 50% رابحة · 2R → 33.3% · 3R → 25%.",
      "es": "R:R compara la ganancia potencial con lo arriesgado. Un R:R mayor implica menos operaciones ganadoras para el punto de equilibrio (antes de costos). Ejemplo lección 3: 1R → 50% · 2R → 33,3% · 3R → 25%.",
      "ru": "R:R сравнивает потенциальную прибыль с риском. Больший R:R — меньше прибыльных сделок до безубытка (до комиссий). Пример урока 3: 1R → 50% · 2R → 33,3% · 3R → 25%.",
      "pt": "R:R compara ganho potencial ao valor em risco. R:R maior exige menos trades vencedores para o breakeven (antes de custos). Exemplo lição 3: 1R → 50% · 2R → 33,3% · 3R → 25%."
    },
    "keywords": {
      "en": [
        "rr",
        "r:r",
        "risk reward",
        "win rate",
        "crv"
      ],
      "de": [
        "rr",
        "r:r",
        "crv",
        "chance",
        "trefferquote"
      ],
      "tr": [
        "rr",
        "r:r",
        "risk ödül",
        "kazanma oranı"
      ],
      "ar": [
        "ما",
        "هو",
        "المخاطرة",
        "العائد",
        "r:r"
      ],
      "es": [
        "qué",
        "es",
        "riesgo",
        "recompensa",
        "r:r"
      ],
      "ru": [
        "что",
        "такое",
        "риск",
        "прибыль",
        "r:r"
      ],
      "pt": [
        "que",
        "risco",
        "recompensa",
        "r:r"
      ]
    },
    "link": {
      "path": "/#lesson3",
      "label": {
        "en": "Lesson 3",
        "de": "Lektion 3",
        "tr": "Ders 3",
        "ar": "Lesson 3",
        "es": "Lesson 3",
        "ru": "Lesson 3",
        "pt": "Lesson 3"
      }
    },
    "related": [
      "fees-eat-r",
      "take-profit",
      "position-size"
    ]
  },
  {
    "id": "fees-eat-r",
    "q": {
      "en": "How do fees affect my risk?",
      "de": "Wie beeinflussen Gebühren mein Risiko?",
      "tr": "Komisyonlar riskimi nasıl etkiler?",
      "ar": "كيف تؤثر الرسوم على مخاطرتي؟",
      "es": "¿Cómo afectan las comisiones mi riesgo?",
      "ru": "Как комиссии влияют на риск?",
      "pt": "Como as taxas afetam meu risco?"
    },
    "a": {
      "en": "Fees and slippage are charged on the whole position value, not just margin. On tight stops they can eat a large share of your planned risk. Lesson 4 example: 500 USDT position · 0.05% fee in and out = 0.50 USDT = 5% of a 10 USDT risk.",
      "de": "Gebühren und Slippage gelten auf den ganzen Positionswert, nicht nur auf die Margin. Bei engen Stops fressen sie einen großen Teil deines geplanten Risikos. Beispiel Lektion 4: 500 USDT Position · 0,05 % Gebühr rein und raus = 0,50 USDT = 5 % eines 10-USDT-Risikos.",
      "tr": "Komisyon ve kayma tüm pozisyon değeri üzerinden alınır, yalnızca teminattan değil. Dar stoplarda planlanan riskin büyük kısmını yer. Ders 4 örneği: 500 USDT pozisyon · %0,05 komisyon giriş ve çıkış = 0,50 USDT = 10 USDT riskin %5’i.",
      "ar": "الرسوم وSlippage تُحسب على قيمة المركز كاملة، لا الهامش فقط. مع ستوب ضيق قد تأكل جزءًا كبيرًا من المخاطرة المخططة. مثال الدرس 4: مركز 500 USDT · رسوم 0.05% دخول وخروج = 0.50 USDT = 5% من مخاطرة 10 USDT.",
      "es": "Comisiones y deslizamiento se cobran sobre el valor total de la posición, no solo el margen. Con stops ajustados pueden consumir gran parte del riesgo planeado. Ejemplo lección 4: posición 500 USDT · 0,05% ida y vuelta = 0,50 USDT = 5% de un riesgo de 10 USDT.",
      "ru": "Комиссии и проскальзывание берутся с полной стоимости позиции, не только с маржи. При узком стопе они могут съесть большую долю запланированного риска. Пример урока 4: позиция 500 USDT · 0,05% вход/выход = 0,50 USDT = 5% от риска 10 USDT.",
      "pt": "Taxas e Slippage incidem sobre o valor total da posição, não só a margem. Em stops curtos podem consumir boa parte do risco planejado. Exemplo lição 4: posição 500 USDT · 0,05% ida e volta = 0,50 USDT = 5% de um risco de 10 USDT."
    },
    "keywords": {
      "en": [
        "fees",
        "commission",
        "taker",
        "maker",
        "costs"
      ],
      "de": [
        "gebühren",
        "gebühr",
        "taker",
        "maker",
        "kosten"
      ],
      "tr": [
        "komisyon",
        "ücret",
        "taker",
        "maker",
        "maliyet"
      ],
      "ar": [
        "كيف",
        "تؤثر",
        "الرسوم",
        "على",
        "مخاطرتي"
      ],
      "es": [
        "cómo",
        "afectan",
        "las",
        "comisiones",
        "mi",
        "riesgo"
      ],
      "ru": [
        "как",
        "комиссии",
        "влияют",
        "на",
        "риск"
      ],
      "pt": [
        "como",
        "as",
        "taxas",
        "afetam",
        "meu",
        "risco"
      ]
    },
    "link": {
      "path": "/#lesson4",
      "label": {
        "en": "Lesson 4",
        "de": "Lektion 4",
        "tr": "Ders 4",
        "ar": "Lesson 4",
        "es": "Lesson 4",
        "ru": "Lesson 4",
        "pt": "Lesson 4"
      }
    },
    "related": [
      "slippage",
      "risk-reward",
      "break-even"
    ]
  },
  {
    "id": "long-short",
    "q": {
      "en": "Do Long and Short use the same rules?",
      "de": "Gelten für Long und Short dieselben Regeln?",
      "tr": "Long ve Short aynı kuralları mı kullanır?",
      "ar": "هل Long وShort نفس القواعد؟",
      "es": "¿Long y Short usan las mismas reglas?",
      "ru": "Одинаковы ли правила для лонга и шорта?",
      "pt": "Long e Short usam as mesmas regras?"
    },
    "a": {
      "en": "Yes for risk sizing. Long: stop below, target above. Short: stop above, target below. Plan both sides before entry. Lesson 5.",
      "de": "Ja für die Risikogröße. Long: Stop unten, Ziel oben. Short: Stop oben, Ziel unten. Beide Seiten vor dem Einstieg planen. Lektion 5.",
      "tr": "Risk boyutlandırmada evet. Long: stop altta, hedef üstte. Short: stop üstte, hedef altta. Girişten önce her iki tarafı planlayın. Ders 5.",
      "ar": "نعم لتحديد المخاطرة. Long: ستوب أسفل، هدف أعلى. Short: ستوب أعلى، هدف أسفل. خطط للجهتين قبل الدخول. الدرس 5.",
      "es": "Sí para el tamaño por riesgo. Long: stop abajo, objetivo arriba. Short: stop arriba, objetivo abajo. Planea ambos lados antes de entrar. Lección 5.",
      "ru": "Да для размера по риску. Long: стоп ниже, цель выше. Short: стоп выше, цель ниже. Планируйте обе стороны до входа. Урок 5.",
      "pt": "Sim para dimensionar risco. Long: stop abaixo, alvo acima. Short: stop acima, alvo abaixo. Planeje os dois lados antes de entrar. Lição 5."
    },
    "keywords": {
      "en": [
        "long",
        "short",
        "direction",
        "side"
      ],
      "de": [
        "long",
        "short",
        "richtung",
        "seite"
      ],
      "tr": [
        "long",
        "short",
        "yön",
        "taraf"
      ],
      "ar": [
        "هل",
        "long",
        "وshort",
        "نفس",
        "القواعد"
      ],
      "es": [
        "long",
        "short",
        "usan",
        "las",
        "mismas",
        "reglas"
      ],
      "ru": [
        "одинаковы",
        "ли",
        "правила",
        "для",
        "лонга",
        "шорта"
      ],
      "pt": [
        "long",
        "short",
        "usam",
        "as",
        "mesmas",
        "regras"
      ]
    },
    "link": {
      "path": "/#lesson5",
      "label": {
        "en": "Lesson 5",
        "de": "Lektion 5",
        "tr": "Ders 5",
        "ar": "Lesson 5",
        "es": "Lesson 5",
        "ru": "Lesson 5",
        "pt": "Lesson 5"
      }
    },
    "related": [
      "stop-placement",
      "position-size",
      "take-profit"
    ]
  },
  {
    "id": "leverage-vs-risk",
    "q": {
      "en": "Does higher leverage increase my risk?",
      "de": "Erhöht mehr Hebel mein Risiko?",
      "tr": "Daha yüksek kaldıraç riskimi artırır mı?",
      "ar": "هل رفع الرافعة يزيد مخاطرتي؟",
      "es": "¿Más apalancamiento aumenta mi riesgo?",
      "ru": "Повышает ли плечо мой риск?",
      "pt": "Mais alavancagem aumenta meu risco?"
    },
    "a": {
      "en": "If you keep the same stop and same risk %, leverage mainly changes locked margin and how close liquidation sits. Risk in USDT at the stop stays what you set – unless liquidation hits first. Lesson 6.",
      "de": "Bei gleichem Stop und gleichem Risiko-% ändert der Hebel vor allem die Margin und den Liquidationsabstand. Das USDT-Risiko am Stop bleibt – außer die Liquidation kommt früher. Lektion 6.",
      "tr": "Aynı stop ve aynı risk % ile kaldıraç esas olarak kilitlenen teminatı ve likidasyon uzaklığını değiştirir. Stoptaki USDT riski sizin ayarladığınızdır – likidasyon önce gelmezse. Ders 6.",
      "ar": "مع نفس الستوب ونفس % المخاطرة، الرافعة تغيّر أساسًا الهامش المقفل وقرب التصفية. مخاطرة USDT عند الستوب تبقى كما حددتها — ما لم تسبقها التصفية. الدرس 6.",
      "es": "Con el mismo stop y el mismo % de riesgo, el apalancamiento cambia sobre todo el margen bloqueado y la cercanía a la liquidación. El riesgo en USDT en el stop sigue siendo el que fijaste, salvo que liquide antes. Lección 6.",
      "ru": "При том же стопе и том же % риска плечо в основном меняет заблокированную маржу и близость ликвидации. Риск в USDT на стопе остаётся заданным — если ликвидация не раньше. Урок 6.",
      "pt": "Com o mesmo stop e o mesmo % de risco, a alavancagem muda sobretudo a margem bloqueada e a proximidade da liquidação. O risco em USDT no stop permanece o definido — a menos que liquide antes. Lição 6."
    },
    "keywords": {
      "en": [
        "leverage",
        "margin",
        "10x",
        "risk"
      ],
      "de": [
        "hebel",
        "leverage",
        "margin",
        "10x",
        "risiko"
      ],
      "tr": [
        "kaldıraç",
        "teminat",
        "10x",
        "risk"
      ],
      "ar": [
        "هل",
        "رفع",
        "الرافعة",
        "يزيد",
        "مخاطرتي"
      ],
      "es": [
        "más",
        "apalancamiento",
        "aumenta",
        "mi",
        "riesgo"
      ],
      "ru": [
        "повышает",
        "ли",
        "плечо",
        "мой",
        "риск"
      ],
      "pt": [
        "mais",
        "alavancagem",
        "aumenta",
        "meu",
        "risco"
      ]
    },
    "link": {
      "path": "/#lesson6",
      "label": {
        "en": "Lesson 6",
        "de": "Lektion 6",
        "tr": "Ders 6",
        "ar": "Lesson 6",
        "es": "Lesson 6",
        "ru": "Lesson 6",
        "pt": "Lesson 6"
      }
    },
    "related": [
      "liquidation",
      "stop-before-liq",
      "risk-percent"
    ]
  },
  {
    "id": "funding",
    "q": {
      "en": "What is funding on perpetuals?",
      "de": "Was ist Funding bei Perpetuals?",
      "tr": "Perpetual’larda funding nedir?",
      "ar": "ما هو Funding في العقود الدائمة؟",
      "es": "¿Qué es el funding en perpetuos?",
      "ru": "Что такое funding на перпетуалах?",
      "pt": "O que é funding em perpétuos?"
    },
    "a": {
      "en": "Longs and shorts periodically exchange funding (often every 8h; Hyperliquid is hourly). Positive rate: longs pay shorts. For longer holds, enter expected funding in Advanced. Lesson 7.",
      "de": "Longs und Shorts tauschen regelmäßig Funding (oft alle 8 Std.; Hyperliquid stündlich). Positiver Satz: Longs zahlen an Shorts. Bei längerer Haltung unter Erweitert eintragen. Lektion 7.",
      "tr": "Long ve short’lar düzenli funding alışverişi yapar (genelde 8 saatte bir; Hyperliquid saatlik). Pozitif oran: long’lar short’lara öder. Uzun tutuşlarda Gelişmiş’e girin. Ders 7.",
      "ar": "Long وShort يتبادلان Funding دوريًا (غالبًا كل 8 ساعات؛ Hyperliquid كل ساعة). معدل موجب: Long يدفع لـ Short. للاحتفاظ الأطول، أدخل Funding المتوقع في المتقدم. الدرس 7.",
      "es": "Longs y shorts intercambian funding periódicamente (a menudo cada 8 h; Hyperliquid cada hora). Tasa positiva: longs pagan a shorts. Para holds largos, ingrésalo en Avanzado. Lección 7.",
      "ru": "Long и short периодически обмениваются funding (часто каждые 8 ч; Hyperliquid — каждый час). Положительная ставка: long платят short. При длинном удержании введите ожидаемый funding в «Дополнительно». Урок 7.",
      "pt": "Longs e shorts trocam funding periodicamente (muitas vezes a cada 8 h; Hyperliquid hourly). Taxa positiva: longs pagam shorts. Em holds longos, informe o funding esperado em Avançado. Lição 7."
    },
    "keywords": {
      "en": [
        "funding",
        "perpetual",
        "8h",
        "rate"
      ],
      "de": [
        "funding",
        "perpetual",
        "8h",
        "satz"
      ],
      "tr": [
        "funding",
        "perpetual",
        "oran",
        "saatlik"
      ],
      "ar": [
        "ما",
        "هو",
        "funding",
        "في",
        "العقود",
        "الدائمة"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "funding",
        "en",
        "perpetuos"
      ],
      "ru": [
        "что",
        "такое",
        "funding",
        "на",
        "перпетуалах"
      ],
      "pt": [
        "que",
        "funding",
        "em",
        "perpétuos"
      ]
    },
    "link": {
      "path": "/#lesson7",
      "label": {
        "en": "Lesson 7",
        "de": "Lektion 7",
        "tr": "Ders 7",
        "ar": "Lesson 7",
        "es": "Lesson 7",
        "ru": "Lesson 7",
        "pt": "Lesson 7"
      }
    },
    "related": [
      "fees-eat-r",
      "what-is-lotwise",
      "live-only"
    ]
  },
  {
    "id": "drawdown",
    "q": {
      "en": "Why keep risk per trade small?",
      "de": "Warum kleines Risiko pro Trade?",
      "tr": "Neden işlem başına risk küçük tutulur?",
      "ar": "لماذا أبقي مخاطرة الصفقة صغيرة؟",
      "es": "¿Por qué mantener el riesgo por trade pequeño?",
      "ru": "Зачем держать риск на сделку маленьким?",
      "pt": "Por que manter o risco por trade baixo?"
    },
    "a": {
      "en": "Losses need larger percentage gains to recover. Lesson 8: −10% → +11.1% · −20% → +25% · −30% → +42.9% · −50% → +100%. Small risk per trade softens drawdowns.",
      "de": "Verluste brauchen größere %-Gewinne zur Erholung. Lektion 8: −10 % → +11,1 % · −20 % → +25 % · −30 % → +42,9 % · −50 % → +100 %. Kleines Risiko pro Trade dämpft Drawdowns.",
      "tr": "Kayıplar toparlanmak için daha büyük % kazanç ister. Ders 8: −%10 → +%11,1 · −%20 → +%25 · −%30 → +%42,9 · −%50 → +%100. İşlem başına küçük risk düşüşleri yumuşatır.",
      "ar": "الخسائر تحتاج مكاسب نسبية أكبر للتعافي. الدرس 8: −10% → +11.1% · −20% → +25% · −30% → +42.9% · −50% → +100%. مخاطرة صغيرة لكل صفقة تخفّف Drawdown.",
      "es": "Las pérdidas requieren mayores ganancias % para recuperarse. Lección 8: −10% → +11,1% · −20% → +25% · −30% → +42,9% · −50% → +100%. Riesgo pequeño por trade amortigua el drawdown.",
      "ru": "После убытков нужен больший % прибыли для восстановления. Урок 8: −10% → +11,1% · −20% → +25% · −30% → +42,9% · −50% → +100%. Малый риск на сделку смягчает просадку.",
      "pt": "Perdas exigem ganhos percentuais maiores para recuperar. Lição 8: −10% → +11,1% · −20% → +25% · −30% → +42,9% · −50% → +100%. Risco pequeno por trade suaviza o drawdown."
    },
    "keywords": {
      "en": [
        "drawdown",
        "recovery",
        "compound",
        "small risk"
      ],
      "de": [
        "drawdown",
        "erholung",
        "verlustserie",
        "kleines risiko"
      ],
      "tr": [
        "düşüş",
        "toparlanma",
        "küçük risk"
      ],
      "ar": [
        "لماذا",
        "أبقي",
        "مخاطرة",
        "الصفقة",
        "صغيرة"
      ],
      "es": [
        "por",
        "qué",
        "mantener",
        "el",
        "riesgo",
        "por",
        "trade",
        "pequeño"
      ],
      "ru": [
        "зачем",
        "держать",
        "риск",
        "на",
        "сделку",
        "маленьким"
      ],
      "pt": [
        "por",
        "que",
        "manter",
        "risco",
        "por",
        "trade",
        "baixo"
      ]
    },
    "link": {
      "path": "/#lesson8",
      "label": {
        "en": "Lesson 8",
        "de": "Lektion 8",
        "tr": "Ders 8",
        "ar": "Lesson 8",
        "es": "Lesson 8",
        "ru": "Lesson 8",
        "pt": "Lesson 8"
      }
    },
    "related": [
      "risk-first",
      "risk-percent",
      "journal-why"
    ]
  },
  {
    "id": "journal-why",
    "q": {
      "en": "Why keep a trading journal?",
      "de": "Warum ein Trading-Journal führen?",
      "tr": "Neden işlem günlüğü tutulur?",
      "ar": "لماذا أحتفظ بيومية تداول؟",
      "es": "¿Por qué llevar un diario de trading?",
      "ru": "Зачем вести торговый журнал?",
      "pt": "Por que manter um diário de trading?"
    },
    "a": {
      "en": "Log every trade (including losses), measure results in R, note rule breaks, review weekly. Lotwise Journal stores data only in your browser. Lesson 9.",
      "de": "Jeden Trade loggen (auch Verluste), in R messen, Regelbrüche notieren, wöchentlich reviewen. Das Lotwise-Journal speichert nur lokal im Browser. Lektion 9.",
      "tr": "Her işlemi kaydedin (kayıplar dahil), sonucu R ile ölçün, kural ihlallerini not edin, haftalık gözden geçirin. Lotwise Günlük yalnızca tarayıcıda saklar. Ders 9.",
      "ar": "سجّل كل صفقة (بما فيها الخسائر)، قِس النتائج بـ R، دوّن مخالفات القواعد، راجع أسبوعيًا. يومية Lotwise تُخزَّن في متصفحك فقط. الدرس 9.",
      "es": "Registra cada trade (incluidas pérdidas), mide en R, anota rupturas de reglas, revisa semanalmente. El diario Lotwise guarda datos solo en tu navegador. Lección 9.",
      "ru": "Записывайте каждую сделку (включая убытки), считайте в R, отмечайте нарушения правил, разбирайте еженедельно. Журнал Lotwise хранится только в браузере. Урок 9.",
      "pt": "Registre cada trade (incluindo perdas), meça em R, anote quebras de regra, revise semanalmente. O diário Lotwise fica só no navegador. Lição 9."
    },
    "keywords": {
      "en": [
        "journal",
        "log",
        "statistics",
        "review",
        "r multiple"
      ],
      "de": [
        "journal",
        "tagebuch",
        "statistik",
        "review",
        "r"
      ],
      "tr": [
        "günlük",
        "journal",
        "istatistik",
        "inceleme"
      ],
      "ar": [
        "لماذا",
        "أحتفظ",
        "بيومية",
        "تداول"
      ],
      "es": [
        "por",
        "qué",
        "llevar",
        "un",
        "diario",
        "de",
        "trading"
      ],
      "ru": [
        "зачем",
        "вести",
        "торговый",
        "журнал"
      ],
      "pt": [
        "por",
        "que",
        "manter",
        "um",
        "diário",
        "de",
        "trading"
      ]
    },
    "link": {
      "path": "/journal/",
      "label": {
        "en": "Open Journal",
        "de": "Journal öffnen",
        "tr": "Günlüğü aç",
        "ar": "Open Journal",
        "es": "Open Journal",
        "ru": "Open Journal",
        "pt": "Open Journal"
      }
    },
    "related": [
      "privacy-local",
      "replay-practice",
      "drawdown"
    ]
  },
  {
    "id": "risk-percent",
    "q": {
      "en": "What does the risk % field mean?",
      "de": "Was bedeutet das Risiko-%-Feld?",
      "tr": "Risk % alanı ne anlama gelir?",
      "ar": "ماذا يعني حقل نسبة المخاطرة؟",
      "es": "¿Qué significa el campo de riesgo %?",
      "ru": "Что означает поле риска %?",
      "pt": "O que significa o campo risco %?"
    },
    "a": {
      "en": "How much of your account you accept to lose if the stop is hit. Many traders use about 0.5–2%. You can also enter a fixed USDT risk.",
      "de": "Wie viel vom Konto du verlieren willst, wenn der Stop erreicht wird. Viele Trader nehmen etwa 0,5–2 %. Alternativ festen USDT-Betrag eintragen.",
      "tr": "Stop çalışırsa hesabın ne kadarını kaybetmeyi kabul ettiğiniz. Birçok trader yaklaşık %0,5–2 kullanır. Sabit USDT riski de girebilirsiniz.",
      "ar": "كم من حسابك تقبل خسارته إذا اشتغل الستوب. كثير من المتداولين يستخدمون حوالي 0.5–2%. يمكنك أيضًا إدخال مخاطرة USDT ثابتة.",
      "es": "Cuánto de tu cuenta aceptas perder si se activa el stop. Muchos traders usan ~0,5–2%. También puedes ingresar un riesgo fijo en USDT.",
      "ru": "Сколько счёта вы готовы потерять при срабатывании стопа. Многие используют ~0,5–2%. Можно ввести фиксированный риск в USDT.",
      "pt": "Quanto da conta você aceita perder se o stop acionar. Muitos traders usam ~0,5–2%. Também dá para informar risco fixo em USDT."
    },
    "keywords": {
      "en": [
        "risk percent",
        "risk %",
        "account risk",
        "hint"
      ],
      "de": [
        "risiko %",
        "risikoprozent",
        "konto",
        "hinweis"
      ],
      "tr": [
        "risk %",
        "yüzde",
        "hesap riski"
      ],
      "ar": [
        "ماذا",
        "يعني",
        "حقل",
        "نسبة",
        "المخاطرة"
      ],
      "es": [
        "qué",
        "significa",
        "el",
        "campo",
        "de",
        "riesgo"
      ],
      "ru": [
        "что",
        "означает",
        "поле",
        "риска"
      ],
      "pt": [
        "que",
        "significa",
        "campo",
        "risco"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Calculator · risk field (?)",
        "de": "Rechner · Risiko-Feld (?)",
        "tr": "Hesaplayıcı · risk alanı (?)",
        "ar": "Calculator · risk field (?)",
        "es": "Calculator · risk field (?)",
        "ru": "Calculator · risk field (?)",
        "pt": "Calculator · risk field (?)"
      }
    },
    "related": [
      "position-size",
      "risk-first",
      "equity-field"
    ]
  },
  {
    "id": "equity-field",
    "q": {
      "en": "What is account size / equity in the calculator?",
      "de": "Was ist Kontogröße / Equity im Rechner?",
      "tr": "Hesaplayıcıda hesap büyüklüğü / equity nedir?",
      "ar": "ما هو حجم الحساب / equity في الحاسبة؟",
      "es": "¿Qué es tamaño de cuenta / equity en la calculadora?",
      "ru": "Что такое размер счёта / equity в калькуляторе?",
      "pt": "O que é tamanho da conta / equity na calculadora?"
    },
    "a": {
      "en": "The money in your futures account that you trade with (balance or equity). Risk % is taken from this number.",
      "de": "Das Geld auf deinem Futures-Konto, mit dem du handelst (Guthaben bzw. Equity). Das Risiko-% bezieht sich darauf.",
      "tr": "İşlem yaptığınız vadeli hesaptaki para (bakiye veya özkaynak). Risk % bu tutardan alınır.",
      "ar": "المال في حساب العقود الذي تتداول به (الرصيد أو equity). تُؤخذ نسبة المخاطرة من هذا الرقم.",
      "es": "El dinero en tu cuenta de futuros con el que operas (saldo o equity). El % de riesgo se toma de ese número.",
      "ru": "Деньги на фьючерсном счёте, которыми вы торгуете (баланс или equity). Процент риска берётся от этой суммы.",
      "pt": "O dinheiro na conta de futuros que você usa (saldo ou equity). O % de risco é calculado sobre esse valor."
    },
    "keywords": {
      "en": [
        "equity",
        "balance",
        "account size",
        "capital"
      ],
      "de": [
        "equity",
        "guthaben",
        "kontogröße",
        "kapital"
      ],
      "tr": [
        "equity",
        "bakiye",
        "hesap",
        "sermaye"
      ],
      "ar": [
        "ما",
        "هو",
        "حجم",
        "الحساب",
        "equity",
        "في",
        "الحاسبة"
      ],
      "es": [
        "qué",
        "es",
        "tamaño",
        "de",
        "cuenta",
        "equity",
        "en",
        "la",
        "calculadora"
      ],
      "ru": [
        "что",
        "такое",
        "размер",
        "счёта",
        "equity",
        "калькуляторе"
      ],
      "pt": [
        "que",
        "tamanho",
        "da",
        "conta",
        "equity",
        "na",
        "calculadora"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Calculator",
        "de": "Rechner",
        "tr": "Hesaplayıcı",
        "ar": "Calculator",
        "es": "Calculator",
        "ru": "Calculator",
        "pt": "Calculator"
      }
    },
    "related": [
      "risk-percent",
      "position-size"
    ]
  },
  {
    "id": "entry-stop-hints",
    "q": {
      "en": "What are entry and stop in the calculator?",
      "de": "Was sind Entry und Stop im Rechner?",
      "tr": "Hesaplayıcıda giriş ve stop nedir?",
      "ar": "ما هي الدخول والستوب في الحاسبة؟",
      "es": "¿Qué son entrada y stop en la calculadora?",
      "ru": "Что такое вход и стоп в калькуляторе?",
      "pt": "O que são entrada e stop na calculadora?"
    },
    "a": {
      "en": "Entry is the (planned) open price. Stop is where you exit if wrong: long below entry, short above. Tap the ? next to each field for the built-in explanation.",
      "de": "Entry ist der (geplante) Einstiegspreis. Stop ist der Ausstieg, wenn die Idee falsch ist: Long darunter, Short darüber. Tippe auf ? neben dem Feld für die Erklärung.",
      "tr": "Giriş, (planlanan) açılış fiyatıdır. Stop, fikir yanlışsa çıkış noktasıdır: long’da altında, short’ta üstünde. Her alanın yanındaki ? açıklamayı açar.",
      "ar": "الدخول هو سعر الفتح (المخطط). الستوب هو الخروج إذا أخطأت: Long تحت الدخول، Short فوقه. اضغط ? بجانب كل حقل للشرح المدمج.",
      "es": "Entrada es el precio de apertura (planeado). Stop es dónde sales si la idea falla: long debajo, short arriba. Toca ? junto al campo para la explicación.",
      "ru": "Вход — плановая цена открытия. Стоп — выход при ошибке: long ниже входа, short выше. Нажмите ? у поля для подсказки.",
      "pt": "Entrada é o preço de abertura (planejado). Stop é onde você sai se a ideia falhar: long abaixo, short acima. Toque em ? ao lado do campo."
    },
    "keywords": {
      "en": [
        "entry",
        "stop",
        "explain",
        "hint",
        "?"
      ],
      "de": [
        "entry",
        "einstieg",
        "stop",
        "erklären",
        "hinweis"
      ],
      "tr": [
        "giriş",
        "entry",
        "stop",
        "açıkla"
      ],
      "ar": [
        "ما",
        "هي",
        "الدخول",
        "والستوب",
        "في",
        "الحاسبة"
      ],
      "es": [
        "qué",
        "son",
        "entrada",
        "stop",
        "en",
        "la",
        "calculadora"
      ],
      "ru": [
        "что",
        "такое",
        "вход",
        "стоп",
        "калькуляторе"
      ],
      "pt": [
        "que",
        "são",
        "entrada",
        "stop",
        "na",
        "calculadora"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Calculator",
        "de": "Rechner",
        "tr": "Hesaplayıcı",
        "ar": "Calculator",
        "es": "Calculator",
        "ru": "Calculator",
        "pt": "Calculator"
      }
    },
    "related": [
      "stop-placement",
      "take-profit",
      "position-size"
    ]
  },
  {
    "id": "take-profit",
    "q": {
      "en": "Is take-profit required?",
      "de": "Ist ein Take-Profit Pflicht?",
      "tr": "Take-profit zorunlu mu?",
      "ar": "هل Take-Profit إلزامي؟",
      "es": "¿Es obligatorio el Take-Profit?",
      "ru": "Обязателен ли take-profit?",
      "pt": "Take-Profit é obrigatório?"
    },
    "a": {
      "en": "No. TP is optional and only used for profit and R:R lines in the calculator. Size still comes from equity, risk and stop.",
      "de": "Nein. TP ist optional und dient nur Gewinn- und R:R-Zeilen. Die Größe kommt weiter aus Equity, Risiko und Stop.",
      "tr": "Hayır. TP isteğe bağlıdır; yalnızca kâr ve R:R satırları için. Büyüklük yine equity, risk ve stoptan gelir.",
      "ar": "لا. TP اختياري ويُستخدم فقط لأسطر الربح وR:R في الحاسبة. الحجم ما زال من equity والمخاطرة والستوب.",
      "es": "No. El TP es opcional y solo sirve para líneas de beneficio y R:R. El tamaño sigue viniendo de equity, riesgo y stop.",
      "ru": "Нет. TP необязателен и нужен только для строк прибыли и R:R. Размер по-прежнему из equity, риска и стопа.",
      "pt": "Não. O TP é opcional e serve só para linhas de lucro e R:R. O tamanho ainda vem de equity, risco e stop."
    },
    "keywords": {
      "en": [
        "take profit",
        "tp",
        "target",
        "optional"
      ],
      "de": [
        "take profit",
        "tp",
        "ziel",
        "optional"
      ],
      "tr": [
        "take profit",
        "tp",
        "hedef",
        "isteğe"
      ],
      "ar": [
        "هل",
        "take-profit",
        "إلزامي"
      ],
      "es": [
        "es",
        "obligatorio",
        "el",
        "take-profit"
      ],
      "ru": [
        "обязателен",
        "ли",
        "take-profit"
      ],
      "pt": [
        "take-profit",
        "obrigatório"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Calculator · TP (?)",
        "de": "Rechner · TP (?)",
        "tr": "Hesaplayıcı · TP (?)",
        "ar": "Calculator · TP (?)",
        "es": "Calculator · TP (?)",
        "ru": "Calculator · TP (?)",
        "pt": "Calculator · TP (?)"
      }
    },
    "related": [
      "risk-reward",
      "entry-stop-hints"
    ]
  },
  {
    "id": "leverage-field",
    "q": {
      "en": "What does leverage do in the calculator?",
      "de": "Was macht der Hebel im Rechner?",
      "tr": "Hesaplayıcıda kaldıraç ne işe yarar?",
      "ar": "ماذا تفعل الرافعة في الحاسبة؟",
      "es": "¿Qué hace el apalancamiento en la calculadora?",
      "ru": "Что делает плечо в калькуляторе?",
      "pt": "O que a alavancagem faz na calculadora?"
    },
    "a": {
      "en": "It changes only the margin the exchange would lock – not your loss at the stop (unless liquidation comes first). See the ? hint on the leverage field.",
      "de": "Er ändert nur die Margin, die die Börse blockieren würde – nicht den Verlust am Stop (außer Liquidation kommt früher). Siehe ? am Hebel-Feld.",
      "tr": "Yalnızca borsanın kilitleyeceği teminatı değiştirir – stoptaki zararı değil (likidasyon önce gelmezse). Kaldıraç alanındaki ?’ya bakın.",
      "ar": "تغيّر فقط الهامش الذي ستقفله المنصة — لا خسارتك عند الستوب (ما لم تسبق التصفية). انظر تلميح ? عند حقل الرافعة.",
      "es": "Solo cambia el margen que el exchange bloquearía, no tu pérdida en el stop (salvo que liquide antes). Ver ? en el campo de apalancamiento.",
      "ru": "Меняет только маржу, которую заблокирует биржа — не убыток на стопе (если ликвидация не раньше). См. ? у поля плеча.",
      "pt": "Altera só a margem que a exchange bloquearia — não a perda no stop (a menos que liquide antes). Veja ? no campo de alavancagem."
    },
    "keywords": {
      "en": [
        "leverage field",
        "margin locked",
        "hint"
      ],
      "de": [
        "hebel feld",
        "margin",
        "hinweis"
      ],
      "tr": [
        "kaldıraç alanı",
        "teminat",
        "ipucu"
      ],
      "ar": [
        "ماذا",
        "تفعل",
        "الرافعة",
        "في",
        "الحاسبة"
      ],
      "es": [
        "qué",
        "hace",
        "el",
        "apalancamiento",
        "en",
        "la",
        "calculadora"
      ],
      "ru": [
        "что",
        "делает",
        "плечо",
        "калькуляторе"
      ],
      "pt": [
        "que",
        "alavancagem",
        "faz",
        "na",
        "calculadora"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Calculator · leverage (?)",
        "de": "Rechner · Hebel (?)",
        "tr": "Hesaplayıcı · kaldıraç (?)",
        "ar": "Calculator · leverage (?)",
        "es": "Calculator · leverage (?)",
        "ru": "Calculator · leverage (?)",
        "pt": "Calculator · leverage (?)"
      }
    },
    "related": [
      "leverage-vs-risk",
      "liquidation"
    ]
  },
  {
    "id": "lot-step",
    "q": {
      "en": "What is quantity step / lot size?",
      "de": "Was ist Mengenschritt / Lot-Größe?",
      "tr": "Miktar adımı / lot nedir?",
      "ar": "ما هو خطوة الكمية / حجم اللوت؟",
      "es": "¿Qué es el paso de cantidad / tamaño de lote?",
      "ru": "Что такое шаг количества / размер лота?",
      "pt": "O que é passo de quantidade / tamanho do lote?"
    },
    "a": {
      "en": "The smallest quantity change the exchange allows (e.g. 0.001 BTC). Lotwise rounds size DOWN to that step so you never risk more than planned.",
      "de": "Kleinste Mengenänderung der Börse (z. B. 0,001 BTC). Lotwise rundet die Größe darauf AB, damit du nie mehr riskierst als geplant.",
      "tr": "Borsanın izin verdiği en küçük miktar değişimi (örn. 0,001 BTC). Lotwise büyüklüğü aşağı yuvarlar; planlanandan fazla risk almazsınız.",
      "ar": "أصغر تغيّر مسموح به في الكمية (مثلاً 0.001 BTC). Lotwise يقرب الحجم للأسفل حتى لا تخاطر بأكثر من المخطط.",
      "es": "El cambio mínimo de cantidad que permite el exchange (p. ej. 0,001 BTC). Lotwise redondea hacia abajo para no arriesgar más de lo planeado.",
      "ru": "Минимальный шаг изменения объёма на бирже (напр. 0,001 BTC). Lotwise округляет вниз, чтобы не превысить запланированный риск.",
      "pt": "Menor mudança de quantidade permitida (ex.: 0,001 BTC). O Lotwise arredonda para baixo para não arriscar mais que o planejado."
    },
    "keywords": {
      "en": [
        "step",
        "lot",
        "qty step",
        "round down"
      ],
      "de": [
        "mengenschritt",
        "lot",
        "abrunden",
        "schritt"
      ],
      "tr": [
        "adım",
        "lot",
        "yuvarlama",
        "miktar"
      ],
      "ar": [
        "ما",
        "هو",
        "خطوة",
        "الكمية",
        "حجم",
        "اللوت"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "paso",
        "de",
        "cantidad",
        "tamaño",
        "de",
        "lote"
      ],
      "ru": [
        "что",
        "такое",
        "шаг",
        "количества",
        "размер",
        "лота"
      ],
      "pt": [
        "que",
        "passo",
        "de",
        "quantidade",
        "tamanho",
        "do",
        "lote"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Calculator · step (?)",
        "de": "Rechner · Schritt (?)",
        "tr": "Hesaplayıcı · adım (?)",
        "ar": "Calculator · step (?)",
        "es": "Calculator · step (?)",
        "ru": "Calculator · step (?)",
        "pt": "Calculator · step (?)"
      }
    },
    "related": [
      "position-size",
      "min-notional"
    ]
  },
  {
    "id": "slippage",
    "q": {
      "en": "What is slippage?",
      "de": "Was ist Slippage?",
      "tr": "Kayma (slippage) nedir?",
      "ar": "ما هو Slippage؟",
      "es": "¿Qué es el deslizamiento (slippage)?",
      "ru": "Что такое проскальзывание?",
      "pt": "O que é Slippage?"
    },
    "a": {
      "en": "Slippage is not a fee – it is a worse fill than planned. Entered in basis points (1 bp = 0.01%). Market and stop orders often slip a few bp.",
      "de": "Slippage ist keine Gebühr, sondern ein schlechterer Fill als geplant. In Basispunkten (1 bp = 0,01 %). Market- und Stop-Orders rutschen oft ein paar bp.",
      "tr": "Kayma komisyon değildir; planlanandan kötü gerçekleşmedir. Baz puan cinsinden (1 bp = %0,01). Piyasa ve stop emirleri genelde birkaç bp kayar.",
      "ar": "Slippage ليس رسومًا — إنه تنفيذ أسوأ من المخطط. يُدخل بنقاط الأساس (1 bp = 0.01%). أوامر السوق والستوب غالبًا تنزلق بضع bp.",
      "es": "No es una comisión: es un fill peor que lo planeado. Se ingresa en puntos básicos (1 bp = 0,01%). Órdenes market y stop suelen deslizarse unos bp.",
      "ru": "Это не комиссия, а худшее исполнение, чем планировали. Вводится в базисных пунктах (1 bp = 0,01%). Рыночные и стоп-ордера часто проскальзывают на несколько bp.",
      "pt": "Não é taxa — é execução pior que o planejado. Informe em pontos base (1 bp = 0,01%). Ordens market e stop costumam escorregar alguns bp."
    },
    "keywords": {
      "en": [
        "slippage",
        "slip",
        "bps",
        "fill"
      ],
      "de": [
        "slippage",
        "rutschen",
        "bp",
        "fill"
      ],
      "tr": [
        "kayma",
        "slippage",
        "bp",
        "gerçekleşme"
      ],
      "ar": [
        "ما",
        "هو",
        "slippage"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "deslizamiento",
        "slippage"
      ],
      "ru": [
        "что",
        "такое",
        "проскальзывание"
      ],
      "pt": [
        "que",
        "slippage"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Calculator · slippage (?)",
        "de": "Rechner · Slippage (?)",
        "tr": "Hesaplayıcı · kayma (?)",
        "ar": "Calculator · slippage (?)",
        "es": "Calculator · slippage (?)",
        "ru": "Calculator · slippage (?)",
        "pt": "Calculator · slippage (?)"
      }
    },
    "related": [
      "fees-eat-r",
      "break-even"
    ]
  },
  {
    "id": "min-notional",
    "q": {
      "en": "What are min quantity and min notional?",
      "de": "Was sind Mindestmenge und Min.-Notional?",
      "tr": "Min. miktar ve min. notional nedir?",
      "ar": "ما هي الحد الأدنى للكمية والقيمة الاسمية؟",
      "es": "¿Qué son cantidad mínima y notional mínimo?",
      "ru": "Что такое мин. количество и мин. номинал?",
      "pt": "O que são quantidade mín. e notional mín.?"
    },
    "a": {
      "en": "Exchange rules for the smallest order quantity and smallest order value (often ~5 USDT). Leave empty if unknown; pair change can load them from public market data.",
      "de": "Börsenregeln für kleinste Ordermenge und kleinsten Orderwert (oft ~5 USDT). Unbekannt → leer lassen; Paarwechsel kann sie aus öffentlichen Daten laden.",
      "tr": "En küçük emir miktarı ve değeri (genelde ~5 USDT) için borsa kuralları. Bilmiyorsanız boş bırakın; parite değişimi herkese açık veriden doldurabilir.",
      "ar": "قواعد المنصة لأصغر كمية وأصغر قيمة أمر (غالبًا ~5 USDT). اتركها فارغة إن لم تعرف؛ تغيير الزوج قد يحمّلها من بيانات السوق العامة.",
      "es": "Reglas del exchange para la menor cantidad y valor de orden (a menudo ~5 USDT). Déjalo vacío si no sabes; cambiar el par puede cargarlos desde datos públicos.",
      "ru": "Правила биржи для минимального объёма и стоимости ордера (часто ~5 USDT). Оставьте пустым, если не знаете; смена пары может подгрузить из открытых данных.",
      "pt": "Regras da exchange para menor quantidade e valor de ordem (muitas vezes ~5 USDT). Deixe vazio se não souber; mudar o par pode carregar de dados públicos."
    },
    "keywords": {
      "en": [
        "min qty",
        "min notional",
        "minimum order"
      ],
      "de": [
        "mindestmenge",
        "min notional",
        "mindestorder"
      ],
      "tr": [
        "min miktar",
        "min notional",
        "minimum emir"
      ],
      "ar": [
        "ما",
        "هي",
        "الحد",
        "الأدنى",
        "للكمية",
        "والقيمة",
        "الاسمية"
      ],
      "es": [
        "qué",
        "son",
        "cantidad",
        "mínima",
        "notional",
        "mínimo"
      ],
      "ru": [
        "что",
        "такое",
        "мин.",
        "количество",
        "мин.",
        "номинал"
      ],
      "pt": [
        "que",
        "são",
        "quantidade",
        "mín.",
        "notional",
        "mín."
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Calculator",
        "de": "Rechner",
        "tr": "Hesaplayıcı",
        "ar": "Calculator",
        "es": "Calculator",
        "ru": "Calculator",
        "pt": "Calculator"
      }
    },
    "related": [
      "lot-step",
      "position-size"
    ]
  },
  {
    "id": "pnl-tab",
    "q": {
      "en": "What is the Trade PnL tab for?",
      "de": "Wofür ist der Tab Gewinn/Verlust?",
      "tr": "İşlem K/Z sekmesi ne için?",
      "ar": "لماذا تبويب ربح/خسارة الصفقة؟",
      "es": "¿Para qué es la pestaña PnL del trade?",
      "ru": "Зачем вкладка PnL сделки?",
      "pt": "Para que serve a aba PnL do trade?"
    },
    "a": {
      "en": "It reconstructs realized PnL from entry, exit, size, fees, funding and optional planned risk – useful after a trade or for what-if checks.",
      "de": "Er rechnet den realisierten GuV aus Entry, Exit, Größe, Gebühren, Funding und optionalem Planrisiko – nach dem Trade oder für Was-wäre-wenn.",
      "tr": "Giriş, çıkış, büyüklük, komisyon, funding ve isteğe bağlı planlanan riskten gerçekleşen K/Z’yi hesaplar – işlem sonrası veya senaryo için.",
      "ar": "يعيد بناء الربح/الخسارة المحقق من الدخول والخروج والحجم والرسوم وFunding ومخاطرة مخططة اختيارية — مفيد بعد صفقة أو لسيناريوهات ماذا-لو.",
      "es": "Reconstruye el PnL realizado con entrada, salida, tamaño, comisiones, funding y riesgo planeado opcional; útil tras un trade o para escenarios.",
      "ru": "Восстанавливает реализованный PnL из входа, выхода, размера, комиссий, funding и опционального планового риска — после сделки или для «что если».",
      "pt": "Reconstrói o PnL realizado com entrada, saída, tamanho, taxas, funding e risco planejado opcional — útil após o trade ou em cenários."
    },
    "keywords": {
      "en": [
        "pnl",
        "profit",
        "loss",
        "tab",
        "realized"
      ],
      "de": [
        "guv",
        "gewinn",
        "verlust",
        "tab",
        "pnl"
      ],
      "tr": [
        "k/z",
        "kâr",
        "zarar",
        "sekme",
        "pnl"
      ],
      "ar": [
        "لماذا",
        "تبويب",
        "ربح",
        "خسارة",
        "الصفقة"
      ],
      "es": [
        "para",
        "qué",
        "es",
        "la",
        "pestaña",
        "pnl",
        "del",
        "trade"
      ],
      "ru": [
        "зачем",
        "вкладка",
        "pnl",
        "сделки"
      ],
      "pt": [
        "para",
        "que",
        "serve",
        "aba",
        "pnl",
        "do",
        "trade"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Calculator · Trade PnL",
        "de": "Rechner · Gewinn/Verlust",
        "tr": "Hesaplayıcı · K/Z",
        "ar": "Calculator · Trade PnL",
        "es": "Calculator · Trade PnL",
        "ru": "Calculator · Trade PnL",
        "pt": "Calculator · Trade PnL"
      }
    },
    "related": [
      "break-even",
      "fees-eat-r",
      "journal-why"
    ]
  },
  {
    "id": "break-even",
    "q": {
      "en": "What is the break-even tab?",
      "de": "Was macht der Break-even-Tab?",
      "tr": "Başa baş sekmesi ne yapar?",
      "ar": "ما هو تبويب التعادل؟",
      "es": "¿Qué hace la pestaña de punto de equilibrio?",
      "ru": "Что делает вкладка безубытка?",
      "pt": "O que faz a aba break-even?"
    },
    "a": {
      "en": "It shows the exit price needed to cover fees (and optional slippage/funding) so the trade is flat after costs.",
      "de": "Er zeigt den Exit-Preis, der Gebühren (und optional Slippage/Funding) deckt, damit der Trade nach Kosten ±0 ist.",
      "tr": "Maliyetler sonrası başa baş için gereken çıkış fiyatını gösterir (komisyon ve isteğe bağlı kayma/funding).",
      "ar": "يعرض سعر الخروج اللازم لتغطية الرسوم (وSlippage/Funding اختياريًا) لتصبح الصفقة محايدة بعد التكاليف.",
      "es": "Muestra el precio de salida para cubrir comisiones (y opcionalmente slippage/funding) y quedar plano tras costos.",
      "ru": "Показывает цену выхода, чтобы покрыть комиссии (и опционально проскальзывание/funding) и выйти в ноль после издержек.",
      "pt": "Mostra o preço de saída para cobrir taxas (e opcionalmente slippage/funding) e ficar no zero após custos."
    },
    "keywords": {
      "en": [
        "break even",
        "breakeven",
        "cover fees"
      ],
      "de": [
        "break-even",
        "breakeven",
        "kosten decken"
      ],
      "tr": [
        "başa baş",
        "break even",
        "komisyon"
      ],
      "ar": [
        "ما",
        "هو",
        "تبويب",
        "التعادل"
      ],
      "es": [
        "qué",
        "hace",
        "la",
        "pestaña",
        "de",
        "punto",
        "de",
        "equilibrio"
      ],
      "ru": [
        "что",
        "делает",
        "вкладка",
        "безубытка"
      ],
      "pt": [
        "que",
        "faz",
        "aba",
        "break-even"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Calculator · Break-even",
        "de": "Rechner · Break-even",
        "tr": "Hesaplayıcı · Başa baş",
        "ar": "Calculator · Break-even",
        "es": "Calculator · Break-even",
        "ru": "Calculator · Break-even",
        "pt": "Calculator · Break-even"
      }
    },
    "related": [
      "fees-eat-r",
      "pnl-tab",
      "slippage"
    ]
  },
  {
    "id": "live-only",
    "q": {
      "en": "Why are Bybit, MEXC and BingX live only?",
      "de": "Warum sind Bybit, MEXC und BingX nur Live?",
      "tr": "Bybit, MEXC ve BingX neden yalnızca Canlı?",
      "ar": "لماذا Bybit وMEXC وBingX مباشرة فقط؟",
      "es": "¿Por qué Bybit, MEXC y BingX son solo en vivo?",
      "ru": "Почему Bybit, MEXC и BingX только live?",
      "pt": "Por que Bybit, MEXC e BingX são só ao vivo?"
    },
    "a": {
      "en": "Their public REST candle APIs are blocked by browser CORS from a static site, so Replay cannot load history. Live WebSocket prices still work. Lotwise may show borrowed OKX/Binance history for the chart while you trade on the live venue.",
      "de": "Ihre öffentlichen REST-Kerzen-APIs blockiert der Browser per CORS von einer statischen Seite – Replay kann keinen Verlauf laden. Live-WebSocket-Kurse funktionieren. Der Chart kann OKX-/Binance-Verlauf zeigen, während du live an der gewählten Börse übst.",
      "tr": "Herkese açık REST mum API’leri statik siteden tarayıcı CORS ile engellenir; Replay geçmiş yükleyemez. Canlı WebSocket fiyatları çalışır. Siz canlı borsada işlem yaparken grafik OKX/Binance geçmişi gösterebilir.",
      "ar": "واجهات REST للشموع العامة محظورة من المتصفح بـ CORS من موقع ثابت، فلا يمكن لـ Replay تحميل التاريخ. أسعار WebSocket المباشرة تعمل. قد يعرض Lotwise تاريخًا مستعارًا من OKX/Binance على الرسم بينما تتدرب على المنصة المباشرة.",
      "es": "Sus APIs REST de velas públicas están bloqueadas por CORS del navegador en un sitio estático; Replay no puede cargar historial. Los precios WebSocket en vivo sí funcionan. Lotwise puede mostrar historial prestado de OKX/Binance en el gráfico mientras operas en vivo en el venue elegido.",
      "ru": "Публичные REST API свечей блокируются CORS браузера со статического сайта — Replay не загрузит историю. Live WebSocket цены работают. Lotwise может показывать заимствованную историю OKX/Binance на графике, пока вы на выбранной бирже.",
      "pt": "APIs REST públicas de candles são bloqueadas por CORS do navegador em site estático — Replay não carrega histórico. Preços WebSocket ao vivo funcionam. O Lotwise pode mostrar histórico emprestado de OKX/Binance no gráfico enquanto você pratica no venue ao vivo."
    },
    "keywords": {
      "en": [
        "live only",
        "bybit",
        "mexc",
        "bingx",
        "cors",
        "replay unavailable"
      ],
      "de": [
        "nur live",
        "live only",
        "bybit",
        "mexc",
        "bingx",
        "cors",
        "replay"
      ],
      "tr": [
        "yalnızca canlı",
        "live only",
        "bybit",
        "mexc",
        "bingx",
        "cors",
        "replay"
      ],
      "ar": [
        "لماذا",
        "bybit",
        "وmexc",
        "وbingx",
        "مباشرة",
        "فقط"
      ],
      "es": [
        "por",
        "qué",
        "bybit",
        "mexc",
        "bingx",
        "son",
        "solo",
        "en",
        "vivo"
      ],
      "ru": [
        "почему",
        "bybit",
        "mexc",
        "bingx",
        "только",
        "live"
      ],
      "pt": [
        "por",
        "que",
        "bybit",
        "mexc",
        "bingx",
        "são",
        "só",
        "ao",
        "vivo"
      ]
    },
    "link": {
      "path": "/trade/",
      "label": {
        "en": "Practice · exchanges",
        "de": "Üben · Börsen",
        "tr": "Pratik · borsalar",
        "ar": "Practice · exchanges",
        "es": "Practice · exchanges",
        "ru": "Practice · exchanges",
        "pt": "Practice · exchanges"
      }
    },
    "related": [
      "exchange-blocked",
      "replay-practice",
      "paper-vs-real"
    ]
  },
  {
    "id": "exchange-blocked",
    "q": {
      "en": "Why does an exchange show as blocked or fall back to OKX?",
      "de": "Warum gilt eine Börse als gesperrt oder wechselt zu OKX?",
      "tr": "Bir borsa neden engelli görünür veya OKX’e düşer?",
      "ar": "لماذا تظهر منصة كمحظورة أو تعود إلى OKX؟",
      "es": "¿Por qué un exchange aparece bloqueado o cae a OKX?",
      "ru": "Почему биржа помечена заблокированной или переключается на OKX?",
      "pt": "Por que uma exchange aparece bloqueada ou cai para OKX?"
    },
    "a": {
      "en": "Some regions get HTTP 451/403 from a venue, or the browser cannot reach it (network). Lotwise marks that and can fall back to OKX for market data. You can reselect the venue manually when it works again.",
      "de": "In manchen Regionen antwortet die Börse mit HTTP 451/403, oder der Browser erreicht sie nicht. Lotwise merkt das und kann für Marktdaten auf OKX ausweichen. Du kannst die Börse manuell wieder wählen, wenn sie erreichbar ist.",
      "tr": "Bazı bölgelerde borsa HTTP 451/403 döner veya tarayıcı ulaşamaz. Lotwise bunu işaretler ve piyasa verisi için OKX’e düşebilir. Yeniden erişilince borsayı elle seçebilirsiniz.",
      "ar": "في بعض المناطق المنصة ترد HTTP 451/403، أو المتصفح لا يصل إليها. يسجّل Lotwise ذلك وقد يستخدم OKX لبيانات السوق. يمكنك إعادة اختيار المنصة يدويًا عند عودة الوصول.",
      "es": "En algunas regiones el venue responde HTTP 451/403 o el navegador no lo alcanza. Lotwise lo marca y puede usar OKX para datos de mercado. Puedes volver a elegir el exchange manualmente cuando funcione.",
      "ru": "В некоторых регионах биржа отвечает HTTP 451/403 или браузер не достучится. Lotwise отмечает это и может перейти на OKX за рыночными данными. Когда снова доступна — выберите биржу вручную.",
      "pt": "Em algumas regiões o venue retorna HTTP 451/403 ou o navegador não alcança. O Lotwise marca isso e pode usar OKX para dados de mercado. Reselecione a exchange manualmente quando voltar."
    },
    "keywords": {
      "en": [
        "blocked",
        "451",
        "forbidden",
        "fallback",
        "okx",
        "unavailable",
        "geo"
      ],
      "de": [
        "gesperrt",
        "451",
        "nicht erreichbar",
        "fallback",
        "okx",
        "standort"
      ],
      "tr": [
        "engelli",
        "451",
        "erişilemiyor",
        "yedek",
        "okx",
        "konum"
      ],
      "ar": [
        "لماذا",
        "تظهر",
        "منصة",
        "كمحظورة",
        "أو",
        "تعود",
        "إلى",
        "okx"
      ],
      "es": [
        "por",
        "qué",
        "un",
        "exchange",
        "aparece",
        "bloqueado",
        "cae",
        "okx"
      ],
      "ru": [
        "почему",
        "биржа",
        "помечена",
        "заблокированной",
        "или",
        "переключается",
        "на",
        "okx"
      ],
      "pt": [
        "por",
        "que",
        "uma",
        "exchange",
        "aparece",
        "bloqueada",
        "ou",
        "cai",
        "para",
        "okx"
      ]
    },
    "link": {
      "path": "/trade/",
      "label": {
        "en": "Practice",
        "de": "Üben",
        "tr": "Pratik",
        "ar": "Practice",
        "es": "Practice",
        "ru": "Practice",
        "pt": "Practice"
      }
    },
    "related": [
      "live-only",
      "privacy-exchanges",
      "paper-vs-real"
    ]
  },
  {
    "id": "stop-before-liq",
    "q": {
      "en": "Why must the stop be before liquidation?",
      "de": "Warum muss der Stop vor der Liquidation liegen?",
      "tr": "Stop neden likidasyondan önce olmalı?",
      "ar": "لماذا يجب أن يكون الستوب قبل التصفية؟",
      "es": "¿Por qué el stop debe ir antes de la liquidación?",
      "ru": "Почему стоп должен быть до ликвидации?",
      "pt": "Por que o stop deve ficar antes da liquidação?"
    },
    "a": {
      "en": "If liquidation hits first, the exchange closes you and you can lose the whole margin – your planned stop never fills. Practice refuses stops behind estimated liquidation on isolated margin.",
      "de": "Kommt die Liquidation zuerst, schließt die Börse dich und die ganze Margin kann weg sein – dein geplanter Stop greift nicht. Üben lehnt Stops hinter der geschätzten Liquidation ab.",
      "tr": "Likidasyon önce gelirse borsa kapatır ve tüm teminat gidebilir – planlanan stop çalışmaz. Pratik, tahmini likidasyonun arkasındaki stopları reddeder.",
      "ar": "إذا سبقتك التصفية، تغلقك المنصة وقد تفقد كل الهامش — الستوب المخطط لا يُنفَّذ. التدريب يرفض ستوبات خلف التصفية المقدّرة في الهامش المعزول.",
      "es": "Si liquida antes, el exchange te cierra y puedes perder todo el margen; tu stop planeado no se ejecuta. Práctica rechaza stops detrás de la liquidación estimada en margen aislado.",
      "ru": "Если раньше ликвидация, биржа закроет вас и можно потерять всю маржу — запланированный стоп не сработает. Практика отклоняет стопы за оценочной ликвидацией на изолированной марже.",
      "pt": "Se a liquidação vier primeiro, a exchange fecha você e pode perder toda a margem — o stop planejado não executa. Prática recusa stops atrás da liquidação estimada em margem isolada."
    },
    "keywords": {
      "en": [
        "stop before",
        "liquidation first",
        "isolated"
      ],
      "de": [
        "stop vorher",
        "liquidation zuerst",
        "isolated"
      ],
      "tr": [
        "stop önce",
        "likidasyon önce",
        "izole"
      ],
      "ar": [
        "لماذا",
        "يجب",
        "أن",
        "يكون",
        "الستوب",
        "قبل",
        "التصفية"
      ],
      "es": [
        "por",
        "qué",
        "el",
        "stop",
        "debe",
        "ir",
        "antes",
        "de",
        "la",
        "liquidación"
      ],
      "ru": [
        "почему",
        "стоп",
        "должен",
        "быть",
        "до",
        "ликвидации"
      ],
      "pt": [
        "por",
        "que",
        "stop",
        "deve",
        "ficar",
        "antes",
        "da",
        "liquidação"
      ]
    },
    "link": {
      "path": "/#lesson6",
      "label": {
        "en": "Lesson 6",
        "de": "Lektion 6",
        "tr": "Ders 6",
        "ar": "Lesson 6",
        "es": "Lesson 6",
        "ru": "Lesson 6",
        "pt": "Lesson 6"
      }
    },
    "related": [
      "liquidation",
      "leverage-vs-risk",
      "isolated-margin"
    ]
  },
  {
    "id": "isolated-margin",
    "q": {
      "en": "What margin mode does Practice assume?",
      "de": "Welchen Margin-Modus nimmt Üben an?",
      "tr": "Pratik hangi teminat modunu varsayar?",
      "ar": "أي وضع هامش يفترضه التدريب؟",
      "es": "¿Qué modo de margen asume Práctica?",
      "ru": "Какой режим маржи в Практике?",
      "pt": "Qual modo de margem a Prática assume?"
    },
    "a": {
      "en": "Isolated margin. Liquidation is estimated; at liquidation the whole margin for that position can be lost.",
      "de": "Isolated Margin. Liquidation ist geschätzt; bei Liquidation kann die gesamte Margin dieser Position verloren gehen.",
      "tr": "İzole teminat. Likidasyon tahmindir; likidasyonda o pozisyonun tüm teminatı gidebilir.",
      "ar": "الهامش المعزول. التصفية تقديرية؛ عند التصفية قد يُفقد كل هامش ذلك المركز.",
      "es": "Margen aislado. La liquidación es estimada; al liquidar puede perderse todo el margen de esa posición.",
      "ru": "Изолированная маржа. Ликвидация оценочная; при ней можно потерять всю маржу этой позиции.",
      "pt": "Margem isolada. Liquidação é estimada; na liquidação pode perder-se toda a margem da posição."
    },
    "keywords": {
      "en": [
        "isolated",
        "cross",
        "margin mode"
      ],
      "de": [
        "isolated",
        "cross",
        "margin modus"
      ],
      "tr": [
        "izole",
        "cross",
        "teminat modu"
      ],
      "ar": [
        "أي",
        "وضع",
        "هامش",
        "يفترضه",
        "التدريب"
      ],
      "es": [
        "qué",
        "modo",
        "de",
        "margen",
        "asume",
        "práctica"
      ],
      "ru": [
        "какой",
        "режим",
        "маржи",
        "практике"
      ],
      "pt": [
        "qual",
        "modo",
        "de",
        "margem",
        "prática",
        "assume"
      ]
    },
    "link": {
      "path": "/trade/",
      "label": {
        "en": "Practice",
        "de": "Üben",
        "tr": "Pratik",
        "ar": "Practice",
        "es": "Practice",
        "ru": "Practice",
        "pt": "Practice"
      }
    },
    "related": [
      "liquidation",
      "paper-vs-real"
    ]
  },
  {
    "id": "privacy-local",
    "q": {
      "en": "Does Lotwise send or store my data on a server?",
      "de": "Sendet oder speichert Lotwise meine Daten auf einem Server?",
      "tr": "Lotwise verilerimi sunucuya gönderir veya saklar mı?",
      "ar": "هل يرسل Lotwise بياناتي لخادم؟",
      "es": "¿Lotwise envía o guarda mis datos en un servidor?",
      "ru": "Отправляет ли Lotwise данные на сервер?",
      "pt": "O Lotwise envia ou guarda meus dados no servidor?"
    },
    "a": {
      "en": "No server-side account. Calculator and journal data stay in your browser (e.g. localStorage). Market prices are fetched from public exchange APIs in your browser. The help assistant keeps chat only until you close it – nothing is uploaded.",
      "de": "Kein Server-Konto. Rechner- und Journaldaten bleiben im Browser (z. B. localStorage). Kurse holt dein Browser von öffentlichen Börsen-APIs. Der Hilfe-Assistent behält den Chat nur bis zum Schließen – nichts wird hochgeladen.",
      "tr": "Sunucu hesabı yok. Hesaplayıcı ve günlük verileri tarayıcıda kalır (örn. localStorage). Fiyatları tarayıcınız herkese açık borsa API’lerinden alır. Yardım asistanı sohbeti yalnızca kapatana kadar tutar – hiçbir şey yüklenmez.",
      "ar": "لا حساب على خادم. بيانات الحاسبة واليومية تبقى في متصفحك (مثل localStorage). الأسعار تُجلب من APIs عامة في متصفحك. مساعد المساعدة يحتفظ بالدردشة حتى الإغلاق — لا رفع.",
      "es": "Sin cuenta en servidor. Calculadora y diario quedan en tu navegador (p. ej. localStorage). Precios desde APIs públicas en tu navegador. La ayuda guarda el chat solo hasta cerrar — nada se sube.",
      "ru": "Нет серверного аккаунта. Калькулятор и журнал остаются в браузере (напр. localStorage). Цены — из публичных API в браузере. Помощник хранит чат до закрытия — ничего не загружается.",
      "pt": "Sem conta no servidor. Calculadora e diário ficam no navegador (ex.: localStorage). Preços vêm de APIs públicas no navegador. A ajuda guarda o chat só até fechar — nada é enviado."
    },
    "keywords": {
      "en": [
        "privacy",
        "localStorage",
        "server",
        "tracking",
        "cookies",
        "gdpr",
        "send data",
        "upload",
        "no server"
      ],
      "de": [
        "datenschutz",
        "localStorage",
        "server",
        "tracking",
        "cookies",
        "dsgvo",
        "daten senden",
        "hochladen"
      ],
      "tr": [
        "gizlilik",
        "localStorage",
        "sunucu",
        "çerez",
        "takip",
        "veri gönderme",
        "yükleme"
      ],
      "ar": [
        "هل",
        "يرسل",
        "lotwise",
        "بياناتي",
        "لخادم"
      ],
      "es": [
        "lotwise",
        "envía",
        "guarda",
        "mis",
        "datos",
        "en",
        "un",
        "servidor"
      ],
      "ru": [
        "отправляет",
        "ли",
        "lotwise",
        "данные",
        "на",
        "сервер"
      ],
      "pt": [
        "lotwise",
        "envia",
        "ou",
        "guarda",
        "meus",
        "dados",
        "no",
        "servidor"
      ]
    },
    "link": {
      "path": "/datenschutz/",
      "label": {
        "en": "Privacy policy",
        "de": "Datenschutz",
        "tr": "Gizlilik",
        "ar": "Privacy policy",
        "es": "Privacy policy",
        "ru": "Privacy policy",
        "pt": "Privacy policy"
      }
    },
    "related": [
      "paper-vs-real",
      "privacy-exchanges",
      "what-is-lotwise"
    ]
  },
  {
    "id": "privacy-exchanges",
    "q": {
      "en": "Which exchange data does the site load?",
      "de": "Welche Börsendaten lädt die Seite?",
      "tr": "Site hangi borsa verilerini yükler?",
      "ar": "أي بيانات منصات يحمّل الموقع؟",
      "es": "¿Qué datos de exchanges carga el sitio?",
      "ru": "Какие данные бирж загружает сайт?",
      "pt": "Quais dados de exchanges o site carrega?"
    },
    "a": {
      "en": "Public market data from venues such as Binance, OKX, Bybit and others – for charts and examples only. That is not order placement.",
      "de": "Öffentliche Marktdaten von Börsen wie Binance, OKX, Bybit u. a. – nur für Charts und Beispiele. Das ist keine Orderausführung.",
      "tr": "Binance, OKX, Bybit ve diğerlerinden herkese açık piyasa verisi – yalnızca grafik ve örnekler için. Emir gönderimi değildir.",
      "ar": "بيانات سوق عامة من منصات مثل Binance وOKX وBybit وغيرها — للرسوم البيانية والأمثلة فقط. ليس تنفيذ أوامر.",
      "es": "Datos de mercado públicos de Binance, OKX, Bybit y otros — solo para gráficos y ejemplos. No es colocación de órdenes.",
      "ru": "Публичные рыночные данные Binance, OKX, Bybit и др. — только для графиков и примеров. Это не выставление ордеров.",
      "pt": "Dados de mercado públicos de Binance, OKX, Bybit e outros — só para gráficos e exemplos. Não é envio de ordens."
    },
    "keywords": {
      "en": [
        "exchange api",
        "binance",
        "okx",
        "market data"
      ],
      "de": [
        "börsen api",
        "binance",
        "okx",
        "marktdaten"
      ],
      "tr": [
        "borsa api",
        "binance",
        "okx",
        "piyasa verisi"
      ],
      "ar": [
        "أي",
        "بيانات",
        "منصات",
        "يحم",
        "الموقع"
      ],
      "es": [
        "qué",
        "datos",
        "de",
        "exchanges",
        "carga",
        "el",
        "sitio"
      ],
      "ru": [
        "какие",
        "данные",
        "бирж",
        "загружает",
        "сайт"
      ],
      "pt": [
        "quais",
        "dados",
        "de",
        "exchanges",
        "site",
        "carrega"
      ]
    },
    "link": {
      "path": "/datenschutz/",
      "label": {
        "en": "Privacy",
        "de": "Datenschutz",
        "tr": "Gizlilik",
        "ar": "Privacy",
        "es": "Privacy",
        "ru": "Privacy",
        "pt": "Privacy"
      }
    },
    "related": [
      "live-only",
      "exchange-blocked",
      "paper-vs-real"
    ]
  },
  {
    "id": "what-is-lotwise",
    "q": {
      "en": "What is Lotwise?",
      "de": "Was ist Lotwise?",
      "tr": "Lotwise nedir?",
      "ar": "ما هو Lotwise؟",
      "es": "¿Qué es Lotwise?",
      "ru": "Что такое Lotwise?",
      "pt": "O que é o Lotwise?"
    },
    "a": {
      "en": "A free, open-source learning tool: position-size calculator, paper trading with charts, and a journal. No signals, no auto-trading, no investment advice.",
      "de": "Ein kostenloses Open-Source-Lernwerkzeug: Positionsgrößen-Rechner, Paper-Trading mit Charts und Journal. Keine Signale, kein Auto-Trading, keine Anlageberatung.",
      "tr": "Ücretsiz, açık kaynak öğrenme aracı: pozisyon boyutu hesaplayıcı, grafiklerle paper trading ve günlük. Sinyal, otomatik işlem veya yatırım tavsiyesi yok.",
      "ar": "أداة تعلّم مجانية مفتوحة المصدر: حاسبة حجم مركز، Paper trading برسوم بيانية، ويومية. لا إشارات ولا تداول آلي ولا نصائح استثمارية.",
      "es": "Herramienta de aprendizaje gratuita y open source: calculadora de tamaño, Paper trading con gráficos y diario. Sin señales, auto-trading ni asesoramiento de inversión.",
      "ru": "Бесплатный инструмент с открытым кодом: калькулятор размера позиции, бумажная торговля с графиками и журнал. Без сигналов, авто-торговли и инвестиционных советов.",
      "pt": "Ferramenta de aprendizado grátis e open source: calculadora de tamanho, Paper trading com gráficos e diário. Sem sinais, auto-trading nem recomendação de investimento."
    },
    "keywords": {
      "en": [
        "what is",
        "about",
        "lotwise",
        "tool"
      ],
      "de": [
        "was ist",
        "über",
        "lotwise",
        "werkzeug"
      ],
      "tr": [
        "nedir",
        "hakkında",
        "lotwise",
        "araç"
      ],
      "ar": [
        "ما",
        "هو",
        "lotwise"
      ],
      "es": [
        "qué",
        "es",
        "lotwise"
      ],
      "ru": [
        "что",
        "такое",
        "lotwise"
      ],
      "pt": [
        "que",
        "lotwise"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Home / calculator",
        "de": "Start / Rechner",
        "tr": "Ana sayfa / hesaplayıcı",
        "ar": "Home / calculator",
        "es": "Home / calculator",
        "ru": "Home / calculator",
        "pt": "Home / calculator"
      }
    },
    "related": [
      "paper-vs-real",
      "no-signals",
      "privacy-local"
    ]
  },
  {
    "id": "no-signals",
    "q": {
      "en": "Does Lotwise give trading signals?",
      "de": "Gibt Lotwise Trading-Signale?",
      "tr": "Lotwise alım-satım sinyali verir mi?",
      "ar": "هل يعطي Lotwise إشارات تداول؟",
      "es": "¿Lotwise da señales de trading?",
      "ru": "Даёт ли Lotwise торговые сигналы?",
      "pt": "O Lotwise dá sinais de trading?"
    },
    "a": {
      "en": "No. Lotwise never recommends what to buy or sell. It only helps you size risk and practice process. For risk math, use the calculator.",
      "de": "Nein. Lotwise empfiehlt nie, was du kaufen oder verkaufen sollst. Es hilft nur bei Risiko und Übung. Für die Rechnung: Rechner nutzen.",
      "tr": "Hayır. Lotwise ne alıp satacağınızı önermez. Yalnızca risk boyutlandırma ve süreç pratiği içindir. Hesap için hesaplayıcıyı kullanın.",
      "ar": "لا. لا يوصي بما تشتري أو تبيع أبدًا. يساعدك فقط على قياس المخاطرة وممارسة العملية. للحساب استخدم الحاسبة.",
      "es": "No. Nunca recomienda qué comprar o vender. Solo ayuda a dimensionar riesgo y practicar el proceso. Para los números, usa la calculadora.",
      "ru": "Нет. Никогда не советует, что покупать или продавать. Только размер риска и практика процесса. Для расчётов — калькулятор.",
      "pt": "Não. Nunca recomenda o que comprar ou vender. Só ajuda a dimensionar risco e praticar o processo. Para os números, use a calculadora."
    },
    "keywords": {
      "en": [
        "signals",
        "advice",
        "recommendation",
        "alert"
      ],
      "de": [
        "signale",
        "empfehlung",
        "anlageberatung",
        "tipp"
      ],
      "tr": [
        "sinyal",
        "tavsiye",
        "öneri",
        "alert"
      ],
      "ar": [
        "هل",
        "يعطي",
        "lotwise",
        "إشارات",
        "تداول"
      ],
      "es": [
        "lotwise",
        "da",
        "señales",
        "de",
        "trading"
      ],
      "ru": [
        "даёт",
        "ли",
        "lotwise",
        "торговые",
        "сигналы"
      ],
      "pt": [
        "lotwise",
        "dá",
        "sinais",
        "de",
        "trading"
      ]
    },
    "link": {
      "path": "/#",
      "label": {
        "en": "Calculator",
        "de": "Rechner",
        "tr": "Hesaplayıcı",
        "ar": "Calculator",
        "es": "Calculator",
        "ru": "Calculator",
        "pt": "Calculator"
      }
    },
    "related": [
      "paper-vs-real",
      "what-is-lotwise",
      "position-size"
    ]
  },
  {
    "id": "contact-help",
    "q": {
      "en": "How can I contact you?",
      "de": "Wie kann ich euch kontaktieren?",
      "tr": "Size nasıl ulaşabilirim?",
      "ar": "كيف أتواصل معكم؟",
      "es": "¿Cómo puedo contactarlos?",
      "ru": "Как с вами связаться?",
      "pt": "Como posso entrar em contato?"
    },
    "a": {
      "en": "Use the Contact page (GitHub issues / Fiverr). This help box only answers from the built-in FAQ – it does not send messages.",
      "de": "Über die Kontaktseite (GitHub Issues / Fiverr). Dieses Hilfefenster beantwortet nur die eingebaute FAQ – es sendet keine Nachrichten.",
      "tr": "İletişim sayfasından (GitHub issues / Fiverr). Bu yardım kutusu yalnızca yerleşik SSS’den yanıtlar – mesaj göndermez.",
      "ar": "استخدم صفحة اتصل بنا (GitHub issues / Fiverr). صندوق المساعدة يجيب من الأسئلة الشائعة المدمجة فقط — لا يرسل رسائل.",
      "es": "Usa la página Contacto (GitHub issues / Fiverr). Esta ayuda solo responde desde la FAQ integrada; no envía mensajes.",
      "ru": "Страница «Контакты» (GitHub issues / Fiverr). Это окно отвечает только из встроенного FAQ — сообщения не отправляет.",
      "pt": "Use a página Contato (GitHub issues / Fiverr). Esta ajuda só responde da FAQ embutida — não envia mensagens."
    },
    "keywords": {
      "en": [
        "contact",
        "email",
        "support",
        "write"
      ],
      "de": [
        "kontakt",
        "email",
        "support",
        "schreiben"
      ],
      "tr": [
        "iletişim",
        "e-posta",
        "destek",
        "yaz"
      ],
      "ar": [
        "كيف",
        "أتواصل",
        "معكم"
      ],
      "es": [
        "cómo",
        "puedo",
        "contactarlos"
      ],
      "ru": [
        "как",
        "вами",
        "связаться"
      ],
      "pt": [
        "como",
        "posso",
        "entrar",
        "em",
        "contato"
      ]
    },
    "link": {
      "path": "/kontakt/",
      "label": {
        "en": "Contact",
        "de": "Kontakt",
        "tr": "İletişim",
        "ar": "Contact",
        "es": "Contact",
        "ru": "Contact",
        "pt": "Contact"
      }
    },
    "related": [
      "privacy-local",
      "what-is-lotwise"
    ]
  },
  {
    "id": "paper-orders",
    "q": {
      "en": "How does paper trading work?",
      "de": "Wie funktioniert Paper-Trading?",
      "tr": "Paper trading nasıl çalışır?",
      "ar": "كيف يعمل Paper trading؟",
      "es": "¿Cómo funciona el Paper trading?",
      "ru": "Как работает бумажная торговля?",
      "pt": "Como funciona o Paper trading?"
    },
    "a": {
      "en": "On Practice (Live), you open simulated longs/shorts with virtual equity against public prices. Nothing is sent to an exchange as a real order. Journal entries can be saved locally.",
      "de": "Unter Üben (Live) eröffnest du simulierte Longs/Shorts mit virtuellem Equity gegen öffentliche Kurse. Es geht keine echte Order an eine Börse. Journal-Einträge können lokal gespeichert werden.",
      "tr": "Pratik (Canlı) altında sanal equity ile herkese açık fiyatlara karşı simüle long/short açarsınız. Borsaya gerçek emir gitmez. Günlük kayıtları yerelde saklanabilir.",
      "ar": "في التدريب (مباشر) تفتح Long/Short محاكاة بـ equity افتراضي على أسعار عامة. لا يُرسل شيء للمنصة كأمر حقيقي. يمكن حفظ اليومية محليًا.",
      "es": "En Práctica (en vivo) abres longs/shorts simulados con equity virtual contra precios públicos. Nada se envía al exchange como orden real. El diario puede guardarse localmente.",
      "ru": "В Практике (live) открываете симулированные long/short с виртуальным equity по публичным ценам. На биржу реальные ордера не уходят. Записи журнала можно хранить локально.",
      "pt": "Em Prática (ao vivo) você abre longs/shorts simulados com equity virtual em preços públicos. Nada vai à exchange como ordem real. Entradas do diário podem ficar locais."
    },
    "keywords": {
      "en": [
        "paper trading",
        "practice",
        "virtual",
        "simulate"
      ],
      "de": [
        "paper trading",
        "üben",
        "virtuell",
        "simul"
      ],
      "tr": [
        "paper trading",
        "pratik",
        "sanal",
        "simüle"
      ],
      "ar": [
        "كيف",
        "يعمل",
        "paper",
        "trading"
      ],
      "es": [
        "cómo",
        "funciona",
        "el",
        "paper",
        "trading"
      ],
      "ru": [
        "как",
        "работает",
        "бумажная",
        "торговля"
      ],
      "pt": [
        "como",
        "funciona",
        "paper",
        "trading"
      ]
    },
    "link": {
      "path": "/trade/",
      "label": {
        "en": "Practice",
        "de": "Üben",
        "tr": "Pratik",
        "ar": "Practice",
        "es": "Practice",
        "ru": "Practice",
        "pt": "Practice"
      }
    },
    "related": [
      "paper-vs-real",
      "replay-practice",
      "journal-why"
    ]
  },
  {
    "id": "what-is-cpi",
    "q": {
      "en": "What is CPI?",
      "de": "Was ist CPI?",
      "tr": "CPI nedir?",
      "ar": "ما هو مؤشر CPI؟",
      "es": "¿Qué es el CPI?",
      "ru": "Что такое CPI?",
      "pt": "O que é CPI?"
    },
    "a": {
      "en": "CPI (Consumer Price Index) measures US consumer inflation. Lotwise lists official BLS release times on Markets today. Large moves in gold and crypto are possible on the release – that is information, not a signal.",
      "de": "CPI (Consumer Price Index) misst die Inflation in den USA. Lotwise listet die offiziellen BLS-Termine unter Markt heute. Am Termin sind große Kursbewegungen bei Gold und Krypto möglich – das ist Information, kein Signal.",
      "tr": "CPI (Consumer Price Index) ABD tüketici enflasyonunu ölçer. Lotwise resmi BLS saatlerini Piyasa bugün’de listeler. Açıklamada altın ve kripto’da büyük hareketler olabilir – bu bilgi, sinyal değildir.",
      "ar": "CPI (مؤشر أسعار المستهلك) يقيس تضخم المستهلك في أمريكا. يعرض Lotwise مواعيد BLS الرسمية في الأسواق اليوم. قد تحدث تحركات كبيرة في الذهب والعملات الرقمية عند الإصدار — معلومات وليس إشارة.",
      "es": "El CPI (Consumer Price Index) mide la inflación del consumidor en EE. UU. Lotwise lista las fechas oficiales del BLS en Mercados hoy. Puede haber movimientos fuertes en oro y cripto al publicarse — es información, no una señal.",
      "ru": "CPI (Consumer Price Index) измеряет потребительскую инфляцию в США. Lotwise показывает официальные даты BLS в «Рынки сегодня». В день релиза возможны сильные движения золота и крипто — это информация, не сигнал.",
      "pt": "CPI (Consumer Price Index) mede a inflação do consumidor nos EUA. O Lotwise lista horários oficiais do BLS em Mercados hoje. No release pode haver movimentos fortes em ouro e cripto — é informação, não sinal."
    },
    "keywords": {
      "en": [
        "cpi",
        "inflation",
        "consumer price",
        "bls"
      ],
      "de": [
        "cpi",
        "inflation",
        "verbraucherpreise"
      ],
      "tr": [
        "cpi",
        "enflasyon",
        "tüketici"
      ],
      "ar": [
        "ما",
        "هو",
        "مؤشر",
        "cpi"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "cpi"
      ],
      "ru": [
        "что",
        "такое",
        "cpi"
      ],
      "pt": [
        "que",
        "cpi"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "what-is-nfp",
      "what-is-fomc",
      "markets-today"
    ]
  },
  {
    "id": "what-is-nfp",
    "q": {
      "en": "What is NFP?",
      "de": "Was ist NFP?",
      "tr": "NFP nedir?",
      "ar": "ما هو NFP؟",
      "es": "¿Qué es el NFP?",
      "ru": "Что такое NFP?",
      "pt": "O que é NFP?"
    },
    "a": {
      "en": "NFP usually means the US Employment Situation report (nonfarm payrolls) from BLS. Official dates are on Markets today. It often moves the US dollar, gold and crypto – still not a trade signal.",
      "de": "NFP meint meist den US-Arbeitsmarktbericht (Employment Situation) von BLS. Offizielle Termine stehen unter Markt heute. Er bewegt oft US-Dollar, Gold und Krypto – trotzdem kein Handelssignal.",
      "tr": "NFP genellikle BLS’nin ABD istihdam raporunu (Employment Situation) kasteder. Resmi tarihler Piyasa bugün’de. Dolar, altın ve kriptoyu sık hareket ettirir – yine de işlem sinyali değildir.",
      "ar": "NFP يعني عادة تقرير الوظائف الأمريكي (Employment Situation) من BLS. التواريخ الرسمية في الأسواق اليوم. يحرك غالبًا الدولار والذهب والعملات الرقمية — وليس إشارة تداول.",
      "es": "NFP suele ser el informe de empleo de EE. UU. (Employment Situation) del BLS. Las fechas oficiales están en Mercados hoy. A menudo mueve el dólar, oro y cripto — aun así no es señal de trading.",
      "ru": "NFP обычно — отчёт о занятости США (Employment Situation) от BLS. Официальные даты в «Рынки сегодня». Часто двигает доллар, золото и крипто — но это не торговый сигнал.",
      "pt": "NFP costuma ser o relatório de emprego dos EUA (Employment Situation) do BLS. Datas oficiais em Mercados hoje. Muitas vezes move dólar, ouro e cripto — ainda assim não é sinal de trade."
    },
    "keywords": {
      "en": [
        "nfp",
        "payrolls",
        "employment",
        "jobs"
      ],
      "de": [
        "nfp",
        "arbeitsmarkt",
        "beschäftigung",
        "payroll"
      ],
      "tr": [
        "nfp",
        "istihdam",
        "istihdam raporu",
        "işsizlik"
      ],
      "ar": [
        "ما",
        "هو",
        "nfp"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "nfp"
      ],
      "ru": [
        "что",
        "такое",
        "nfp"
      ],
      "pt": [
        "que",
        "nfp"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "what-is-cpi",
      "what-is-fomc"
    ]
  },
  {
    "id": "what-is-fomc",
    "q": {
      "en": "What is FOMC?",
      "de": "Was ist FOMC?",
      "tr": "FOMC nedir?",
      "ar": "ما هو FOMC؟",
      "es": "¿Qué es el FOMC?",
      "ru": "Что такое FOMC?",
      "pt": "O que é FOMC?"
    },
    "a": {
      "en": "The FOMC is the Federal Reserve committee that sets US interest rates. Lotwise shows official meeting/decision times from federalreserve.gov on Markets today. Moves can be large; Lotwise never recommends a direction.",
      "de": "Das FOMC ist der Zinssausschuss der US-Notenbank. Lotwise zeigt offizielle Termine von federalreserve.gov unter Markt heute. Bewegungen können groß sein; Lotwise empfiehlt keine Richtung.",
      "tr": "FOMC, ABD Merkez Bankası’nın faiz kararını alan komitedir. Lotwise federalreserve.gov’daki resmi saatleri Piyasa bugün’de gösterir. Hareketler büyük olabilir; Lotwise yön önermez.",
      "ar": "FOMC لجنة الفيدرالي التي تحدد أسعار الفائدة الأمريكية. يعرض Lotwise مواعيد الاجتماعات الرسمية من federalreserve.gov في الأسواق اليوم. قد تكون التحركات كبيرة؛ Lotwise لا يوصي باتجاه.",
      "es": "El FOMC es el comité de la Reserva Federal que fija las tasas de EE. UU. Lotwise muestra horarios oficiales de federalreserve.gov en Mercados hoy. Los movimientos pueden ser grandes; Lotwise no recomienda dirección.",
      "ru": "FOMC — комитет ФРС, устанавливающий ставки США. Lotwise показывает официальные сроки с federalreserve.gov в «Рынки сегодня». Движения могут быть сильными; Lotwise не советует направление.",
      "pt": "O FOMC é o comitê do Fed que define juros nos EUA. O Lotwise mostra horários oficiais de federalreserve.gov em Mercados hoje. Movimentos podem ser fortes; o Lotwise não recomenda direção."
    },
    "keywords": {
      "en": [
        "fomc",
        "fed",
        "rate decision",
        "interest rate"
      ],
      "de": [
        "fomc",
        "fed",
        "zinsentscheid",
        "notenbank"
      ],
      "tr": [
        "fomc",
        "fed",
        "faiz",
        "merkez bankası"
      ],
      "ar": [
        "ما",
        "هو",
        "fomc"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "fomc"
      ],
      "ru": [
        "что",
        "такое",
        "fomc"
      ],
      "pt": [
        "que",
        "fomc"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "what-is-cpi",
      "what-is-nfp"
    ]
  },
  {
    "id": "prior-day-high",
    "q": {
      "en": "What does prior-day high mean?",
      "de": "Was bedeutet Vortag-Hoch?",
      "tr": "Önceki gün yüksek ne demek?",
      "ar": "ماذا يعني أعلى سعر لليوم السابق؟",
      "es": "¿Qué significa el máximo del día anterior?",
      "ru": "Что означает максимум предыдущего дня?",
      "pt": "O que significa máxima do dia anterior?"
    },
    "a": {
      "en": "Prior-day high/low are the highest and lowest traded prices of the previous UTC day (00:00–24:00 UTC). They are past facts on Markets today, not a forecast or signal.",
      "de": "Vortag-Hoch/-Tief sind der höchste und tiefste gehandelte Preis des vorherigen UTC-Tages (00:00–24:00 UTC). Auf Markt heute sind das vergangene Fakten, keine Vorhersage und kein Signal.",
      "tr": "Önceki gün yüksek/düşük, bir önceki UTC gününün (00:00–24:00 UTC) en yüksek ve en düşük işlem fiyatıdır. Piyasa bugün’de geçmiş bilgidir; tahmin veya sinyal değildir.",
      "ar": "أعلى/أدنى اليوم السابق هما أعلى وأدنى سعر تداول ليوم UTC السابق (00:00–24:00 UTC). في الأسواق اليوم حقائق ماضية، لا توقعًا ولا إشارة.",
      "es": "Máximo/mínimo del día anterior son el precio más alto y bajo negociado del día UTC anterior (00:00–24:00 UTC). En Mercados hoy son hechos pasados, no pronóstico ni señal.",
      "ru": "Макс./мин. предыдущего дня — самые высокие и низкие цены предыдущего UTC-дня (00:00–24:00 UTC). В «Рынки сегодня» это прошлые факты, не прогноз и не сигнал.",
      "pt": "Máxima/mínima do dia anterior são o maior e menor preço negociado do dia UTC anterior (00:00–24:00 UTC). Em Mercados hoje são fatos passados, não previsão nem sinal."
    },
    "keywords": {
      "en": [
        "prior day",
        "yesterday high",
        "previous day",
        "high low"
      ],
      "de": [
        "vortag",
        "vortag-hoch",
        "gestern",
        "hoch tief"
      ],
      "tr": [
        "önceki gün",
        "dün",
        "yüksek",
        "düşük"
      ],
      "ar": [
        "ماذا",
        "يعني",
        "أعلى",
        "سعر",
        "لليوم",
        "السابق"
      ],
      "es": [
        "qué",
        "significa",
        "el",
        "máximo",
        "del",
        "día",
        "anterior"
      ],
      "ru": [
        "что",
        "означает",
        "максимум",
        "предыдущего",
        "дня"
      ],
      "pt": [
        "que",
        "significa",
        "máxima",
        "do",
        "dia",
        "anterior"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "which-session",
      "markets-today"
    ]
  },
  {
    "id": "which-session",
    "q": {
      "en": "Which session is active now?",
      "de": "Welche Session ist gerade?",
      "tr": "Şu an hangi seans?",
      "ar": "أي جلسة نشطة الآن؟",
      "es": "¿Qué sesión está activa ahora?",
      "ru": "Какая сессия сейчас активна?",
      "pt": "Qual sessão está ativa agora?"
    },
    "a": {
      "en": "On Markets today, sessions are in UTC: Asia 00–08, London 07–16, New York 13–22. Overlaps are possible (e.g. London and New York). The live session(s) are marked on each market card.",
      "de": "Unter Markt heute gelten Sessions in UTC: Asien 00–08, London 07–16, New York 13–22. Überlappungen sind möglich. Die laufende(n) Session(s) sind auf jeder Marktkarte markiert.",
      "tr": "Piyasa bugün’de seanslar UTC’dir: Asya 00–08, Londra 07–16, New York 13–22. Çakışmalar olabilir. Canlı seans(lar) her piyasa kartında işaretlenir.",
      "ar": "في الأسواق اليوم الجلسات بالتوقيت UTC: آسيا 00–08، لندن 07–16، نيويورك 13–22. قد تتداخل (مثل لندن ونيويورك). الجلسة/الجلسات المباشرة مميزة على كل بطاقة سوق.",
      "es": "En Mercados hoy las sesiones son UTC: Asia 00–08, Londres 07–16, Nueva York 13–22. Puede haber solapamiento. La(s) sesión(es) en vivo se marcan en cada tarjeta.",
      "ru": "В «Рынки сегодня» сессии в UTC: Азия 00–08, Лондон 07–16, Нью-Йорк 13–22. Возможны пересечения. Текущая(ие) сессия(и) отмечены на каждой карточке.",
      "pt": "Em Mercados hoje as sessões são UTC: Ásia 00–08, Londres 07–16, Nova York 13–22. Pode haver sobreposição. A(s) sessão(ões) ao vivo aparecem em cada card."
    },
    "keywords": {
      "en": [
        "session",
        "asia",
        "london",
        "new york",
        "utc",
        "which session"
      ],
      "de": [
        "session",
        "asien",
        "london",
        "new york",
        "sitzung"
      ],
      "tr": [
        "seans",
        "asya",
        "londra",
        "new york",
        "oturum"
      ],
      "ar": [
        "أي",
        "جلسة",
        "نشطة",
        "الآن"
      ],
      "es": [
        "qué",
        "sesión",
        "está",
        "activa",
        "ahora"
      ],
      "ru": [
        "какая",
        "сессия",
        "сейчас",
        "активна"
      ],
      "pt": [
        "qual",
        "sessão",
        "está",
        "ativa",
        "agora"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "prior-day-high",
      "markets-today"
    ]
  },
  {
    "id": "markets-today",
    "q": {
      "en": "What is Markets today?",
      "de": "Was ist Markt heute?",
      "tr": "Piyasa bugün nedir?",
      "ar": "ما هي الأسواق اليوم؟",
      "es": "¿Qué es Mercados hoy?",
      "ru": "Что такое «Рынки сегодня»?",
      "pt": "O que é Mercados hoje?"
    },
    "a": {
      "en": "Markets today shows factual highs/lows, session ranges and a static US calendar for BTC, ETH, gold and silver. No signals and no recommendations. Prices need a network; the calendar works offline.",
      "de": "Markt heute zeigt Fakten zu Hoch/Tief, Sessions und einen statischen US-Kalender für BTC, ETH, Gold und Silber. Keine Signale und keine Empfehlungen. Preise brauchen Netz; der Kalender funktioniert offline.",
      "tr": "Piyasa bugün; BTC, ETH, altın ve gümüş için yüksek/düşük, seans aralıkları ve sabit ABD takvimini gösterir. Sinyal ve öneri yoktur. Fiyatlar ağ ister; takvim çevrimdışı çalışır.",
      "ar": "تعرض حقائق عن أعلى/أدنى وجلسات وتقويمًا أمريكيًا ثابتًا لـ BTC وETH والذهب والفضة. لا إشارات ولا توصيات. الأسعار تحتاج شبكة؛ التقويم يعمل دون اتصال.",
      "es": "Muestra hechos de máx./mín., rangos de sesión y un calendario fijo de EE. UU. para BTC, ETH, oro y plata. Sin señales ni recomendaciones. Precios requieren red; el calendario funciona sin conexión.",
      "ru": "Показывает факты макс./мин., диапазоны сессий и статический календарь США для BTC, ETH, золота и серебра. Без сигналов и рекомендаций. Цены нужна сеть; календарь работает офлайн.",
      "pt": "Mostra fatos de máx./mín., faixas de sessão e calendário fixo dos EUA para BTC, ETH, ouro e prata. Sem sinais nem recomendações. Preços precisam de rede; o calendário funciona offline."
    },
    "keywords": {
      "en": [
        "markets today",
        "gold",
        "silver",
        "calendar",
        "session"
      ],
      "de": [
        "markt heute",
        "gold",
        "silber",
        "kalender",
        "session"
      ],
      "tr": [
        "piyasa bugün",
        "altın",
        "gümüş",
        "takvim",
        "seans"
      ],
      "ar": [
        "ما",
        "هي",
        "الأسواق",
        "اليوم"
      ],
      "es": [
        "qué",
        "es",
        "mercados",
        "hoy"
      ],
      "ru": [
        "что",
        "такое",
        "рынки",
        "сегодня"
      ],
      "pt": [
        "que",
        "mercados",
        "hoje"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "what-is-cpi",
      "prior-day-high",
      "which-session"
    ]
  },
  {
    "id": "what-is-correlation",
    "q": {
      "en": "What is correlation?",
      "de": "Was ist Korrelation?",
      "tr": "Korelasyon nedir?",
      "ar": "ما هو الارتباط؟",
      "es": "¿Qué es la correlación?",
      "ru": "Что такое корреляция?",
      "pt": "O que é correlação?"
    },
    "a": {
      "en": "Correlation (about −1 to +1) describes how similarly two series move together historically. Near +1: they often rose and fell on the same days. Near 0: little shared pattern. Near −1: they often moved opposite. It is a past relationship, not a forecast, and it can change. Lotwise shows no buy/sell advice.",
      "de": "Korrelation (etwa −1 bis +1) beschreibt, wie ähnlich sich zwei Reihen historisch gemeinsam bewegt haben. Nahe +1: oft an denselben Tagen rauf/runter. Nahe 0: wenig gemeinsames Muster. Nahe −1: oft gegenläufig. Das ist eine vergangene Beziehung, keine Vorhersage, und sie kann sich ändern. Lotwise gibt keine Kauf-/Verkaufstipps.",
      "tr": "Korelasyon (yaklaşık −1 ile +1) iki serinin geçmişte ne kadar benzer hareket ettiğini anlatır. +1’e yakın: çoğu aynı gün yükselip düşmüş. 0’a yakın: ortak desen zayıf. −1’e yakın: sıkça ters. Bu geçmiş bir ilişki, tahmin değil; değişebilir. Lotwise alım-satım önerisi vermez.",
      "ar": "الارتباط (حوالي −1 إلى +1) يصف مدى تشابه حركتين تاريخيًا. قرب +1: غالبًا صعدتا وهبطتا في نفس الأيام. قرب 0: نمط مشترك ضعيف. قرب −1: غالبًا متعاكستان. علاقة سابقة وليست تنبؤًا وقد تتغيّر. Lotwise لا يعطي توصيات شراء/بيع.",
      "es": "La correlación (aprox. −1 a +1) describe cuán parecido se movieron dos series en el pasado. Cerca de +1: suelen subir/bajar los mismos días. Cerca de 0: poco patrón común. Cerca de −1: a menudo opuestas. Es una relación pasada, no un pronóstico, y puede cambiar. Lotwise no da consejos de compra/venta.",
      "ru": "Корреляция (примерно −1…+1) описывает, насколько похоже две серии двигались в прошлом. Около +1: часто росли и падали в одни дни. Около 0: мало общего. Около −1: часто наоборот. Это прошлое соотношение, не прогноз; оно может меняться. Lotwise не даёт советов купить/продать.",
      "pt": "Correlação (cerca de −1 a +1) descreve o quão parecido duas séries se moveram no passado. Perto de +1: costumam subir/descer nos mesmos dias. Perto de 0: pouco padrão comum. Perto de −1: muitas vezes opostas. É relação passada, não previsão, e pode mudar. A Lotwise não dá dica de compra/venda."
    },
    "keywords": {
      "en": [
        "what",
        "is",
        "correlation"
      ],
      "de": [
        "was",
        "ist",
        "korrelation"
      ],
      "tr": [
        "korelasyon",
        "nedir"
      ],
      "ar": [
        "ما",
        "هو",
        "الارتباط"
      ],
      "es": [
        "qué",
        "es",
        "la",
        "correlación"
      ],
      "ru": [
        "что",
        "такое",
        "корреляция"
      ],
      "pt": [
        "que",
        "correlação"
      ]
    },
    "link": {
      "href": "markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "الأسواق اليوم",
        "es": "Mercados hoy",
        "ru": "Рынки сегодня",
        "pt": "Mercados hoje"
      }
    },
    "related": [
      "what-is-beta",
      "memecoins-follow-btc",
      "why-alts-fall-harder"
    ]
  },
  {
    "id": "what-is-beta",
    "q": {
      "en": "What is Beta?",
      "de": "Was ist Beta?",
      "tr": "Beta nedir?",
      "ar": "ما هي البيتا؟",
      "es": "¿Qué es la beta?",
      "ru": "Что такое бета?",
      "pt": "O que é beta?"
    },
    "a": {
      "en": "Beta vs BTC estimates how strongly a coin’s daily moves scaled with Bitcoin’s moves in the sample. Beta ≈ 2 means on average about twice the percentage move of BTC (both ways). Higher beta can mean larger swings for the same idea — and with a fixed USDT risk, a smaller position. Past beta is not a promise for the future. No recommendation.",
      "de": "Beta zu BTC schätzt, wie stark sich die Tagesbewegungen eines Coins im Sample mit Bitcoin skaliert haben. Beta ≈ 2 heißt im Schnitt etwa doppelt so große %-Bewegung wie BTC (in beide Richtungen). Höheres Beta kann größere Schwankungen bedeuten – bei festem USDT-Risiko eine kleinere Position. Vergangenes Beta ist keine Zusage für die Zukunft. Keine Empfehlung.",
      "tr": "BTC’ye beta, örneklemde coinin günlük hareketlerinin Bitcoin ile ne kadar ölçeklendiğini tahmin eder. Beta ≈ 2 ≈ ortalama BTC’nin yüzde hareketinin iki katı (her iki yönde). Yüksek beta aynı fikirde daha büyük salınım demek olabilir — sabit USDT riskinde daha küçük pozisyon. Geçmiş beta gelecek garantisi değildir. Tavsiye yok.",
      "ar": "بيتا مقابل BTC تقدّر مدى تضخّم تحركات العملة اليومية مع تحركات Bitcoin في العينة. بيتا ≈ 2 تعني في المتوسط ضعف حركة BTC بالنسبة المئوية (في الاتجاهين). بيتا أعلى قد تعني تقلبات أكبر — ومع مخاطرة USDT ثابتة مركزًا أصغر. البيتا السابقة ليست وعدًا للمستقبل. بلا توصية.",
      "es": "La beta vs BTC estima cuánto se escalaron los movimientos diarios del coin con los de Bitcoin en la muestra. Beta ≈ 2 ≈ el doble del movimiento % de BTC de media (en ambos sentidos). Mayor beta puede implicar más vaivenes; con riesgo fijo en USDT, una posición más pequeña. La beta pasada no promete el futuro. Sin recomendación.",
      "ru": "Бета к BTC оценивает, насколько дневные движения монеты в выборке масштабировались с Bitcoin. Бета ≈ 2 ≈ в среднем вдвое больший % ход BTC (в обе стороны). Более высокая бета может означать большие качели; при фиксированном риске в USDT — меньшую позицию. Прошлая бета не обещание будущего. Без рекомендаций.",
      "pt": "Beta vs BTC estima o quanto os movimentos diários do coin escalaram com o Bitcoin na amostra. Beta ≈ 2 ≈ em média o dobro do movimento % do BTC (nos dois sentidos). Beta maior pode significar mais oscilação; com risco fixo em USDT, posição menor. Beta passada não promete o futuro. Sem recomendação."
    },
    "keywords": {
      "en": [
        "what",
        "is",
        "beta"
      ],
      "de": [
        "was",
        "ist",
        "beta"
      ],
      "tr": [
        "beta",
        "nedir"
      ],
      "ar": [
        "ما",
        "هي",
        "البيتا"
      ],
      "es": [
        "qué",
        "es",
        "la",
        "beta"
      ],
      "ru": [
        "что",
        "такое",
        "бета"
      ],
      "pt": [
        "que",
        "beta"
      ]
    },
    "link": {
      "path": "/#lesson-11",
      "label": {
        "en": "Lesson 11",
        "de": "Lektion 11",
        "tr": "Ders 11",
        "ar": "الدرس 11",
        "es": "Lección 11",
        "ru": "Урок 11",
        "pt": "Lição 11"
      }
    },
    "related": [
      "what-is-correlation",
      "memecoins-follow-btc",
      "why-alts-fall-harder"
    ]
  },
  {
    "id": "memecoins-follow-btc",
    "q": {
      "en": "Do memecoins rise when BTC rises?",
      "de": "Steigen Memecoins, wenn BTC steigt?",
      "tr": "BTC yükselince memecoinler yükselir mi?",
      "ar": "هل ترتفع الميمكوين عندما يرتفع BTC؟",
      "es": "¿Suben los memecoins cuando sube BTC?",
      "ru": "Растут ли мемкоины, когда растёт BTC?",
      "pt": "Memecoins sobem quando o BTC sobe?"
    },
    "a": {
      "en": "Sometimes their average move on BTC-up days was positive in a past window — and on BTC-down days it was often more negative. That is not “they will rise next time.” Memecoins can decouple, gap, or trend opposite. Lotwise shows both sides from history only. No signal.",
      "de": "Manchmal war ihre Ø-Bewegung an BTC-Plus-Tagen in einem vergangenen Fenster positiv – und an BTC-Minus-Tagen oft stärker negativ. Das heißt nicht „nächstes Mal steigen sie“. Memecoins können entkoppeln, gappen oder gegenläufig laufen. Lotwise zeigt nur beide Seiten aus der Historie. Kein Signal.",
      "tr": "Bazen geçmiş bir pencerede BTC+ günlerinde ortalama hareket pozitif, BTC− günlerinde daha negatif olmuştur. Bu “bir dahaki sefere yükselir” demek değildir. Memecoinler kopabilir, boşluk açabilir veya ters gidebilir. Lotwise yalnızca tarihten iki tarafı gösterir. Sinyal yok.",
      "ar": "أحيانًا كان متوسط حركتها في أيام صعود BTC موجبًا في نافذة سابقة — وفي أيام هبوط BTC غالبًا أكثر سلبية. هذا لا يعني أنها سترتفع في المرة القادمة. قد تنفصل الميمكوين أو تفتح فجوات أو تسير عكسًا. Lotwise يعرض الجانبين من التاريخ فقط. بلا إشارة.",
      "es": "A veces su media en días BTC+ fue positiva en una ventana pasada — y en días BTC− a menudo más negativa. Eso no significa “subirán la próxima vez”. Pueden desacoplarse, hacer gaps o ir al revés. Lotwise solo muestra ambos lados del historial. Sin señal.",
      "ru": "Иногда среднее в дни роста BTC в прошлом окне было плюсом — а в дни падения BTC чаще сильнее минус. Это не значит «в следующий раз вырастут». Мемкоины могут отвязаться, дать гэп или идти против. Lotwise показывает только обе стороны истории. Без сигнала.",
      "pt": "Às vezes a média em dias BTC+ foi positiva numa janela passada — e em dias BTC− muitas vezes mais negativa. Isso não quer dizer “vão subir na próxima”. Podem desacoplar, abrir gap ou ir ao contrário. A Lotwise só mostra os dois lados do histórico. Sem sinal."
    },
    "keywords": {
      "en": [
        "do",
        "memecoins",
        "rise",
        "when",
        "btc",
        "rises"
      ],
      "de": [
        "steigen",
        "memecoins",
        "wenn",
        "btc",
        "steigt"
      ],
      "tr": [
        "btc",
        "yükselince",
        "memecoinler",
        "yükselir",
        "mi"
      ],
      "ar": [
        "هل",
        "ترتفع",
        "الميمكوين",
        "عندما",
        "يرتفع",
        "btc"
      ],
      "es": [
        "suben",
        "los",
        "memecoins",
        "cuando",
        "sube",
        "btc"
      ],
      "ru": [
        "растут",
        "ли",
        "мемкоины",
        "когда",
        "растёт",
        "btc"
      ],
      "pt": [
        "memecoins",
        "sobem",
        "quando",
        "btc",
        "sobe"
      ]
    },
    "link": {
      "href": "markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "الأسواق اليوم",
        "es": "Mercados hoy",
        "ru": "Рынки сегодня",
        "pt": "Mercados hoje"
      }
    },
    "related": [
      "what-is-correlation",
      "what-is-beta",
      "why-alts-fall-harder"
    ]
  },
  {
    "id": "why-alts-fall-harder",
    "q": {
      "en": "Why do altcoins fall harder?",
      "de": "Warum fallen Altcoins stärker?",
      "tr": "Altcoinler neden daha sert düşer?",
      "ar": "لماذا تهبط العملات البديلة بقوة أكبر؟",
      "es": "¿Por qué caen más fuerte los altcoins?",
      "ru": "Почему альткоины падают сильнее?",
      "pt": "Por que altcoins caem mais forte?"
    },
    "a": {
      "en": "Many alts have shown higher beta vs BTC in past samples: when BTC fell, their average daily drop was larger — and on BTC-up days their average rise was often larger too. Liquidity, narrative and leverage can amplify both directions. History is not destiny; risk per trade in USDT still sets size. No advice on which coin to trade.",
      "de": "Viele Alts hatten in vergangenen Samples höheres Beta zu BTC: Fiel BTC, war ihr Ø-Tagesverlust größer – an BTC-Plus-Tagen oft auch der Ø-Anstieg. Liquidität, Narrative und Hebel können beide Richtungen verstärken. Historie ist keine Garantie; das USDT-Risiko pro Trade setzt weiter die Größe. Kein Rat, welchen Coin man handeln soll.",
      "tr": "Birçok alt, geçmiş örneklemlerde BTC’ye daha yüksek beta göstermiştir: BTC düşünce ortalama günlük düşüşleri daha büyük — BTC+ günlerinde yükselişleri de sıkça daha büyük. Likidite, narratif ve kaldıraç iki yönü de büyütebilir. Tarih kader değildir; işlem başına USDT riski boyutu belirler. Hangi coinin işlemeyeceği konusunda tavsiye yok.",
      "ar": "كثير من العملات البديلة أظهرت بيتا أعلى مقابل BTC في عينات سابقة: عندما هبط BTC كان متوسط هبوطها اليومي أكبر — وفي أيام صعود BTC غالبًا متوسط صعودها أكبر أيضًا. السيولة والسرد والرافعة قد تضخّم الاتجاهين. التاريخ ليس قدرًا؛ مخاطرة USDT لكل صفقة تحدّد الحجم. بلا نصيحة عن أي عملة تتداول.",
      "es": "Muchos alts han mostrado beta más alta vs BTC en muestras pasadas: cuando BTC caía, su media diaria bajaba más — y en días BTC+ a menudo subían más. Liquidez, narrativa y apalancamiento pueden amplificar ambos lados. La historia no es destino; el riesgo en USDT por trade sigue fijando el tamaño. Sin consejo sobre qué coin operar.",
      "ru": "У многих альтов в прошлых выборках бета к BTC выше: когда BTC падал, средний дневной минус был больше — и в дни роста BTC средний плюс тоже часто больше. Ликвидность, нарратив и плечо усиливают обе стороны. История не судьба; риск в USDT на сделку по-прежнему задаёт размер. Без совета, какой монетой торговать.",
      "pt": "Muitos alts tiveram beta maior vs BTC em amostras passadas: quando o BTC caía, a média diária caía mais — e em dias BTC+ a alta média também costumava ser maior. Liquidez, narrativa e alavancagem amplificam os dois lados. História não é destino; o risco em USDT por trade ainda define o tamanho. Sem conselho sobre qual coin operar."
    },
    "keywords": {
      "en": [
        "why",
        "do",
        "altcoins",
        "fall",
        "harder"
      ],
      "de": [
        "warum",
        "fallen",
        "altcoins",
        "stärker"
      ],
      "tr": [
        "altcoinler",
        "neden",
        "daha",
        "sert",
        "düşer"
      ],
      "ar": [
        "لماذا",
        "تهبط",
        "العملات",
        "البديلة",
        "بقوة",
        "أكبر"
      ],
      "es": [
        "por",
        "qué",
        "caen",
        "más",
        "fuerte",
        "los",
        "altcoins"
      ],
      "ru": [
        "почему",
        "альткоины",
        "падают",
        "сильнее"
      ],
      "pt": [
        "por",
        "que",
        "altcoins",
        "caem",
        "mais",
        "forte"
      ]
    },
    "link": {
      "path": "/#lesson-11",
      "label": {
        "en": "Lesson 11",
        "de": "Lektion 11",
        "tr": "Ders 11",
        "ar": "الدرس 11",
        "es": "Lección 11",
        "ru": "Урок 11",
        "pt": "Lição 11"
      }
    },
    "related": [
      "what-is-beta",
      "what-is-correlation",
      "memecoins-follow-btc"
    ]
  },
  {
    "id": "learn-fvg",
    "q": {
      "en": "What is an FVG?",
      "de": "Was ist ein FVG?",
      "tr": "FVG nedir?",
      "ar": "ما هو FVG؟",
      "es": "¿Qué es un FVG?",
      "ru": "Что такое FVG?",
      "pt": "O que é um FVG?"
    },
    "a": {
      "en": "An FVG (Fair Value Gap) is a 3-candle imbalance: bull when High(c1) < Low(c3), bear when Low(c1) > High(c3). Price often retests or fills the zone; filled means the entire zone was traversed. See Learn stage 4 · FVG – this is not a signal.",
      "de": "Ein FVG (Fair Value Gap) ist eine 3-Kerzen-Imbalance: bullisch bei High(c1) < Low(c3), bärisch bei Low(c1) > High(c3). Preis testet die Zone oft erneut oder füllt sie; gefüllt = gesamte Zone durchlaufen. Siehe Lernen Kapitel 7 – kein Signal.",
      "tr": "FVG (Fair Value Gap) 3 mumluk bir dengesizliktir: bull için High(c1) < Low(c3), bear için Low(c1) > High(c3). Fiyat sıkça retest eder veya doldurur; dolu = tüm bölge geçilmiştir. Öğren bölüm 7 – sinyal değil.",
      "ar": "FVG (Fair Value Gap) عدم توازن من 3 شموع: صاعد عندما High(c1) < Low(c3)، وهابط عندما Low(c1) > High(c3). السعر غالبًا يعيد الاختبار أو يملأ؛ ممتلئ = اجتياز المنطقة بالكامل. انظر تعلّم الفصل 7 – ليست إشارة.",
      "es": "Un FVG (Fair Value Gap) es un desequilibrio de 3 velas: alcista si High(c1) < Low(c3), bajista si Low(c1) > High(c3). El precio suele retestear o llenar; lleno = se atravesó toda la zona. Ver Aprender capítulo 7 – no es una señal.",
      "ru": "FVG (Fair Value Gap) — 3-свечной дисбаланс: бычий при High(c1) < Low(c3), медвежий при Low(c1) > High(c3). Цена часто ретестит или заполняет; заполнено = пройдена вся зона. См. Обучение, глава 7 – не сигнал.",
      "pt": "Um FVG (Fair Value Gap) é um desequilíbrio de 3 candles: alta quando High(c1) < Low(c3), baixa quando Low(c1) > High(c3). O preço costuma retestar ou preencher; preenchido = zona inteira atravessada. Ver Aprender capítulo 7 – não é sinal."
    },
    "keywords": {
      "en": [
        "fvg",
        "fair value gap",
        "imbalance",
        "gap"
      ],
      "de": [
        "fvg",
        "fair value gap",
        "imbalance",
        "lücke"
      ],
      "tr": [
        "fvg",
        "fair value gap",
        "boşluk"
      ],
      "ar": [
        "fvg",
        "فجوة"
      ],
      "es": [
        "fvg",
        "fair value gap",
        "hueco"
      ],
      "ru": [
        "fvg",
        "гэп",
        "дисбаланс"
      ],
      "pt": [
        "fvg",
        "fair value gap",
        "gap"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-6",
      "label": {
        "en": "Learn · FVG",
        "de": "Lernen · FVG",
        "tr": "Öğren · FVG",
        "ar": "تعلّم · FVG",
        "es": "Aprender · FVG",
        "ru": "Обучение · FVG",
        "pt": "Aprender · FVG"
      }
    },
    "related": [
      "learn-bos",
      "no-signals"
    ]
  },
  {
    "id": "learn-bos",
    "q": {
      "en": "What is BOS?",
      "de": "Was ist BOS?",
      "tr": "BOS nedir?",
      "ar": "ما هو BOS؟",
      "es": "¿Qué es BOS?",
      "ru": "Что такое BOS?",
      "pt": "O que é BOS?"
    },
    "a": {
      "en": "BOS (Break of Structure) is a candle Close beyond the last swing high (uptrend) or last swing low (downtrend). A wick alone is not BOS. It means a trend-continuation idea – not a trade signal. Learn stage 4 · BOS.",
      "de": "BOS (Break of Structure) ist ein Kerzen-Close jenseits des letzten Swing High (Aufwärtstrend) bzw. Swing Low (Abwärtstrend). Ein Docht allein ist kein BOS. Es ist eine Trendfortsetzungs-Idee – kein Signal. Lernen Kapitel 4.",
      "tr": "BOS (Break of Structure), yükselişte son swing high veya düşüşte son swing low ötesinde kapanıştır. Fitil tek başına BOS değildir. Trend devamı fikridir – sinyal değil. Öğren bölüm 4.",
      "ar": "BOS (Break of Structure) هو إغلاق شمعة بعد آخر Swing high (صاعد) أو Swing low (هابط). الذيل وحده ليس BOS. يعني فكرة استمرار الاتجاه – ليست إشارة. تعلّم الفصل 4.",
      "es": "BOS (Break of Structure) es un Close más allá del último swing high (alcista) o swing low (bajista). Una mecha sola no es BOS. Es idea de continuación – no una señal. Aprender capítulo 4.",
      "ru": "BOS (Break of Structure) — Close за последним swing high (рост) или swing low (падение). Одна тень — не BOS. Идея продолжения тренда – не сигнал. Обучение, глава 4.",
      "pt": "BOS (Break of Structure) é um Close além do último swing high (alta) ou swing low (baixa). Pavio sozinho não é BOS. É ideia de continuação – não sinal. Aprender capítulo 4."
    },
    "keywords": {
      "en": [
        "bos",
        "break of structure",
        "structure break"
      ],
      "de": [
        "bos",
        "break of structure",
        "struktur"
      ],
      "tr": [
        "bos",
        "break of structure"
      ],
      "ar": [
        "bos",
        "هيكل"
      ],
      "es": [
        "bos",
        "break of structure"
      ],
      "ru": [
        "bos",
        "структура"
      ],
      "pt": [
        "bos",
        "break of structure"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-2",
      "label": {
        "en": "Learn · BOS",
        "de": "Lernen · BOS",
        "tr": "Öğren · BOS",
        "ar": "تعلّم · BOS",
        "es": "Aprender · BOS",
        "ru": "Обучение · BOS",
        "pt": "Aprender · BOS"
      }
    },
    "related": [
      "learn-choch",
      "no-signals"
    ]
  },
  {
    "id": "learn-choch",
    "q": {
      "en": "What is CHoCH?",
      "de": "Was ist CHoCH?",
      "tr": "CHoCH nedir?",
      "ar": "ما هو CHoCH؟",
      "es": "¿Qué es CHoCH?",
      "ru": "Что такое CHoCH?",
      "pt": "O que é CHoCH?"
    },
    "a": {
      "en": "CHoCH (Change of Character) is the first Close against the trend: in an uptrend, Close below the last HL; in a downtrend, Close above the last LH. It is the first sign the trend may reverse – not confirmation. Learn stage 4 · CHoCH.",
      "de": "CHoCH (Change of Character) ist der erste Close gegen den Trend: im Aufwärtstrend Close unter dem letzten HL; im Abwärtstrend Close über dem letzten LH. Erstes Zeichen möglicher Umkehr – keine Bestätigung. Lernen Kapitel 5.",
      "tr": "CHoCH (Change of Character), trende karşı ilk Close’tur: yükselişte son HL altı; düşüşte son LH üstü. Trend dönebilir uyarısı – onay değil. Öğren bölüm 5.",
      "ar": "CHoCH (Change of Character) هو أول إغلاق ضد الاتجاه: في الصاعد تحت آخر HL؛ وفي الهابط فوق آخر LH. أول علامة أن الاتجاه قد ينعكس – ليست تأكيدًا. تعلّم الفصل 5.",
      "es": "CHoCH (Change of Character) es el primer Close contra la tendencia: en alcista bajo el último HL; en bajista sobre el último LH. Primera señal de posible giro – no confirmación. Aprender capítulo 5.",
      "ru": "CHoCH (Change of Character) — первый Close против тренда: в росте ниже последнего HL; в падении выше последнего LH. Первый признак возможного разворота – не подтверждение. Обучение, глава 5.",
      "pt": "CHoCH (Change of Character) é o primeiro Close contra a tendência: na alta abaixo do último HL; na baixa acima do último LH. Primeiro sinal de possível inversão – não confirmação. Aprender capítulo 5."
    },
    "keywords": {
      "en": [
        "choch",
        "change of character"
      ],
      "de": [
        "choch",
        "change of character"
      ],
      "tr": [
        "choch",
        "change of character"
      ],
      "ar": [
        "choch"
      ],
      "es": [
        "choch",
        "change of character"
      ],
      "ru": [
        "choch"
      ],
      "pt": [
        "choch",
        "change of character"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-3",
      "label": {
        "en": "Learn · CHoCH",
        "de": "Lernen · CHoCH",
        "tr": "Öğren · CHoCH",
        "ar": "تعلّم · CHoCH",
        "es": "Aprender · CHoCH",
        "ru": "Обучение · CHoCH",
        "pt": "Aprender · CHoCH"
      }
    },
    "related": [
      "learn-bos",
      "no-signals"
    ]
  },
  {
    "id": "learn-order-block",
    "q": {
      "en": "What is an Order Block?",
      "de": "Was ist ein Order Block?",
      "tr": "Order Block nedir?",
      "ar": "ما هو Order Block؟",
      "es": "¿Qué es un Order Block?",
      "ru": "Что такое Order Block?",
      "pt": "O que é um Order Block?"
    },
    "a": {
      "en": "An Order Block is the last opposite-color candle before a strong move that caused BOS (often the last red before a bullish BOS). The zone is that candle’s High–Low. It maps a possible area – not a buy/sell call. Learn stage 4 · Order Block.",
      "de": "Ein Order Block ist die letzte Gegenfarbe vor der starken Bewegung mit BOS (oft die letzte rote vor bullischem BOS). Zone = High–Low dieser Kerze. Mögliche Zone – kein Kauf-/Verkaufsruf. Lernen Kapitel 8.",
      "tr": "Order Block, BOS yaratan güçlü hareketten önceki son zıt renk mumdur (sıkça bull BOS öncesi son kırmızı). Bölge = High–Low. Olası alan haritası – al/sat değil. Öğren bölüm 8.",
      "ar": "Order Block هو آخر شمعة بلون معاكس قبل الحركة القوية التي سببت BOS (غالبًا آخر حمراء قبل BOS صاعد). المنطقة = High–Low. خريطة منطقة محتملة – ليست توصية. تعلّم الفصل 8.",
      "es": "Un Order Block es la última vela de color opuesto antes del movimiento fuerte con BOS (a menudo la última roja antes de un BOS alcista). Zona = High–Low. Mapa de zona posible – no compra/venta. Aprender capítulo 8.",
      "ru": "Order Block — последняя свеча противоположного цвета перед сильным ходом с BOS (часто последняя красная перед бычьим BOS). Зона = High–Low. Карта возможной зоны – не призыв купить/продать. Обучение, глава 8.",
      "pt": "Order Block é o último candle de cor oposta antes do movimento forte com BOS (muitas vezes o último vermelho antes de um BOS de alta). Zona = High–Low. Mapa de zona possível – não compra/venda. Aprender capítulo 8."
    },
    "keywords": {
      "en": [
        "order block",
        "ob",
        "block"
      ],
      "de": [
        "order block",
        "ob"
      ],
      "tr": [
        "order block",
        "ob"
      ],
      "ar": [
        "order block",
        "ob"
      ],
      "es": [
        "order block",
        "ob"
      ],
      "ru": [
        "order block",
        "ob"
      ],
      "pt": [
        "order block",
        "ob"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-7",
      "label": {
        "en": "Learn · Order Block",
        "de": "Lernen · Order Block",
        "tr": "Öğren · Order Block",
        "ar": "تعلّم · Order Block",
        "es": "Aprender · Order Block",
        "ru": "Обучение · Order Block",
        "pt": "Aprender · Order Block"
      }
    },
    "related": [
      "learn-fvg",
      "no-signals"
    ]
  },
  {
    "id": "learn-sweep",
    "q": {
      "en": "What is a Sweep?",
      "de": "Was ist ein Sweep?",
      "tr": "Sweep nedir?",
      "ar": "ما هو Sweep؟",
      "es": "¿Qué es un Sweep?",
      "ru": "Что такое Sweep?",
      "pt": "O que é um Sweep?"
    },
    "a": {
      "en": "A Sweep is a wick beyond liquidity (equal highs/lows or swing highs/lows) that then closes back inside. Lesson: don’t put your stop exactly on those obvious highs and lows. Learn stage 4 · Sweep – not a signal.",
      "de": "Ein Sweep ist ein Docht jenseits der Liquidität (Equal Highs/Lows oder Swing Highs/Lows), der dann wieder innen schließt. Lehre: Stop nicht genau auf diese offensichtlichen Extreme setzen. Lernen Kapitel 6 – kein Signal.",
      "tr": "Sweep, likidite (equal high/low veya swing high/low) ötesine fitil atıp içeri kapanmaktır. Ders: stop’u tam o bariz uçlara koymayın. Öğren bölüm 6 – sinyal değil.",
      "ar": "الـ Sweep ذيل يتجاوز السيولة (القمم/القيعان المتساوية أو الـ Swings) ثم يغلق داخلاً. الدرس: لا تضع الستوب تمامًا على تلك الأطراف الواضحة. تعلّم الفصل 6 – ليست إشارة.",
      "es": "Un Sweep es una mecha más allá de la liquidez (equal highs/lows o swings) que luego cierra dentro. Lección: no pongas el stop justo en esos extremos obvios. Aprender capítulo 6 – no es una señal.",
      "ru": "Sweep — тень за ликвидностью (equal highs/lows или swings) с закрытием обратно внутрь. Урок: не ставьте стоп ровно на эти очевидные экстремумы. Обучение, глава 6 – не сигнал.",
      "pt": "Sweep é um pavio além da liquidez (equal highs/lows ou swings) que depois fecha por dentro. Lição: não coloque o stop exatamente nesses extremos óbvios. Aprender capítulo 6 – não é sinal."
    },
    "keywords": {
      "en": [
        "sweep",
        "liquidity grab",
        "stop hunt"
      ],
      "de": [
        "sweep",
        "liquidität"
      ],
      "tr": [
        "sweep",
        "likidite"
      ],
      "ar": [
        "sweep",
        "سيولة"
      ],
      "es": [
        "sweep",
        "liquidez"
      ],
      "ru": [
        "sweep",
        "ликвидность"
      ],
      "pt": [
        "sweep",
        "liquidez"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-4",
      "label": {
        "en": "Learn · Sweep",
        "de": "Lernen · Sweep",
        "tr": "Öğren · Sweep",
        "ar": "تعلّم · Sweep",
        "es": "Aprender · Sweep",
        "ru": "Обучение · Sweep",
        "pt": "Aprender · Sweep"
      }
    },
    "related": [
      "learn-liquidity",
      "no-signals"
    ]
  },
  {
    "id": "learn-liquidity",
    "q": {
      "en": "What is liquidity in this Learn sense?",
      "de": "Was bedeutet Liquidität in Lernen?",
      "tr": "Öğren’de likidite ne demek?",
      "ar": "ماذا تعني السيولة في تعلّم؟",
      "es": "¿Qué es liquidez en Aprender?",
      "ru": "Что такое ликвидность в Обучении?",
      "pt": "O que é liquidez em Aprender?"
    },
    "a": {
      "en": "Here liquidity means stops resting above equal highs / swing highs and below equal lows / swing lows. Sweeps often take that pool. Learn stage 4 · Liquidity – informational only.",
      "de": "Hier meint Liquidität Stops oberhalb Equal Highs / Swing Highs und unterhalb Equal Lows / Swing Lows. Sweeps nehmen diesen Pool oft. Lernen Kapitel 6 – nur Information.",
      "tr": "Burada likidite, equal high / swing high üstünde ve equal low / swing low altında duran stop’lardır. Sweep’ler bu havuzu sık alır. Öğren bölüm 6 – yalnızca bilgi.",
      "ar": "هنا السيولة تعني الستوبات فوق القمم المتساوية / Swing highs وتحت القيعان المتساوية / Swing lows. الـ Sweeps غالبًا تأخذ هذا التجمع. تعلّم الفصل 6 – للمعلومات فقط.",
      "es": "Aquí liquidez son stops sobre equal highs / swing highs y bajo equal lows / swing lows. Los sweeps suelen tomar ese pool. Aprender capítulo 6 – solo información.",
      "ru": "Здесь ликвидность — стопы выше equal highs / swing highs и ниже equal lows / swing lows. Sweep часто забирает этот пул. Обучение, глава 6 – только информация.",
      "pt": "Aqui liquidez são stops acima de equal highs / swing highs e abaixo de equal lows / swing lows. Sweeps costumam tomar esse pool. Aprender capítulo 6 – só informação."
    },
    "keywords": {
      "en": [
        "liquidity",
        "equal highs",
        "equal lows"
      ],
      "de": [
        "liquidität",
        "equal highs",
        "equal lows"
      ],
      "tr": [
        "likidite",
        "equal highs",
        "equal lows"
      ],
      "ar": [
        "سيولة",
        "liquidity"
      ],
      "es": [
        "liquidez",
        "equal highs"
      ],
      "ru": [
        "ликвидность",
        "equal highs"
      ],
      "pt": [
        "liquidez",
        "equal highs"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-4",
      "label": {
        "en": "Learn · Liquidity",
        "de": "Lernen · Liquidität",
        "tr": "Öğren · Likidite",
        "ar": "تعلّم · السيولة",
        "es": "Aprender · Liquidez",
        "ru": "Обучение · Ликвидность",
        "pt": "Aprender · Liquidez"
      }
    },
    "related": [
      "learn-sweep",
      "no-signals"
    ]
  },
  {
    "id": "learn-hh-hl",
    "q": {
      "en": "What are HH, HL, LH and LL?",
      "de": "Was bedeuten HH, HL, LH und LL?",
      "tr": "HH, HL, LH ve LL nedir?",
      "ar": "ماذا تعني HH وHL وLH وLL؟",
      "es": "¿Qué son HH, HL, LH y LL?",
      "ru": "Что такое HH, HL, LH и LL?",
      "pt": "O que são HH, HL, LH e LL?"
    },
    "a": {
      "en": "They label swings: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Uptrend = HH + HL; downtrend = LH + LL; otherwise sideways. Learn stage 4 · Swings.",
      "de": "Sie labeln Swings: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Aufwärtstrend = HH + HL; Abwärtstrend = LH + LL; sonst seitwärts. Lernen Kapitel 3.",
      "tr": "Swing etiketleridir: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Yükseliş = HH + HL; düşüş = LH + LL; aksi yatay. Öğren bölüm 3.",
      "ar": "تسميات للـ Swings: higher high (HH) وhigher low (HL) وlower high (LH) وlower low (LL). الصاعد = HH + HL؛ الهابط = LH + LL؛ وإلا عرضي. تعلّم الفصل 3.",
      "es": "Etiquetan swings: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Alcista = HH + HL; bajista = LH + LL; si no, lateral. Aprender capítulo 3.",
      "ru": "Метки swing: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Рост = HH + HL; падение = LH + LL; иначе боковик. Обучение, глава 3.",
      "pt": "Rotulam swings: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Alta = HH + HL; baixa = LH + LL; senão, lateral. Aprender capítulo 3."
    },
    "keywords": {
      "en": [
        "hh",
        "hl",
        "lh",
        "ll",
        "higher high",
        "structure"
      ],
      "de": [
        "hh",
        "hl",
        "lh",
        "ll",
        "marktstruktur"
      ],
      "tr": [
        "hh",
        "hl",
        "lh",
        "ll",
        "yapı"
      ],
      "ar": [
        "hh",
        "hl",
        "lh",
        "ll"
      ],
      "es": [
        "hh",
        "hl",
        "lh",
        "ll",
        "estructura"
      ],
      "ru": [
        "hh",
        "hl",
        "lh",
        "ll",
        "структура"
      ],
      "pt": [
        "hh",
        "hl",
        "lh",
        "ll",
        "estrutura"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-1",
      "label": {
        "en": "Learn · Structure",
        "de": "Lernen · Struktur",
        "tr": "Öğren · Yapı",
        "ar": "تعلّم · الهيكل",
        "es": "Aprender · Estructura",
        "ru": "Обучение · Структура",
        "pt": "Aprender · Estrutura"
      }
    },
    "related": [
      "learn-bos",
      "no-signals"
    ]
  },
  {
    "id": "learn-buy-fvg-refuse",
    "q": {
      "en": "Should I buy the FVG?",
      "de": "Soll ich das FVG kaufen?",
      "tr": "FVG’yi almalı mıyım?",
      "ar": "هل أشتري الـ FVG؟",
      "es": "¿Debo comprar el FVG?",
      "ru": "Стоит ли покупать FVG?",
      "pt": "Devo comprar o FVG?"
    },
    "a": {
      "en": "No. Lotwise does not give buy or sell recommendations or trading signals. Learn explains chart concepts only. Use the calculator to size risk if you already have your own plan.",
      "de": "Nein. Lotwise gibt keine Kauf-/Verkaufsempfehlungen und keine Trading-Signale. Lernen erklärt nur Chart-Konzepte. Nutze den Rechner für die Risikogröße, wenn du schon einen eigenen Plan hast.",
      "tr": "Hayır. Lotwise alım-satım önerisi veya sinyal vermez. Öğren yalnızca grafik kavramlarını açıklar. Kendi planınız varsa risk boyutu için hesaplayıcıyı kullanın.",
      "ar": "لا. لا يقدّم Lotwise توصيات شراء أو بيع ولا إشارات تداول. تعلّم يشرح مفاهيم الرسم فقط. استخدم الحاسبة لتحديد المخاطرة إن كان لديك خطتك الخاصة.",
      "es": "No. Lotwise no da recomendaciones de compra/venta ni señales. Aprender solo explica conceptos de gráfico. Usa la calculadora para dimensionar riesgo si ya tienes tu propio plan.",
      "ru": "Нет. Lotwise не даёт рекомендаций купить/продать и не даёт сигналов. Обучение объясняет только понятия графика. Используйте калькулятор для размера риска, если у вас уже есть свой план.",
      "pt": "Não. O Lotwise não dá recomendações de compra/venda nem sinais. Aprender só explica conceitos de gráfico. Use a calculadora para dimensionar risco se você já tem o próprio plano."
    },
    "keywords": {
      "en": [
        "buy the fvg",
        "should i buy",
        "buy fvg",
        "sell fvg",
        "signal"
      ],
      "de": [
        "fvg kaufen",
        "soll ich kaufen",
        "signal"
      ],
      "tr": [
        "fvg al",
        "almalı mıyım",
        "sinyal"
      ],
      "ar": [
        "أشتري",
        "fvg",
        "إشارة"
      ],
      "es": [
        "comprar fvg",
        "debo comprar",
        "señal"
      ],
      "ru": [
        "купить fvg",
        "покупать",
        "сигнал"
      ],
      "pt": [
        "comprar fvg",
        "devo comprar",
        "sinal"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-6",
      "label": {
        "en": "Learn · FVG",
        "de": "Lernen · FVG",
        "tr": "Öğren · FVG",
        "ar": "تعلّم · FVG",
        "es": "Aprender · FVG",
        "ru": "Обучение · FVG",
        "pt": "Aprender · FVG"
      }
    },
    "related": [
      "no-signals",
      "learn-fvg"
    ]
  },
  {
    "id": "lesson-12",
    "q": {
      "en": "Where can I learn market structure terms?",
      "de": "Wo lerne ich Marktstruktur-Begriffe?",
      "tr": "Piyasa yapısı terimlerini nerede öğrenebilirim?",
      "ar": "أين أتعلّم مصطلحات هيكل السوق؟",
      "es": "¿Dónde aprendo términos de estructura?",
      "ru": "Где изучить термины структуры рынка?",
      "pt": "Onde aprender termos de estrutura?"
    },
    "a": {
      "en": "Open the Learn course (7 stages): basics, charts, indicators, market structure, sessions, risk and safety, plus Replay practice. Homepage lesson 12 points there too.",
      "de": "Öffne den Lernen-Kurs (7 Stufen): Basics, Charts, Indikatoren, Marktstruktur, Sessions, Risiko und Sicherheit plus Replay-Übung. Lektion 12 auf der Startseite verweist ebenfalls dorthin.",
      "tr": "Öğren kursunu açın (7 aşama): temeller, grafikler, göstergeler, piyasa yapısı, seanslar, risk ve güvenlik; Replay pratiği de var. Ana sayfa ders 12 de oraya yönlendirir.",
      "ar": "افتح دورة تعلّم (7 مراحل): الأساسيات والرسوم والمؤشرات وهيكل السوق والجلسات والمخاطر والأمان مع تمرين Replay. الدرس 12 في الصفحة الرئيسية يشير إليها أيضًا.",
      "es": "Abre el curso Aprender (7 etapas): bases, gráficos, indicadores, estructura, sesiones, riesgo y seguridad, con práctica en Replay. La lección 12 de la home también enlaza allí.",
      "ru": "Откройте курс Обучение (7 ступеней): основы, графики, индикаторы, структура, сессии, риск и безопасность плюс Replay. Урок 12 на главной тоже ведёт туда.",
      "pt": "Abra o curso Aprender (7 etapas): bases, gráficos, indicadores, estrutura, sessões, risco e segurança, com prática no Replay. A lição 12 da home também aponta para lá."
    },
    "keywords": {
      "en": [
        "lesson 12",
        "market structure",
        "smart money",
        "learn"
      ],
      "de": [
        "lektion 12",
        "marktstruktur",
        "smart money",
        "lernen"
      ],
      "tr": [
        "ders 12",
        "piyasa yapısı",
        "öğren"
      ],
      "ar": [
        "درس 12",
        "هيكل",
        "تعلّم"
      ],
      "es": [
        "lección 12",
        "estructura",
        "aprender"
      ],
      "ru": [
        "урок 12",
        "структура",
        "обучение"
      ],
      "pt": [
        "lição 12",
        "estrutura",
        "aprender"
      ]
    },
    "link": {
      "path": "/learn/",
      "label": {
        "en": "Learn",
        "de": "Lernen",
        "tr": "Öğren",
        "ar": "تعلّم",
        "es": "Aprender",
        "ru": "Обучение",
        "pt": "Aprender"
      }
    },
    "related": [
      "learn-fvg",
      "no-signals"
    ]
  },
  {
    "id": "learn-rsi",
    "q": {
      "en": "What is RSI?",
      "de": "Was ist RSI?",
      "tr": "RSI nedir?",
      "ar": "ما هو RSI؟",
      "es": "¿Qué es el RSI?",
      "ru": "Что такое RSI?",
      "pt": "O que é o RSI?"
    },
    "a": {
      "en": "RSI(14) measures recent gains vs losses on a 0–100 scale. Classic labels use >70 / <30, but trends can keep RSI extreme. See Learn stage 3 – not a signal.",
      "de": "RSI(14) misst jüngste Gewinne vs Verluste auf 0–100. Klassisch >70 / <30, aber Trends können RSI extrem halten. Siehe Lernen Stufe 3 – kein Signal.",
      "tr": "RSI(14) son kazanç/kayıpları 0–100 ölçeğinde ölçer. Klasik >70 / <30; trendler RSI’yi ekstrem tutabilir. Öğren aşama 3 – sinyal değil.",
      "ar": "RSI(14) يقيس المكاسب/الخسائر الأخيرة على مقياس 0–100. التصنيفات الكلاسيكية >70 / <30 وقد يبقى متطرفًا في الاتجاهات. انظر تعلّم المرحلة 3 – ليست إشارة.",
      "es": "RSI(14) mide ganancias vs pérdidas recientes en 0–100. Clásico >70 / <30; en tendencias puede quedarse extremo. Ver Aprender etapa 3 – no es señal.",
      "ru": "RSI(14) сравнивает недавние рост/падения на шкале 0–100. Классика >70 / <30; в тренде может долго оставаться экстремальным. См. Обучение ступень 3 – не сигнал.",
      "pt": "RSI(14) mede ganhos vs perdas recentes em 0–100. Clássico >70 / <30; em tendências pode ficar extremo. Ver Aprender etapa 3 – não é sinal."
    },
    "keywords": {
      "en": [
        "rsi",
        "overbought",
        "oversold"
      ],
      "de": [
        "rsi",
        "overbought",
        "oversold"
      ],
      "tr": [
        "rsi"
      ],
      "ar": [
        "rsi"
      ],
      "es": [
        "rsi"
      ],
      "ru": [
        "rsi"
      ],
      "pt": [
        "rsi"
      ]
    },
    "link": {
      "path": "/learn/3/#ch-3-2",
      "label": {
        "en": "Learn · RSI",
        "de": "Lernen · RSI",
        "tr": "Öğren · RSI",
        "ar": "تعلّم · RSI",
        "es": "Aprender · RSI",
        "ru": "Обучение · RSI",
        "pt": "Aprender · RSI"
      }
    }
  },
  {
    "id": "learn-atr",
    "q": {
      "en": "What is ATR?",
      "de": "Was ist ATR?",
      "tr": "ATR nedir?",
      "ar": "ما هو ATR؟",
      "es": "¿Qué es el ATR?",
      "ru": "Что такое ATR?",
      "pt": "O que é o ATR?"
    },
    "a": {
      "en": "ATR(14) measures typical range / volatility. Mentions of 1–2×ATR stops in Learn are examples for study only – not advice. Stage 3.",
      "de": "ATR(14) misst typische Range / Volatilität. 1–2×ATR-Stops in Lernen sind nur Lernbeispiele – keine Empfehlung. Stufe 3.",
      "tr": "ATR(14) tipik range / volatilite ölçer. Öğren’deki 1–2×ATR stop örnekleri yalnızca çalışma içindir – tavsiye değil. Aşama 3.",
      "ar": "ATR(14) يقيس المدى النموذجي / التقلب. إشارات 1–2×ATR في تعلّم أمثلة للدراسة فقط – ليست نصيحة. المرحلة 3.",
      "es": "ATR(14) mide el rango típico / volatilidad. Las menciones de stops 1–2×ATR en Aprender son solo ejemplos de estudio – no consejo. Etapa 3.",
      "ru": "ATR(14) измеряет типичный диапазон / волатильность. Упоминания стопов 1–2×ATR в Обучении — только учебные примеры. Ступень 3.",
      "pt": "ATR(14) mede o range típico / volatilidade. Menções a stops 1–2×ATR em Aprender são só exemplos de estudo – não conselho. Etapa 3."
    },
    "keywords": {
      "en": [
        "atr",
        "volatility",
        "average true range"
      ],
      "de": [
        "atr",
        "volatilität"
      ],
      "tr": [
        "atr"
      ],
      "ar": [
        "atr"
      ],
      "es": [
        "atr"
      ],
      "ru": [
        "atr"
      ],
      "pt": [
        "atr"
      ]
    },
    "link": {
      "path": "/learn/3/#ch-3-5",
      "label": {
        "en": "Learn · ATR",
        "de": "Lernen · ATR",
        "tr": "Öğren · ATR",
        "ar": "تعلّم · ATR",
        "es": "Aprender · ATR",
        "ru": "Обучение · ATR",
        "pt": "Aprender · ATR"
      }
    }
  },
  {
    "id": "learn-api-keys",
    "q": {
      "en": "Does Lotwise need API keys?",
      "de": "Braucht Lotwise API-Keys?",
      "tr": "Lotwise API anahtarı ister mi?",
      "ar": "هل يحتاج Lotwise مفاتيح API؟",
      "es": "¿Lotwise necesita claves API?",
      "ru": "Нужны ли Lotwise API-ключи?",
      "pt": "O Lotwise precisa de chaves API?"
    },
    "a": {
      "en": "No. Lotwise runs in your browser without exchange API access. If you create keys elsewhere, use least privilege and avoid withdraw unless you understand the risk. See Learn stage 7.",
      "de": "Nein. Lotwise läuft im Browser ohne Exchange-API. Keys woanders: Least Privilege, kein Withdraw wenn unsicher. Siehe Lernen Stufe 7.",
      "tr": "Hayır. Lotwise tarayıcıda exchange API’siz çalışır. Başka yerde key: en az yetki, emin değilseniz withdraw açmayın. Öğren aşama 7.",
      "ar": "لا. Lotwise يعمل في المتصفح بلا وصول API للمنصة. إن أنشأت مفاتيح elsewhere فبأقل صلاحيات وتجنّب السحب إن لم تفهم المخاطر. انظر تعلّم المرحلة 7.",
      "es": "No. Lotwise corre en el navegador sin API del exchange. Si creas claves en otro sitio, mínimo privilegio y evita withdraw si no entiendes el riesgo. Ver Aprender etapa 7.",
      "ru": "Нет. Lotwise работает в браузере без API биржи. Ключи в другом месте — least privilege, без withdraw если не уверены. См. Обучение ступень 7.",
      "pt": "Não. Lotwise roda no navegador sem API da exchange. Se criar chaves noutro sítio, least privilege e evite withdraw se não entender o risco. Ver Aprender etapa 7."
    },
    "keywords": {
      "en": [
        "api",
        "api key",
        "keys"
      ],
      "de": [
        "api",
        "api-key",
        "schlüssel"
      ],
      "tr": [
        "api",
        "anahtar"
      ],
      "ar": [
        "api",
        "مفتاح"
      ],
      "es": [
        "api",
        "clave"
      ],
      "ru": [
        "api",
        "ключ"
      ],
      "pt": [
        "api",
        "chave"
      ]
    },
    "link": {
      "path": "/learn/7/#ch-7-3",
      "label": {
        "en": "Learn · API keys",
        "de": "Lernen · API-Keys",
        "tr": "Öğren · API",
        "ar": "تعلّم · API",
        "es": "Aprender · API",
        "ru": "Обучение · API",
        "pt": "Aprender · API"
      }
    }
  },
  {
    "id": "learn-buy-sell-refuse",
    "q": {
      "en": "Should I buy or sell this setup?",
      "de": "Soll ich dieses Setup kaufen oder verkaufen?",
      "tr": "Bu kurulumu almalı mı satmalı mıyım?",
      "ar": "هل أشتري أو أبيع هذا الإعداد؟",
      "es": "¿Debo comprar o vender este setup?",
      "ru": "Стоит ли покупать или продавать этот сетап?",
      "pt": "Devo comprar ou vender este setup?"
    },
    "a": {
      "en": "Lotwise does not give buy/sell recommendations or trading signals. Use Learn for concepts and Practice with a stop and fixed risk.",
      "de": "Lotwise gibt keine Kauf-/Verkaufsempfehlungen oder Trading-Signale. Nutzen Lernen für Konzepte und Üben mit Stop und festem Risiko.",
      "tr": "Lotwise al/sat tavsiyesi veya sinyal vermez. Kavramlar için Öğren; stop ve sabit riskle Pratik kullanın.",
      "ar": "Lotwise لا يعطي توصيات شراء/بيع أو إشارات. استخدم تعلّم للمفاهيم والتدريب بوقف ومخاطرة ثابتة.",
      "es": "Lotwise no da recomendaciones de compra/venta ni señales. Usa Aprender para conceptos y Práctica con stop y riesgo fijo.",
      "ru": "Lotwise не даёт рекомендаций купить/продать и не сигналы. Используйте Обучение для понятий и Практику со стопом и фиксированным риском.",
      "pt": "Lotwise não dá recomendações de compra/venda nem sinais. Use Aprender para conceitos e Prática com stop e risco fixo."
    },
    "keywords": {
      "en": [
        "buy",
        "sell",
        "should i buy",
        "entry signal"
      ],
      "de": [
        "kaufen",
        "verkaufen",
        "soll ich"
      ],
      "tr": [
        "almalı",
        "satmalı",
        "sinyal"
      ],
      "ar": [
        "أشتري",
        "أبيع"
      ],
      "es": [
        "comprar",
        "vender"
      ],
      "ru": [
        "купить",
        "продать"
      ],
      "pt": [
        "comprar",
        "vender"
      ]
    },
    "related": [
      "no-signals"
    ]
  }
];
