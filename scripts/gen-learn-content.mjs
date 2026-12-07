/**
 * One-shot helper data for Learn page translations (chapter chrome).
 * The HTML page embeds EN body; this writes src/i18n/learn.json pack used by inject.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(__dirname, "..", "src", "i18n", "learn.json");

const chapters = [
  {
    id: 1,
    en: {
      title: "Candles (OHLC)",
      lead: "Every candle shows Open, High, Low and Close for one period.",
      body: "The body is the range between Open and Close. Wicks (Docht) reach the High and Low. Green means Close > Open; red means Close < Open. Reading candles is the base for every later idea on this page.",
      takeaway: "OHLC is the raw data; body and wick are just how we draw it.",
      mistake: "Treating the wick as the close – decisions that need a break use the Close.",
      q: [
        { q: "When is a candle green?", a: ["Close > Open", "High > Low", "Open > Close"], c: 0, x: "Green means the period closed above its open." },
        { q: "What does the wick show?", a: ["Only volume", "Extreme High/Low beyond the body", "The average price"], c: 1, x: "Wicks mark the High and Low of the period." }
      ],
      longLbl: "Long candle",
      shortLbl: "Short candle"
    },
    de: {
      title: "Kerzen (OHLC)",
      lead: "Jede Kerze zeigt Open, High, Low und Close für eine Periode.",
      body: "Der Körper ist der Bereich zwischen Open und Close. Dochte (Wicks) reichen zum High und Low. Grün bedeutet Close > Open; rot bedeutet Close < Open. Kerzen lesen ist die Basis für alles Weitere auf dieser Seite.",
      takeaway: "OHLC sind die Rohdaten; Körper und Docht sind nur die Darstellung.",
      mistake: "Den Docht wie den Close behandeln – echte Breaks brauchen den Close.",
      q: [
        { q: "Wann ist eine Kerze grün?", a: ["Close > Open", "High > Low", "Open > Close"], c: 0, x: "Grün heißt: die Periode schloss über dem Open." },
        { q: "Was zeigt der Docht?", a: ["Nur Volumen", "Extremes High/Low außerhalb des Körpers", "Den Durchschnittspreis"], c: 1, x: "Dochte markieren High und Low der Periode." }
      ],
      longLbl: "Long-Kerze",
      shortLbl: "Short-Kerze"
    },
    tr: {
      title: "Mumlar (OHLC)",
      lead: "Her mum bir dönem için Open, High, Low ve Close gösterir.",
      body: "Gövde Open ile Close arasındadır. Fitiller (Wick) High ve Low’a uzanır. Yeşil Close > Open; kırmızı Close < Open demektir. Mum okumak bu sayfadaki her fikrin temelidir.",
      takeaway: "OHLC ham veridir; gövde ve fitil yalnızca çizimdir.",
      mistake: "Fitili kapanış sanmak – kırılımlar Close ile okunur.",
      q: [
        { q: "Mum ne zaman yeşildir?", a: ["Close > Open", "High > Low", "Open > Close"], c: 0, x: "Yeşil, dönemin açılışın üzerinde kapandığını gösterir." },
        { q: "Fitil neyi gösterir?", a: ["Sadece hacmi", "Gövde dışındaki High/Low uçlarını", "Ortalama fiyatı"], c: 1, x: "Fitiller dönemin High ve Low değerleridir." }
      ],
      longLbl: "Long mum",
      shortLbl: "Short mum"
    },
    ar: {
      title: "الشموع (OHLC)",
      lead: "كل شمعة تعرض Open وHigh وLow وClose لفترة واحدة.",
      body: "الجسم هو المدى بين Open وClose. الذيول (Wick) تصل إلى High وLow. الأخضر يعني Close > Open؛ والأحمر Close < Open. قراءة الشموع أساس كل فكرة لاحقة في هذه الصفحة.",
      takeaway: "OHLC هي البيانات الخام؛ الجسم والذيل مجرد رسم.",
      mistake: "معاملة الذيل كإغلاق – الكسور الحقيقية تعتمد على Close.",
      q: [
        { q: "متى تكون الشمعة خضراء؟", a: ["Close > Open", "High > Low", "Open > Close"], c: 0, x: "الأخضر يعني أن الفترة أغلقت فوق الافتتاح." },
        { q: "ماذا يُظهر الذيل؟", a: ["الحجم فقط", "أقصى High/Low خارج الجسم", "متوسط السعر"], c: 1, x: "الذيول تحدد High وLow للفترة." }
      ],
      longLbl: "شمعة Long",
      shortLbl: "شمعة Short"
    },
    es: {
      title: "Velas (OHLC)",
      lead: "Cada vela muestra Open, High, Low y Close de un periodo.",
      body: "El cuerpo es el rango entre Open y Close. Las mechas (Wick) llegan al High y al Low. Verde = Close > Open; rojo = Close < Open. Leer velas es la base de todo lo demás en esta página.",
      takeaway: "OHLC son los datos brutos; cuerpo y mecha solo los dibujan.",
      mistake: "Tratar la mecha como el cierre – los rupturas reales usan el Close.",
      q: [
        { q: "¿Cuándo es verde una vela?", a: ["Close > Open", "High > Low", "Open > Close"], c: 0, x: "Verde significa que el periodo cerró por encima de su apertura." },
        { q: "¿Qué muestra la mecha?", a: ["Solo volumen", "High/Low extremos fuera del cuerpo", "El precio medio"], c: 1, x: "Las mechas marcan el High y el Low del periodo." }
      ],
      longLbl: "Vela long",
      shortLbl: "Vela short"
    },
    ru: {
      title: "Свечи (OHLC)",
      lead: "Каждая свеча показывает Open, High, Low и Close за период.",
      body: "Тело — диапазон между Open и Close. Тени (Wick) доходят до High и Low. Зелёная: Close > Open; красная: Close < Open. Чтение свечей — основа всего остального на этой странице.",
      takeaway: "OHLC — сырые данные; тело и тень лишь способ рисования.",
      mistake: "Считать тень закрытием — для пробоя нужен Close.",
      q: [
        { q: "Когда свеча зелёная?", a: ["Close > Open", "High > Low", "Open > Close"], c: 0, x: "Зелёная значит: период закрылся выше открытия." },
        { q: "Что показывает тень?", a: ["Только объём", "Крайние High/Low за пределами тела", "Среднюю цену"], c: 1, x: "Тени отмечают High и Low периода." }
      ],
      longLbl: "Long-свеча",
      shortLbl: "Short-свеча"
    },
    pt: {
      title: "Candles (OHLC)",
      lead: "Cada candle mostra Open, High, Low e Close de um período.",
      body: "O corpo é o intervalo entre Open e Close. Os pavios (Wick) vão até High e Low. Verde = Close > Open; vermelho = Close < Open. Ler candles é a base de tudo nesta página.",
      takeaway: "OHLC são os dados brutos; corpo e pavio só desenham isso.",
      mistake: "Tratar o pavio como o fechamento – rompimentos reais usam o Close.",
      q: [
        { q: "Quando o candle é verde?", a: ["Close > Open", "High > Low", "Open > Close"], c: 0, x: "Verde significa que o período fechou acima da abertura." },
        { q: "O que o pavio mostra?", a: ["Só volume", "High/Low extremos além do corpo", "O preço médio"], c: 1, x: "Pavios marcam o High e o Low do período." }
      ],
      longLbl: "Candle long",
      shortLbl: "Candle short"
    }
  },
  {
    id: 2,
    en: {
      title: "Swing high & swing low",
      lead: "A swing marks a local extreme confirmed by neighbors.",
      body: "A swing high is a candle whose High is strictly higher than the Highs of the two candles to the left and the two to the right. A swing low uses Lows the same way. Until two bars close after the pivot, it is not confirmed.",
      takeaway: "Swings need 2 bars left and 2 right – no peeking at the future in Replay.",
      mistake: "Calling every zig-zag a swing without the 2/2 rule.",
      q: [
        { q: "How many candles left and right confirm a swing high?", a: ["1 and 1", "2 and 2", "3 and 3"], c: 1, x: "High must beat two left and two right." },
        { q: "Is a pivot confirmed on the pivot candle itself?", a: ["Yes", "No – needs two bars after", "Only on weekly charts"], c: 1, x: "Confirmation waits for two candles after the pivot." }
      ],
      longLbl: "Swing high",
      shortLbl: "Swing low"
    },
    de: {
      title: "Swing High & Swing Low",
      lead: "Ein Swing markiert ein lokales Extrem, bestätigt durch Nachbarn.",
      body: "Ein Swing High ist eine Kerze, deren High streng höher liegt als die Highs der zwei Kerzen links und der zwei rechts. Swing Low analog mit Lows. Bis zwei Kerzen nach dem Pivot geschlossen haben, ist er nicht bestätigt.",
      takeaway: "Swings brauchen 2 links und 2 rechts – im Replay keine Zukunft.",
      mistake: "Jeden Zacken ohne 2/2-Regel als Swing bezeichnen.",
      q: [
        { q: "Wie viele Kerzen links und rechts bestätigen ein Swing High?", a: ["1 und 1", "2 und 2", "3 und 3"], c: 1, x: "Das High muss zwei links und zwei rechts schlagen." },
        { q: "Ist ein Pivot auf der Pivot-Kerze selbst bestätigt?", a: ["Ja", "Nein – braucht zwei Kerzen danach", "Nur im Wochenchart"], c: 1, x: "Bestätigung wartet auf zwei Kerzen nach dem Pivot." }
      ],
      longLbl: "Swing High",
      shortLbl: "Swing Low"
    },
    tr: {
      title: "Swing high & swing low",
      lead: "Swing, komşularla doğrulanan yerel bir uçtur.",
      body: "Swing high, High’ı soldaki iki ve sağdaki iki mumun High’ından katı biçimde yüksek olan mumdur. Swing low aynı kuralı Low ile kullanır. Pivotdan sonra iki mum kapanmadan doğrulanmaz.",
      takeaway: "Swing için 2 sol + 2 sağ gerekir – Replay’de geleceğe bakılmaz.",
      mistake: "2/2 kuralı olmadan her zikzağı swing saymak.",
      q: [
        { q: "Swing high için solda ve sağda kaç mum gerekir?", a: ["1 ve 1", "2 ve 2", "3 ve 3"], c: 1, x: "High iki solu ve iki sağı geçmelidir." },
        { q: "Pivot kendi mumunda doğrulanır mı?", a: ["Evet", "Hayır – sonra iki mum gerekir", "Sadece haftalıkta"], c: 1, x: "Doğrulama pivotdan sonraki iki mumu bekler." }
      ],
      longLbl: "Swing high",
      shortLbl: "Swing low"
    },
    ar: {
      title: "Swing high و swing low",
      lead: "الـ Swing علامة على طرف محلي تؤكده الشموع المجاورة.",
      body: "Swing high شمعة Highها أعلى بصرامة من High شمعتين يسارًا وشمعتين يمينًا. Swing low بنفس القاعدة على Low. لا يُؤكد قبل إغلاق شمعتين بعد المحور.",
      takeaway: "الـ Swing يحتاج 2 يسار و2 يمين – بلا نظرة للمستقبل في Replay.",
      mistake: "تسمية كل تعرج Swing دون قاعدة 2/2.",
      q: [
        { q: "كم شمعة يسارًا ويمينًا لتأكيد Swing high؟", a: ["1 و1", "2 و2", "3 و3"], c: 1, x: "يجب أن يتجاوز High شمعتين يسارًا ويمينًا." },
        { q: "هل يُؤكد المحور على شمعته نفسها؟", a: ["نعم", "لا – يحتاج شمعتين بعده", "فقط على الأسبوعي"], c: 1, x: "التأكيد ينتظر شمعتين بعد المحور." }
      ],
      longLbl: "Swing high",
      shortLbl: "Swing low"
    },
    es: {
      title: "Swing high y swing low",
      lead: "Un swing marca un extremo local confirmado por vecinos.",
      body: "Un swing high es una vela cuyo High es estrictamente mayor que los Highs de las dos velas a la izquierda y las dos a la derecha. Un swing low usa Lows igual. Hasta que cierren dos velas después del pivote, no está confirmado.",
      takeaway: "Los swings necesitan 2 a cada lado – en Replay no mires el futuro.",
      mistake: "Llamar swing a cada zigzag sin la regla 2/2.",
      q: [
        { q: "¿Cuántas velas a cada lado confirman un swing high?", a: ["1 y 1", "2 y 2", "3 y 3"], c: 1, x: "El High debe superar dos a la izquierda y dos a la derecha." },
        { q: "¿El pivote se confirma en su propia vela?", a: ["Sí", "No – hacen falta dos velas después", "Solo en semanal"], c: 1, x: "La confirmación espera dos velas tras el pivote." }
      ],
      longLbl: "Swing high",
      shortLbl: "Swing low"
    },
    ru: {
      title: "Swing high и swing low",
      lead: "Swing — локальный экстремум, подтверждённый соседями.",
      body: "Swing high — свеча, чей High строго выше High двух свечей слева и двух справа. Swing low — то же для Low. Пока после пивота не закрылись две свечи, он не подтверждён.",
      takeaway: "Для swing нужны 2 слева и 2 справа — в Replay без будущего.",
      mistake: "Называть каждый зигзаг swing без правила 2/2.",
      q: [
        { q: "Сколько свечей слева и справа подтверждают swing high?", a: ["1 и 1", "2 и 2", "3 и 3"], c: 1, x: "High должен быть выше двух слева и двух справа." },
        { q: "Подтверждается ли пивот на своей свече?", a: ["Да", "Нет — нужны две свечи после", "Только на недельном"], c: 1, x: "Подтверждение ждёт две свечи после пивота." }
      ],
      longLbl: "Swing high",
      shortLbl: "Swing low"
    },
    pt: {
      title: "Swing high e swing low",
      lead: "Um swing marca um extremo local confirmado pelos vizinhos.",
      body: "Swing high é um candle cujo High é estritamente maior que os Highs dos dois candles à esquerda e dos dois à direita. Swing low usa Lows da mesma forma. Só se confirma depois de dois candles fecharem após o pivô.",
      takeaway: "Swings precisam de 2 de cada lado – no Replay sem olhar o futuro.",
      mistake: "Chamar todo zigue-zague de swing sem a regra 2/2.",
      q: [
        { q: "Quantos candles de cada lado confirmam um swing high?", a: ["1 e 1", "2 e 2", "3 e 3"], c: 1, x: "O High deve superar dois à esquerda e dois à direita." },
        { q: "O pivô se confirma no próprio candle?", a: ["Sim", "Não – precisa de dois candles depois", "Só no semanal"], c: 1, x: "A confirmação espera dois candles após o pivô." }
      ],
      longLbl: "Swing high",
      shortLbl: "Swing low"
    }
  }
];

// Remaining chapters 3–12 defined compactly per language keys below
const more = {
  3: {
    en: { title: "Market structure (HH/HL / LH/LL)", lead: "Structure describes the path of swings.", body: "Uptrend = higher highs (HH) and higher lows (HL). Downtrend = lower highs (LH) and lower lows (LL). Sideways = neither clean pattern. Labels always compare to the previous swing of the same type.", takeaway: "Name the last two highs and two lows before you talk about trend.", mistake: "Calling a trend from one higher high alone.", q: [{ q: "What is an uptrend here?", a: ["Only HH", "HH + HL", "LH + LL"], c: 1, x: "Uptrend needs both higher highs and higher lows." }, { q: "LH + LL means?", a: ["Uptrend", "Downtrend", "Always a breakout"], c: 1, x: "Lower highs and lower lows define a downtrend." }], longLbl: "Uptrend HH+HL", shortLbl: "Downtrend LH+LL" },
    de: { title: "Marktstruktur (HH/HL / LH/LL)", lead: "Struktur beschreibt den Pfad der Swings.", body: "Aufwärtstrend = höhere Highs (HH) und höhere Lows (HL). Abwärtstrend = tiefere Highs (LH) und tiefere Lows (LL). Seitwärts = keines von beiden. Labels vergleichen immer mit dem vorherigen Swing derselben Art.", takeaway: "Benenne die letzten zwei Highs und zwei Lows, bevor du von Trend sprichst.", mistake: "Einen Trend nur aus einem höheren High ableiten.", q: [{ q: "Was ist hier ein Aufwärtstrend?", a: ["Nur HH", "HH + HL", "LH + LL"], c: 1, x: "Aufwärtstrend braucht höhere Highs und höhere Lows." }, { q: "LH + LL bedeutet?", a: ["Aufwärtstrend", "Abwärtstrend", "Immer ein Breakout"], c: 1, x: "Tiefere Highs und Lows = Abwärtstrend." }], longLbl: "Aufwärtstrend HH+HL", shortLbl: "Abwärtstrend LH+LL" },
    tr: { title: "Piyasa yapısı (HH/HL / LH/LL)", lead: "Yapı, swing’lerin yolunu tanımlar.", body: "Yükseliş = HH + HL. Düşüş = LH + LL. Yatay = ikisi de yok. Etiketler her zaman aynı türdeki önceki swing ile karşılaştırır.", takeaway: "Trend demeden önce son iki high ve iki low’u adlandırın.", mistake: "Tek bir higher high ile trend ilan etmek.", q: [{ q: "Burada yükseliş nedir?", a: ["Sadece HH", "HH + HL", "LH + LL"], c: 1, x: "Yükseliş hem HH hem HL ister." }, { q: "LH + LL ne demek?", a: ["Yükseliş", "Düşüş", "Her zaman kırılım"], c: 1, x: "LH + LL düşüş trendidir." }], longLbl: "Yükseliş HH+HL", shortLbl: "Düşüş LH+LL" },
    ar: { title: "هيكل السوق (HH/HL / LH/LL)", lead: "الهيكل يصف مسار الـ Swings.", body: "الاتجاه الصاعد = HH + HL. الهابط = LH + LL. العرضي = لا هذا ولا ذاك. التسميات تقارن دائمًا مع الـ Swing السابق من نفس النوع.", takeaway: "سمِّ آخر قمتين وقاعين قبل الحديث عن الاتجاه.", mistake: "إعلان اتجاه من قمة أعلى واحدة فقط.", q: [{ q: "ما هو الاتجاه الصاعد هنا؟", a: ["HH فقط", "HH + HL", "LH + LL"], c: 1, x: "الصاعد يحتاج HH وHL معًا." }, { q: "ماذا يعني LH + LL؟", a: ["صاعد", "هابط", "كسر دائمًا"], c: 1, x: "LH + LL اتجاه هابط." }], longLbl: "صاعد HH+HL", shortLbl: "هابط LH+LL" },
    es: { title: "Estructura de mercado (HH/HL / LH/LL)", lead: "La estructura describe el camino de los swings.", body: "Alcista = HH + HL. Bajista = LH + LL. Lateral = ninguno. Las etiquetas siempre comparan con el swing anterior del mismo tipo.", takeaway: "Nombra los dos últimos highs y lows antes de hablar de tendencia.", mistake: "Declarar tendencia solo con un higher high.", q: [{ q: "¿Qué es alcista aquí?", a: ["Solo HH", "HH + HL", "LH + LL"], c: 1, x: "Alcista necesita HH y HL." }, { q: "¿LH + LL significa?", a: ["Alcista", "Bajista", "Siempre rupture"], c: 1, x: "LH + LL = tendencia bajista." }], longLbl: "Alcista HH+HL", shortLbl: "Bajista LH+LL" },
    ru: { title: "Структура рынка (HH/HL / LH/LL)", lead: "Структура описывает путь swing’ов.", body: "Восходящий = HH + HL. Нисходящий = LH + LL. Боковик = ни то ни другое. Метки всегда сравнивают с предыдущим swing того же типа.", takeaway: "Назови два последних high и low, прежде чем говорить о тренде.", mistake: "Объявлять тренд по одному higher high.", q: [{ q: "Что здесь восходящий тренд?", a: ["Только HH", "HH + HL", "LH + LL"], c: 1, x: "Нужны и HH, и HL." }, { q: "Что значит LH + LL?", a: ["Рост", "Падение", "Всегда пробой"], c: 1, x: "LH + LL — нисходящий тренд." }], longLbl: "Рост HH+HL", shortLbl: "Падение LH+LL" },
    pt: { title: "Estrutura de mercado (HH/HL / LH/LL)", lead: "A estrutura descreve o caminho dos swings.", body: "Alta = HH + HL. Baixa = LH + LL. Lateral = nenhum. Os rótulos sempre comparam com o swing anterior do mesmo tipo.", takeaway: "Nomeie os dois últimos highs e lows antes de falar de tendência.", mistake: "Chamar tendência só com um higher high.", q: [{ q: "O que é alta aqui?", a: ["Só HH", "HH + HL", "LH + LL"], c: 1, x: "Alta precisa de HH e HL." }, { q: "LH + LL significa?", a: ["Alta", "Baixa", "Sempre rompimento"], c: 1, x: "LH + LL = tendência de baixa." }], longLbl: "Alta HH+HL", shortLbl: "Baixa LH+LL" }
  },
  4: {
    en: { title: "BOS – Break of Structure", lead: "BOS means the trend continues – but only on a Close.", body: "In an uptrend, BOS is a candle Close beyond the last swing high. In a downtrend, Close beyond the last swing low. A wick alone through the level is NOT BOS. BOS says continuation of the current trend idea, not a trade signal.", takeaway: "Close beyond the last swing in trend direction = BOS.", mistake: "Treating a wick poke as BOS.", q: [{ q: "What confirms BOS?", a: ["Wick beyond the swing", "Close beyond the last swing", "Any touch of the level"], c: 1, x: "Only a Close beyond the swing counts." }, { q: "BOS means?", a: ["Guaranteed reversal", "Trend continuation idea", "Buy now"], c: 1, x: "BOS is continuation language – not a signal." }], longLbl: "BOS up (close)", shortLbl: "BOS down (close)" },
    de: { title: "BOS – Break of Structure", lead: "BOS heißt Trendfortsetzung – aber nur per Close.", body: "Im Aufwärtstrend ist BOS ein Kerzen-Close jenseits des letzten Swing High. Im Abwärtstrend Close jenseits des letzten Swing Low. Ein Docht allein ist KEIN BOS. BOS beschreibt Fortsetzung der Trendidee, kein Handelssignal.", takeaway: "Close jenseits des letzten Swings in Trendrichtung = BOS.", mistake: "Einen Docht-Stich als BOS werten.", q: [{ q: "Was bestätigt BOS?", a: ["Docht jenseits des Swings", "Close jenseits des letzten Swings", "Jede Berührung"], c: 1, x: "Nur ein Close jenseits zählt." }, { q: "BOS bedeutet?", a: ["Sichere Umkehr", "Idee der Trendfortsetzung", "Jetzt kaufen"], c: 1, x: "BOS ist Fortsetzungs-Sprache – kein Signal." }], longLbl: "BOS long (Close)", shortLbl: "BOS short (Close)" },
    tr: { title: "BOS – Break of Structure", lead: "BOS trendin devamı demektir – yalnızca Close ile.", body: "Yükselişte BOS, son swing high ötesinde kapanıştır. Düşüşte son swing low ötesinde Close. Fitil tek başına BOS değildir. BOS devam fikridir, işlem sinyali değil.", takeaway: "Trend yönünde son swing ötesinde Close = BOS.", mistake: "Fitil dokunuşunu BOS saymak.", q: [{ q: "BOS’u ne doğrular?", a: ["Swing ötesi fitil", "Son swing ötesi Close", "Seviyeye her dokunuş"], c: 1, x: "Yalnızca Close sayılır." }, { q: "BOS ne demek?", a: ["Kesin dönüş", "Trend devamı fikri", "Şimdi al"], c: 1, x: "BOS devam dilidir – sinyal değildir." }], longLbl: "BOS yukarı (close)", shortLbl: "BOS aşağı (close)" },
    ar: { title: "BOS – Break of Structure", lead: "BOS يعني استمرار الاتجاه – فقط عند الإغلاق.", body: "في الصاعد: BOS هو Close بعد آخر Swing high. في الهابط: Close بعد آخر Swing low. الذيل وحده ليس BOS. BOS يصف استمرار الفكرة لا إشارة تداول.", takeaway: "Close بعد آخر Swing باتجاه الاتجاه = BOS.", mistake: "اعتبار وخزة الذيل BOS.", q: [{ q: "ما الذي يؤكد BOS؟", a: ["ذيل يتجاوز الـ Swing", "Close بعد آخر Swing", "أي لمس للمستوى"], c: 1, x: "فقط الإغلاق بعد الـ Swing يُحسب." }, { q: "ماذا يعني BOS؟", a: ["انعكاس مضمون", "فكرة استمرار الاتجاه", "اشترِ الآن"], c: 1, x: "BOS لغة استمرار – ليست إشارة." }], longLbl: "BOS صاعد (close)", shortLbl: "BOS هابط (close)" },
    es: { title: "BOS – Break of Structure", lead: "BOS significa continuación de tendencia – solo con Close.", body: "En alcista, BOS es un Close más allá del último swing high. En bajista, Close más allá del último swing low. Una mecha sola NO es BOS. BOS habla de continuación, no es una señal.", takeaway: "Close más allá del último swing a favor = BOS.", mistake: "Tratar un toque de mecha como BOS.", q: [{ q: "¿Qué confirma el BOS?", a: ["Mecha más allá del swing", "Close más allá del último swing", "Cualquier toque"], c: 1, x: "Solo cuenta el Close más allá." }, { q: "¿BOS significa?", a: ["Reversión garantizada", "Idea de continuación", "Compra ya"], c: 1, x: "BOS es lenguaje de continuación – no una señal." }], longLbl: "BOS alcista (close)", shortLbl: "BOS bajista (close)" },
    ru: { title: "BOS – Break of Structure", lead: "BOS — продолжение тренда, но только по Close.", body: "В росте BOS — Close выше последнего swing high. В падении — Close ниже последнего swing low. Одна тень НЕ есть BOS. BOS описывает продолжение идеи, не сигнал.", takeaway: "Close за последним swing по тренду = BOS.", mistake: "Считать укол тени за BOS.", q: [{ q: "Что подтверждает BOS?", a: ["Тень за swing", "Close за последним swing", "Любое касание"], c: 1, x: "Считается только Close за уровнем." }, { q: "Что значит BOS?", a: ["Гарантированный разворот", "Идея продолжения тренда", "Покупай сейчас"], c: 1, x: "BOS — язык продолжения, не сигнал." }], longLbl: "BOS вверх (close)", shortLbl: "BOS вниз (close)" },
    pt: { title: "BOS – Break of Structure", lead: "BOS significa continuação da tendência – só no Close.", body: "Na alta, BOS é um Close além do último swing high. Na baixa, Close além do último swing low. Pavio sozinho NÃO é BOS. BOS fala de continuação, não é sinal.", takeaway: "Close além do último swing a favor = BOS.", mistake: "Tratar toque de pavio como BOS.", q: [{ q: "O que confirma o BOS?", a: ["Pavio além do swing", "Close além do último swing", "Qualquer toque"], c: 1, x: "Só o Close além conta." }, { q: "BOS significa?", a: ["Reversão garantida", "Ideia de continuação", "Compre agora"], c: 1, x: "BOS é linguagem de continuação – não sinal." }], longLbl: "BOS alta (close)", shortLbl: "BOS baixa (close)" }
  },
  5: {
    en: { title: "CHoCH – Change of Character", lead: "CHoCH is the first break against the trend.", body: "In an uptrend, CHoCH is the first Close below the last higher low (HL). In a downtrend, the first Close above the last lower high (LH). It is the first sign the trend MAY reverse – not confirmation and not a signal to enter.", takeaway: "First close against the protective swing = CHoCH.", mistake: "Trading CHoCH as if the new trend were already proven.", q: [{ q: "CHoCH in an uptrend is?", a: ["Close above last HH", "Close below last HL", "Any wick below HL"], c: 1, x: "First close under the last HL." }, { q: "Does CHoCH confirm the new trend?", a: ["Yes always", "No – only a first warning", "Only on 1m"], c: 1, x: "It may reverse – it is not confirmation." }], longLbl: "CHoCH up", shortLbl: "CHoCH down" },
    de: { title: "CHoCH – Change of Character", lead: "CHoCH ist der erste Bruch gegen den Trend.", body: "Im Aufwärtstrend ist CHoCH der erste Close unter dem letzten höheren Low (HL). Im Abwärtstrend der erste Close über dem letzten tieferen High (LH). Erstes Zeichen, dass der Trend sich UMKEHREN KANN – keine Bestätigung und kein Einstiegssignal.", takeaway: "Erster Close gegen den schützenden Swing = CHoCH.", mistake: "CHoCH handeln, als wäre der neue Trend schon bewiesen.", q: [{ q: "CHoCH im Aufwärtstrend ist?", a: ["Close über letztem HH", "Close unter letztem HL", "Jeder Docht unter HL"], c: 1, x: "Erster Close unter dem letzten HL." }, { q: "Bestätigt CHoCH den neuen Trend?", a: ["Ja immer", "Nein – nur erste Warnung", "Nur auf 1m"], c: 1, x: "Er kann umkehren – das ist keine Bestätigung." }], longLbl: "CHoCH long", shortLbl: "CHoCH short" },
    tr: { title: "CHoCH – Change of Character", lead: "CHoCH, trende karşı ilk kırılımdır.", body: "Yükselişte CHoCH, son HL altındaki ilk Close’tur. Düşüşte son LH üstündeki ilk Close. Trendin DÖNEBİLECEĞİNE dair ilk işarettir – onay ve giriş sinyali değildir.", takeaway: "Koruyucu swing’e karşı ilk close = CHoCH.", mistake: "CHoCH’u yeni trend kanıtlanmış gibi işlemlemek.", q: [{ q: "Yükselişte CHoCH nedir?", a: ["Son HH üstü Close", "Son HL altı Close", "HL altı her fitil"], c: 1, x: "Son HL altındaki ilk close." }, { q: "CHoCH yeni trendi onaylar mı?", a: ["Her zaman evet", "Hayır – yalnızca ilk uyarı", "Sadece 1m’de"], c: 1, x: "Dönebilir – onay değildir." }], longLbl: "CHoCH yukarı", shortLbl: "CHoCH aşağı" },
    ar: { title: "CHoCH – Change of Character", lead: "CHoCH هو أول كسر ضد الاتجاه.", body: "في الصاعد: أول Close تحت آخر HL. في الهابط: أول Close فوق آخر LH. أول علامة أن الاتجاه قد ينعكس – ليست تأكيدًا وليست إشارة دخول.", takeaway: "أول إغلاق ضد الـ Swing الواقي = CHoCH.", mistake: "التداول على CHoCH وكأن الاتجاه الجديد مؤكد.", q: [{ q: "CHoCH في الصاعد هو؟", a: ["Close فوق آخر HH", "Close تحت آخر HL", "أي ذيل تحت HL"], c: 1, x: "أول إغلاق تحت آخر HL." }, { q: "هل يؤكد CHoCH الاتجاه الجديد؟", a: ["نعم دائمًا", "لا – تحذير أول فقط", "فقط على 1m"], c: 1, x: "قد ينعكس – ليس تأكيدًا." }], longLbl: "CHoCH صاعد", shortLbl: "CHoCH هابط" },
    es: { title: "CHoCH – Change of Character", lead: "CHoCH es la primera ruptura contra la tendencia.", body: "En alcista, CHoCH es el primer Close bajo el último HL. En bajista, el primer Close sobre el último LH. Primera señal de que la tendencia PUEDE girar – no confirmación ni señal de entrada.", takeaway: "Primer close contra el swing protector = CHoCH.", mistake: "Operar el CHoCH como si la nueva tendencia ya estuviera probada.", q: [{ q: "¿CHoCH en alcista es?", a: ["Close sobre el último HH", "Close bajo el último HL", "Cualquier mecha bajo HL"], c: 1, x: "Primer close bajo el último HL." }, { q: "¿CHoCH confirma la nueva tendencia?", a: ["Sí siempre", "No – solo primera alerta", "Solo en 1m"], c: 1, x: "Puede girar – no es confirmación." }], longLbl: "CHoCH alcista", shortLbl: "CHoCH bajista" },
    ru: { title: "CHoCH – Change of Character", lead: "CHoCH — первый пробой против тренда.", body: "В росте CHoCH — первый Close ниже последнего HL. В падении — первый Close выше последнего LH. Первый признак, что тренд МОЖЕТ развернуться — не подтверждение и не сигнал входа.", takeaway: "Первый close против защитного swing = CHoCH.", mistake: "Торговать CHoCH так, будто новый тренд уже доказан.", q: [{ q: "CHoCH в росте — это?", a: ["Close выше последнего HH", "Close ниже последнего HL", "Любая тень ниже HL"], c: 1, x: "Первый close под последним HL." }, { q: "Подтверждает ли CHoCH новый тренд?", a: ["Да всегда", "Нет — лишь первое предупреждение", "Только на 1м"], c: 1, x: "Может развернуться — это не подтверждение." }], longLbl: "CHoCH вверх", shortLbl: "CHoCH вниз" },
    pt: { title: "CHoCH – Change of Character", lead: "CHoCH é o primeiro rompimento contra a tendência.", body: "Na alta, CHoCH é o primeiro Close abaixo do último HL. Na baixa, o primeiro Close acima do último LH. Primeiro sinal de que a tendência PODE inverter – não é confirmação nem sinal de entrada.", takeaway: "Primeiro close contra o swing protetor = CHoCH.", mistake: "Operar o CHoCH como se a nova tendência já estivesse provada.", q: [{ q: "CHoCH na alta é?", a: ["Close acima do último HH", "Close abaixo do último HL", "Qualquer pavio abaixo do HL"], c: 1, x: "Primeiro close abaixo do último HL." }, { q: "CHoCH confirma a nova tendência?", a: ["Sim sempre", "Não – só o primeiro aviso", "Só no 1m"], c: 1, x: "Pode inverter – não é confirmação." }], longLbl: "CHoCH alta", shortLbl: "CHoCH baixa" }
  }
};

// Chapters 6-12
Object.assign(more, {
  6: {
    en: { title: "Liquidity & Sweep", lead: "Stops cluster beyond equal highs/lows and obvious swings.", body: "Liquidity sits above equal highs / swing highs and below equal lows / swing lows. A Sweep is a wick beyond that pool that then closes back inside. Lesson: do not park your stop exactly on those obvious highs and lows.", takeaway: "Sweep = wick beyond liquidity, close back inside.", mistake: "Putting the stop exactly on equal highs/lows.", q: [{ q: "A Sweep is?", a: ["Close beyond and stay", "Wick beyond then close back inside", "Any BOS"], c: 1, x: "Wick takes liquidity; close returns inside." }, { q: "Where do stops often sit?", a: ["Mid-range only", "Beyond equal highs/lows and swings", "Only at VWAP"], c: 1, x: "Obvious highs/lows attract stops." }], longLbl: "Sweep low (long context)", shortLbl: "Sweep high (short context)" },
    de: { title: "Liquidität & Sweep", lead: "Stops sammeln sich jenseits gleicher Highs/Lows und klarer Swings.", body: "Liquidität liegt über Equal Highs / Swing Highs und unter Equal Lows / Swing Lows. Ein Sweep ist ein Docht darüber hinaus, der dann wieder innen schließt. Lehre: Stop nicht genau auf diese offensichtlichen Highs/Lows setzen.", takeaway: "Sweep = Docht jenseits der Liquidität, Close wieder innen.", mistake: "Stop genau auf Equal Highs/Lows legen.", q: [{ q: "Was ist ein Sweep?", a: ["Close hinaus und bleiben", "Docht hinaus, Close wieder innen", "Jeder BOS"], c: 1, x: "Docht nimmt Liquidität; Close kehrt zurück." }, { q: "Wo liegen Stops oft?", a: ["Nur in der Mitte", "Jenseits Equal Highs/Lows und Swings", "Nur am VWAP"], c: 1, x: "Offensichtliche Extreme ziehen Stops an." }], longLbl: "Sweep Low (Long-Kontext)", shortLbl: "Sweep High (Short-Kontext)" },
    tr: { title: "Likidite & Sweep", lead: "Stop’lar eşit high/low ve bariz swing’lerin ötesinde toplanır.", body: "Likidite equal high / swing high üstünde ve equal low / swing low altında durur. Sweep, o havuzun ötesine fitil atıp içeri kapanmaktır. Ders: stop’u tam o bariz high/low’lara koymayın.", takeaway: "Sweep = likidite ötesi fitil, içeri close.", mistake: "Stop’u tam equal high/low’a koymak.", q: [{ q: "Sweep nedir?", a: ["Öteye kapanıp kalmak", "Öteye fitil, içeri close", "Her BOS"], c: 1, x: "Fitil likiditeyi alır; close geri döner." }, { q: "Stop’lar sık nerede?", a: ["Sadece ortada", "Equal high/low ve swing ötesinde", "Sadece VWAP’te"], c: 1, x: "Bariz uçlar stop çeker." }], longLbl: "Sweep low (long bağlam)", shortLbl: "Sweep high (short bağlam)" },
    ar: { title: "السيولة و Sweep", lead: "الستوبات تتجمع خلف القمم/القيعان المتساوية والـ Swings الواضحة.", body: "السيولة فوق Equal highs / Swing highs وتحت Equal lows / Swing lows. الـ Sweep ذيل يتجاوز ثم يغلق داخلاً. الدرس: لا تضع الستوب تمامًا على تلك القمم/القيعان الواضحة.", takeaway: "Sweep = ذيل يتجاوز السيولة ثم إغلاق للداخل.", mistake: "وضع الستوب تمامًا على القمم/القيعان المتساوية.", q: [{ q: "ما هو Sweep؟", a: ["إغلاق للخارج والبقاء", "ذيل للخارج ثم إغلاق للداخل", "أي BOS"], c: 1, x: "الذيل يأخذ السيولة؛ الإغلاق يعود." }, { q: "أين تجلس الستوبات غالبًا؟", a: ["وسط المدى فقط", "خلف القمم/القيعان المتساوية والـ Swings", "عند VWAP فقط"], c: 1, x: "الأطراف الواضحة تجذب الستوبات." }], longLbl: "Sweep قاع (سياق long)", shortLbl: "Sweep قمة (سياق short)" },
    es: { title: "Liquidez y Sweep", lead: "Los stops se agrupan más allá de equal highs/lows y swings obvios.", body: "La liquidez está sobre equal highs / swing highs y bajo equal lows / swing lows. Un Sweep es una mecha más allá que luego cierra dentro. Lección: no pongas el stop exactamente en esos máximos/mínimos obvios.", takeaway: "Sweep = mecha más allá de la liquidez, close de vuelta dentro.", mistake: "Poner el stop justo en equal highs/lows.", q: [{ q: "¿Qué es un Sweep?", a: ["Close más allá y quedarse", "Mecha más allá y close dentro", "Cualquier BOS"], c: 1, x: "La mecha toma liquidez; el close vuelve." }, { q: "¿Dónde suelen estar los stops?", a: ["Solo a mitad de rango", "Más allá de equal highs/lows y swings", "Solo en VWAP"], c: 1, x: "Los extremos obvios atraen stops." }], longLbl: "Sweep low (contexto long)", shortLbl: "Sweep high (contexto short)" },
    ru: { title: "Ликвидность и Sweep", lead: "Стопы скапливаются за equal highs/lows и явными swing.", body: "Ликвидность выше equal highs / swing highs и ниже equal lows / swing lows. Sweep — тень за этот пул с закрытием обратно внутрь. Урок: не ставьте стоп ровно на эти очевидные экстремумы.", takeaway: "Sweep = тень за ликвидностью, close обратно внутрь.", mistake: "Ставить стоп ровно на equal highs/lows.", q: [{ q: "Что такое Sweep?", a: ["Close за уровнем и удержание", "Тень за уровнем и close внутрь", "Любой BOS"], c: 1, x: "Тень забирает ликвидность; close возвращается." }, { q: "Где часто стоят стопы?", a: ["Только в середине", "За equal highs/lows и swings", "Только у VWAP"], c: 1, x: "Очевидные экстремумы притягивают стопы." }], longLbl: "Sweep low (long-контекст)", shortLbl: "Sweep high (short-контекст)" },
    pt: { title: "Liquidez e Sweep", lead: "Stops se acumulam além de equal highs/lows e swings óbvios.", body: "Liquidez fica acima de equal highs / swing highs e abaixo de equal lows / swing lows. Sweep é um pavio além que depois fecha de volta por dentro. Lição: não coloque o stop exatamente nesses máximos/mínimos óbvios.", takeaway: "Sweep = pavio além da liquidez, close de volta para dentro.", mistake: "Colocar o stop exatamente em equal highs/lows.", q: [{ q: "O que é um Sweep?", a: ["Close além e ficar", "Pavio além e close por dentro", "Qualquer BOS"], c: 1, x: "O pavio toma liquidez; o close volta." }, { q: "Onde os stops costumam ficar?", a: ["Só no meio da faixa", "Além de equal highs/lows e swings", "Só no VWAP"], c: 1, x: "Extremos óbvios atraem stops." }], longLbl: "Sweep low (contexto long)", shortLbl: "Sweep high (contexto short)" }
  },
  7: {
    en: { title: "FVG – Fair Value Gap", lead: "A 3-candle imbalance left by an impulse.", body: "Bull FVG: High(c1) < Low(c3); zone from High(c1) to Low(c3). Bear FVG: Low(c1) > High(c3); zone from High(c3) to Low(c1). Candle 2 is the impulse. Price often retests or fills the gap; filled means the entire zone was traversed.", takeaway: "FVG is a 3-candle gap; filled = whole zone traded through.", mistake: "Calling every small space an FVG without the 3-candle rule.", q: [{ q: "Bull FVG needs?", a: ["High(c1) < Low(c3)", "Low(c1) > High(c3)", "Close = Open"], c: 0, x: "Gap between High of c1 and Low of c3." }, { q: "When is an FVG filled?", a: ["First touch of the zone", "Entire zone traversed", "Never"], c: 1, x: "Filled = the whole zone was traded through." }], longLbl: "Bull FVG", shortLbl: "Bear FVG" },
    de: { title: "FVG – Fair Value Gap", lead: "Ein 3-Kerzen-Imbalance nach einem Impuls.", body: "Bullisches FVG: High(c1) < Low(c3); Zone High(c1)→Low(c3). Bärisches FVG: Low(c1) > High(c3); Zone High(c3)→Low(c1). Kerze 2 ist der Impuls. Preis testet die Zone oft erneut oder füllt sie; gefüllt = gesamte Zone durchlaufen.", takeaway: "FVG ist eine 3-Kerzen-Lücke; gefüllt = ganze Zone gehandelt.", mistake: "Jeden kleinen Abstand ohne 3-Kerzen-Regel FVG nennen.", q: [{ q: "Bullisches FVG braucht?", a: ["High(c1) < Low(c3)", "Low(c1) > High(c3)", "Close = Open"], c: 0, x: "Lücke zwischen High(c1) und Low(c3)." }, { q: "Wann ist ein FVG gefüllt?", a: ["Erste Berührung", "Gesamte Zone durchlaufen", "Nie"], c: 1, x: "Gefüllt = die ganze Zone wurde durchhandelt." }], longLbl: "Bullisches FVG", shortLbl: "Bärisches FVG" },
    tr: { title: "FVG – Fair Value Gap", lead: "İmpulsün bıraktığı 3 mumluk dengesizlik.", body: "Bull FVG: High(c1) < Low(c3); bölge High(c1)→Low(c3). Bear FVG: Low(c1) > High(c3); bölge High(c3)→Low(c1). 2. mum impulstur. Fiyat sıkça retest eder veya doldurur; dolu = tüm bölge geçilmiştir.", takeaway: "FVG 3 mumluk boşluktur; dolu = tüm bölge işlem gördü.", mistake: "3 mum kuralı olmadan her boşluğa FVG demek.", q: [{ q: "Bull FVG için?", a: ["High(c1) < Low(c3)", "Low(c1) > High(c3)", "Close = Open"], c: 0, x: "c1 High ile c3 Low arasında boşluk." }, { q: "FVG ne zaman dolu?", a: ["İlk dokunuş", "Tüm bölge geçildi", "Asla"], c: 1, x: "Dolu = bütün bölge işlem gördü." }], longLbl: "Bull FVG", shortLbl: "Bear FVG" },
    ar: { title: "FVG – Fair Value Gap", lead: "فجوة عدم توازن من 3 شموع بعد اندفاعة.", body: "FVG صاعد: High(c1) < Low(c3)؛ المنطقة من High(c1) إلى Low(c3). هابط: Low(c1) > High(c3)؛ من High(c3) إلى Low(c1). الشمعة 2 هي الاندفاعة. السعر غالبًا يعيد اختبار المنطقة أو يملأها؛ ممتلئة = اجتياز المنطقة بالكامل.", takeaway: "FVG فجوة من 3 شموع؛ ممتلئة = اجتياز المنطقة كلها.", mistake: "تسمية كل فراغ صغير FVG دون قاعدة الثلاث شموع.", q: [{ q: "FVG الصاعد يحتاج؟", a: ["High(c1) < Low(c3)", "Low(c1) > High(c3)", "Close = Open"], c: 0, x: "فجوة بين High(c1) وLow(c3)." }, { q: "متى يُملأ FVG؟", a: ["أول لمس", "اجتياز المنطقة بالكامل", "أبدًا"], c: 1, x: "ممتلئ = تُداولت المنطقة كلها." }], longLbl: "FVG صاعد", shortLbl: "FVG هابط" },
    es: { title: "FVG – Fair Value Gap", lead: "Un desequilibrio de 3 velas tras un impulso.", body: "FVG alcista: High(c1) < Low(c3); zona High(c1)→Low(c3). Bajista: Low(c1) > High(c3); zona High(c3)→Low(c1). La vela 2 es el impulso. El precio suele retestear o llenar; lleno = se atravesó toda la zona.", takeaway: "FVG es un hueco de 3 velas; lleno = toda la zona negociada.", mistake: "Llamar FVG a cualquier hueco sin la regla de 3 velas.", q: [{ q: "¿FVG alcista necesita?", a: ["High(c1) < Low(c3)", "Low(c1) > High(c3)", "Close = Open"], c: 0, x: "Hueco entre High(c1) y Low(c3)." }, { q: "¿Cuándo está lleno un FVG?", a: ["Primer toque", "Toda la zona atravesada", "Nunca"], c: 1, x: "Lleno = se negoció toda la zona." }], longLbl: "FVG alcista", shortLbl: "FVG bajista" },
    ru: { title: "FVG – Fair Value Gap", lead: "3-свечной дисбаланс после импульса.", body: "Бычий FVG: High(c1) < Low(c3); зона High(c1)→Low(c3). Медвежий: Low(c1) > High(c3); зона High(c3)→Low(c1). Свеча 2 — импульс. Цена часто ретестит или заполняет; заполнено = вся зона пройдена.", takeaway: "FVG — 3-свечной гэп; заполнен = вся зона проторгована.", mistake: "Называть FVG любой промежуток без правила 3 свечей.", q: [{ q: "Бычий FVG требует?", a: ["High(c1) < Low(c3)", "Low(c1) > High(c3)", "Close = Open"], c: 0, x: "Разрыв между High(c1) и Low(c3)." }, { q: "Когда FVG заполнен?", a: ["Первое касание", "Вся зона пройдена", "Никогда"], c: 1, x: "Заполнен = проторгована вся зона." }], longLbl: "Бычий FVG", shortLbl: "Медвежий FVG" },
    pt: { title: "FVG – Fair Value Gap", lead: "Um desequilíbrio de 3 candles após um impulso.", body: "FVG de alta: High(c1) < Low(c3); zona High(c1)→Low(c3). De baixa: Low(c1) > High(c3); zona High(c3)→Low(c1). O candle 2 é o impulso. O preço costuma retestar ou preencher; preenchido = toda a zona foi atravessada.", takeaway: "FVG é um gap de 3 candles; preenchido = zona inteira negociada.", mistake: "Chamar FVG qualquer vão sem a regra de 3 candles.", q: [{ q: "FVG de alta precisa?", a: ["High(c1) < Low(c3)", "Low(c1) > High(c3)", "Close = Open"], c: 0, x: "Gap entre High(c1) e Low(c3)." }, { q: "Quando o FVG está preenchido?", a: ["Primeiro toque", "Zona inteira atravessada", "Nunca"], c: 1, x: "Preenchido = toda a zona foi negociada." }], longLbl: "FVG de alta", shortLbl: "FVG de baixa" }
  },
  8: {
    en: { title: "Order Block", lead: "Last opposite-color candle before a strong move that caused BOS.", body: "For a long context, the Order Block is often the last red candle before the impulse that made BOS. The zone is that candle’s High–Low. Same idea mirrored for short with the last green candle. It is a map of where orders may rest – not a buy/sell call.", takeaway: "OB = last opposite candle before the BOS impulse; zone = its range.", mistake: "Marking every candle before a move as an Order Block.", q: [{ q: "Long Order Block is often?", a: ["Last green before drop", "Last red before bullish BOS move", "The BOS candle itself"], c: 1, x: "Last opposite (red) before the strong up move that caused BOS." }, { q: "OB zone equals?", a: ["Only the close", "That candle’s High–Low", "Whole day range"], c: 1, x: "Zone = High to Low of that candle." }], longLbl: "Bullish OB (last red)", shortLbl: "Bearish OB (last green)" },
    de: { title: "Order Block", lead: "Letzte Gegenfarbe vor der starken Bewegung, die BOS auslöste.", body: "Im Long-Kontext ist der Order Block oft die letzte rote Kerze vor dem Impuls mit BOS. Die Zone ist High–Low dieser Kerze. Short spiegelbildlich mit der letzten grünen Kerze. Es kartiert mögliche Order-Zonen – kein Kauf-/Verkaufsruf.", takeaway: "OB = letzte Gegenkerze vor dem BOS-Impuls; Zone = ihre Spanne.", mistake: "Jede Kerze vor einer Bewegung als Order Block markieren.", q: [{ q: "Long-Order-Block oft?", a: ["Letzte grüne vor Drop", "Letzte rote vor bullischem BOS-Move", "Die BOS-Kerze selbst"], c: 1, x: "Letzte Gegenfarbe (rot) vor dem Aufwärtsimpuls mit BOS." }, { q: "OB-Zone ist?", a: ["Nur der Close", "High–Low dieser Kerze", "Ganze Tagesspanne"], c: 1, x: "Zone = High bis Low dieser Kerze." }], longLbl: "Bullischer OB (letzte rot)", shortLbl: "Bärischer OB (letzte grün)" },
    tr: { title: "Order Block", lead: "BOS yaratan güçlü hareketten önceki son zıt renk mum.", body: "Long bağlamında Order Block sıkça BOS’u yapan impulstan önceki son kırmızı mumdur. Bölge o mumun High–Low’udur. Short için son yeşil mumla aynası. Olası emir bölgesini haritalar – al/sat çağrısı değildir.", takeaway: "OB = BOS impulsundan önceki son zıt mum; bölge = aralığı.", mistake: "Hareket öncesi her mumu Order Block saymak.", q: [{ q: "Long Order Block sıkça?", a: ["Düşüş öncesi son yeşil", "Bull BOS öncesi son kırmızı", "BOS mumunun kendisi"], c: 1, x: "BOS’lu yükselişten önceki son zıt (kırmızı) mum." }, { q: "OB bölgesi?", a: ["Sadece close", "O mumun High–Low’u", "Tüm gün aralığı"], c: 1, x: "Bölge = o mumun High–Low’u." }], longLbl: "Bull OB (son kırmızı)", shortLbl: "Bear OB (son yeşil)" },
    ar: { title: "Order Block", lead: "آخر شمعة بلون معاكس قبل الحركة القوية التي سببت BOS.", body: "في سياق Long غالبًا يكون Order Block آخر شمعة حمراء قبل الاندفاعة التي أحدثت BOS. المنطقة = High–Low لتلك الشمعة. للـ Short بالمرآة مع آخر خضراء. يرسم أين قد تستقر الأوامر – وليس توصية شراء/بيع.", takeaway: "OB = آخر شمعة معاكسة قبل اندفاعة BOS؛ المنطقة = مداها.", mistake: "وسم كل شمعة قبل الحركة كـ Order Block.", q: [{ q: "Order Block للـ Long غالبًا؟", a: ["آخر خضراء قبل الهبوط", "آخر حمراء قبل حركة BOS الصاعدة", "شمعة BOS نفسها"], c: 1, x: "آخر لون معاكس (أحمر) قبل الاندفاعة الصاعدة." }, { q: "منطقة OB تساوي؟", a: ["الإغلاق فقط", "High–Low لتلك الشمعة", "مدى اليوم كله"], c: 1, x: "المنطقة = من High إلى Low." }], longLbl: "OB صاعد (آخر حمراء)", shortLbl: "OB هابط (آخر خضراء)" },
    es: { title: "Order Block", lead: "Última vela de color opuesto antes del movimiento fuerte que causó BOS.", body: "En contexto long, el Order Block suele ser la última vela roja antes del impulso con BOS. La zona es High–Low de esa vela. En short, la última verde. Mapea dónde pueden resting orders – no es una llamada de compra/venta.", takeaway: "OB = última vela opuesta antes del impulso BOS; zona = su rango.", mistake: "Marcar toda vela previa como Order Block.", q: [{ q: "¿Order Block long suele ser?", a: ["Última verde antes de caída", "Última roja antes del BOS alcista", "La propia vela BOS"], c: 1, x: "Última opuesta (roja) antes del impulso alcista con BOS." }, { q: "¿Zona OB igual a?", a: ["Solo el close", "High–Low de esa vela", "Rango del día"], c: 1, x: "Zona = High a Low de esa vela." }], longLbl: "OB alcista (última roja)", shortLbl: "OB bajista (última verde)" },
    ru: { title: "Order Block", lead: "Последняя свеча противоположного цвета перед сильным ходом, давшим BOS.", body: "В long-контексте Order Block часто — последняя красная свеча перед импульсом с BOS. Зона — High–Low этой свечи. Для short — зеркально последняя зелёная. Это карта возможной зоны ордеров — не призыв купить/продать.", takeaway: "OB = последняя противоположная свеча перед импульсом BOS; зона = её диапазон.", mistake: "Помечать каждую свечу перед ходом как Order Block.", q: [{ q: "Long Order Block часто?", a: ["Последняя зелёная перед падением", "Последняя красная перед бычьим BOS", "Сама свеча BOS"], c: 1, x: "Последняя противоположная (красная) перед импульсом вверх с BOS." }, { q: "Зона OB равна?", a: ["Только close", "High–Low этой свечи", "Диапазону дня"], c: 1, x: "Зона = High–Low этой свечи." }], longLbl: "Бычий OB (последняя красная)", shortLbl: "Медвежий OB (последняя зелёная)" },
    pt: { title: "Order Block", lead: "Último candle de cor oposta antes do movimento forte que causou BOS.", body: "No contexto long, o Order Block costuma ser o último candle vermelho antes do impulso com BOS. A zona é High–Low desse candle. No short, o último verde. Mapeia onde ordens podem descansar – não é chamada de compra/venda.", takeaway: "OB = último candle oposto antes do impulso BOS; zona = sua faixa.", mistake: "Marcar todo candle prévio como Order Block.", q: [{ q: "Order Block long costuma ser?", a: ["Último verde antes da queda", "Último vermelho antes do BOS de alta", "O próprio candle BOS"], c: 1, x: "Último oposto (vermelho) antes do impulso de alta com BOS." }, { q: "Zona OB igual a?", a: ["Só o close", "High–Low desse candle", "Faixa do dia"], c: 1, x: "Zona = High a Low desse candle." }], longLbl: "OB de alta (último vermelho)", shortLbl: "OB de baixa (último verde)" }
  },
  9: {
    en: { title: "Retest", lead: "Price returns to a broken level or zone after the break.", body: "After BOS, an FVG, or an Order Block break, price often comes back to test that area. A retest is that return – it does not guarantee a bounce. Practice seeing retests in Replay with the overlay on.", takeaway: "Retest = return to the broken level/zone after the break.", mistake: "Assuming every retest must reverse from the first touch.", q: [{ q: "A retest happens?", a: ["Before any break", "After a level/zone breaks, price returns", "Only on Mondays"], c: 1, x: "Return after the break." }, { q: "Does a retest guarantee a bounce?", a: ["Yes", "No", "Only if green"], c: 1, x: "It often fails – study it, don’t assume." }], longLbl: "Retest after bullish break", shortLbl: "Retest after bearish break" },
    de: { title: "Retest", lead: "Preis kehrt nach dem Bruch zu Level oder Zone zurück.", body: "Nach BOS, FVG oder Order-Block-Bruch kommt der Preis oft zurück und testet die Zone. Retest ist diese Rückkehr – sie garantiert keinen Bounce. Übe Retests im Replay mit Overlay.", takeaway: "Retest = Rückkehr zum gebrochenen Level/zur Zone nach dem Bruch.", mistake: "Annehmen, jeder Retest muss beim ersten Touch drehen.", q: [{ q: "Wann passiert ein Retest?", a: ["Vor jedem Bruch", "Nach dem Bruch kehrt der Preis zurück", "Nur montags"], c: 1, x: "Rückkehr nach dem Bruch." }, { q: "Garantiert ein Retest einen Bounce?", a: ["Ja", "Nein", "Nur wenn grün"], c: 1, x: "Er scheitert oft – studieren, nicht annehmen." }], longLbl: "Retest nach bullischem Bruch", shortLbl: "Retest nach bärischem Bruch" },
    tr: { title: "Retest", lead: "Kırılımdan sonra fiyat kırılan seviye/bölgeye döner.", body: "BOS, FVG veya Order Block kırılımından sonra fiyat sıkça geri gelip test eder. Retest bu dönüştür – sıçrama garantisi değildir. Overlay açık Replay’de pratik yapın.", takeaway: "Retest = kırılımdan sonra kırılan seviye/bölgeye dönüş.", mistake: "Her retestin ilk dokunuşta döneceğini sanmak.", q: [{ q: "Retest ne zaman?", a: ["Her kırılımdan önce", "Kırılımdan sonra fiyat döner", "Sadece pazartesi"], c: 1, x: "Kırılımdan sonra dönüş." }, { q: "Retest sıçrama garantiler mi?", a: ["Evet", "Hayır", "Sadece yeşilse"], c: 1, x: "Sık başarısız olur – varsaymayın." }], longLbl: "Bull kırılım sonrası retest", shortLbl: "Bear kırılım sonrası retest" },
    ar: { title: "Retest", lead: "يعود السعر إلى مستوى أو منطقة مكسورة بعد الكسر.", body: "بعد BOS أو FVG أو كسر Order Block يعود السعر غالبًا لاختبار المنطقة. الـ Retest هو هذا العودة – بلا ضمان ارتداد. تمرّن في Replay مع تفعيل الطبقة.", takeaway: "Retest = العودة إلى المستوى/المنطقة بعد الكسر.", mistake: "افتراض أن كل Retest ينعكس من أول لمسة.", q: [{ q: "متى يحدث Retest؟", a: ["قبل أي كسر", "بعد الكسر يعود السعر", "يوم الاثنين فقط"], c: 1, x: "عودة بعد الكسر." }, { q: "هل يضمن Retest الارتداد؟", a: ["نعم", "لا", "فقط إن كان أخضر"], c: 1, x: "يفشل كثيرًا – ادرسه ولا تفترض." }], longLbl: "Retest بعد كسر صاعد", shortLbl: "Retest بعد كسر هابط" },
    es: { title: "Retest", lead: "El precio vuelve al nivel o zona rotos tras la ruptura.", body: "Tras BOS, FVG u Order Block, el precio suele volver a testear. El retest es ese regreso – no garantiza rebote. Practícalo en Replay con el overlay.", takeaway: "Retest = vuelta al nivel/zona rotos tras la ruptura.", mistake: "Asumir que todo retest gira en el primer toque.", q: [{ q: "¿Cuándo ocurre un retest?", a: ["Antes de cualquier ruptura", "Tras romper, el precio vuelve", "Solo los lunes"], c: 1, x: "Vuelta después de la ruptura." }, { q: "¿El retest garantiza rebote?", a: ["Sí", "No", "Solo si es verde"], c: 1, x: "A menudo falla – estudia, no asumas." }], longLbl: "Retest tras ruptura alcista", shortLbl: "Retest tras ruptura bajista" },
    ru: { title: "Retest", lead: "Цена возвращается к пробитому уровню/зоне после пробоя.", body: "После BOS, FVG или пробоя Order Block цена часто возвращается тестировать зону. Retest — этот возврат; отскок не гарантирован. Практикуйте в Replay с оверлеем.", takeaway: "Retest = возврат к пробитому уровню/зоне после пробоя.", mistake: "Считать, что каждый retest развернётся с первого касания.", q: [{ q: "Когда бывает retest?", a: ["До любого пробоя", "После пробоя цена возвращается", "Только по понедельникам"], c: 1, x: "Возврат после пробоя." }, { q: "Гарантирует ли retest отскок?", a: ["Да", "Нет", "Только если зелёная"], c: 1, x: "Часто не срабатывает — изучайте, не предполагайте." }], longLbl: "Retest после бычьего пробоя", shortLbl: "Retest после медвежьего пробоя" },
    pt: { title: "Retest", lead: "O preço volta ao nível ou zona rompidos após o rompimento.", body: "Após BOS, FVG ou Order Block, o preço costuma voltar a testar. Retest é essa volta – não garante bounce. Pratique no Replay com o overlay.", takeaway: "Retest = retorno ao nível/zona rompidos após o rompimento.", mistake: "Assumir que todo retest vira no primeiro toque.", q: [{ q: "Quando ocorre um retest?", a: ["Antes de qualquer rompimento", "Após romper, o preço volta", "Só às segundas"], c: 1, x: "Volta depois do rompimento." }, { q: "Retest garante bounce?", a: ["Sim", "Não", "Só se for verde"], c: 1, x: "Muitas vezes falha – estude, não assuma." }], longLbl: "Retest após rompimento de alta", shortLbl: "Retest após rompimento de baixa" }
  },
  10: {
    en: { title: "Premium & Discount", lead: "In a swing-low → swing-high range, above 50% is Premium, below is Discount.", body: "Measure from the swing low to the swing high of the active leg. Prices above the midpoint sit in Premium; below in Discount. This is a relative map inside that range – not a forecast of direction.", takeaway: ">50% of the swing range = Premium; <50% = Discount.", mistake: "Using Premium/Discount of an old range after structure has clearly changed.", q: [{ q: "Above 50% of swing-low→high is?", a: ["Discount", "Premium", "Liquidity"], c: 1, x: "Above midpoint = Premium." }, { q: "Is Premium a buy signal?", a: ["Yes", "No – relative location only", "Only with FVG"], c: 1, x: "It maps location in the range, not a signal." }], longLbl: "Discount (long context map)", shortLbl: "Premium (short context map)" },
    de: { title: "Premium & Discount", lead: "In der Spanne Swing-Low→Swing-High: über 50 % Premium, darunter Discount.", body: "Miss vom Swing Low zum Swing High der aktiven Bewegung. Über der Mitte = Premium; darunter = Discount. Relative Karte in dieser Spanne – keine Richtungsprognose.", takeaway: ">50 % der Swing-Spanne = Premium; <50 % = Discount.", mistake: "Premium/Discount einer alten Spanne nutzen, obwohl die Struktur klar gewechselt hat.", q: [{ q: "Über 50 % der Spanne ist?", a: ["Discount", "Premium", "Liquidität"], c: 1, x: "Über der Mitte = Premium." }, { q: "Ist Premium ein Kaufsignal?", a: ["Ja", "Nein – nur relative Lage", "Nur mit FVG"], c: 1, x: "Es kartiert die Lage, kein Signal." }], longLbl: "Discount (Long-Karte)", shortLbl: "Premium (Short-Karte)" },
    tr: { title: "Premium & Discount", lead: "Swing-low→swing-high aralığında %50 üstü Premium, altı Discount.", body: "Aktif bacağın swing low’undan swing high’ına ölçün. Ortann üstü Premium; altı Discount. Bu aralıkta göreli bir harita – yön tahmini değil.", takeaway: "Swing aralığının >%50’si = Premium; <%50 = Discount.", mistake: "Yapı net değişmişken eski aralığın Premium/Discount’unu kullanmak.", q: [{ q: "%50 üstü nedir?", a: ["Discount", "Premium", "Likidite"], c: 1, x: "Orta üstü = Premium." }, { q: "Premium alım sinyali mi?", a: ["Evet", "Hayır – yalnızca göreli konum", "Sadece FVG ile"], c: 1, x: "Konum haritası, sinyal değil." }], longLbl: "Discount (long haritası)", shortLbl: "Premium (short haritası)" },
    ar: { title: "Premium و Discount", lead: "في مدى من Swing-low إلى Swing-high: فوق 50٪ Premium وتحته Discount.", body: "قِس من Swing low إلى Swing high للساق النشطة. فوق المنتصف Premium؛ وتحته Discount. خريطة نسبية داخل المدى – وليست توقع اتجاه.", takeaway: ">50٪ من مدى الـ Swing = Premium؛ <50٪ = Discount.", mistake: "استخدام Premium/Discount لمدى قديم بعد تغيّر الهيكل بوضوح.", q: [{ q: "فوق 50٪ من المدى هو؟", a: ["Discount", "Premium", "سيولة"], c: 1, x: "فوق المنتصف = Premium." }, { q: "هل Premium إشارة شراء؟", a: ["نعم", "لا – موقع نسبي فقط", "فقط مع FVG"], c: 1, x: "يرسم الموقع لا الإشارة." }], longLbl: "Discount (خريطة long)", shortLbl: "Premium (خريطة short)" },
    es: { title: "Premium y Discount", lead: "En el rango swing-low→swing-high, >50% es Premium y <50% Discount.", body: "Mide del swing low al swing high de la pierna activa. Por encima del punto medio = Premium; debajo = Discount. Mapa relativo en ese rango – no es un pronóstico.", takeaway: ">50% del rango swing = Premium; <50% = Discount.", mistake: "Usar Premium/Discount de un rango viejo tras un cambio claro de estructura.", q: [{ q: "¿Por encima del 50% es?", a: ["Discount", "Premium", "Liquidez"], c: 1, x: "Sobre el punto medio = Premium." }, { q: "¿Premium es señal de compra?", a: ["Sí", "No – solo ubicación relativa", "Solo con FVG"], c: 1, x: "Mapea ubicación, no es señal." }], longLbl: "Discount (mapa long)", shortLbl: "Premium (mapa short)" },
    ru: { title: "Premium и Discount", lead: "В диапазоне swing-low→swing-high выше 50% — Premium, ниже — Discount.", body: "Измерьте от swing low до swing high активной ноги. Выше середины — Premium; ниже — Discount. Относительная карта внутри диапазона — не прогноз направления.", takeaway: ">50% диапазона swing = Premium; <50% = Discount.", mistake: "Брать Premium/Discount старого диапазона после явной смены структуры.", q: [{ q: "Выше 50% диапазона — это?", a: ["Discount", "Premium", "Ликвидность"], c: 1, x: "Выше середины = Premium." }, { q: "Premium — сигнал на покупку?", a: ["Да", "Нет — только относительное положение", "Только с FVG"], c: 1, x: "Это карта положения, не сигнал." }], longLbl: "Discount (карта long)", shortLbl: "Premium (карта short)" },
    pt: { title: "Premium e Discount", lead: "No intervalo swing-low→swing-high, acima de 50% é Premium; abaixo, Discount.", body: "Meça do swing low ao swing high da perna ativa. Acima do meio = Premium; abaixo = Discount. Mapa relativo nesse intervalo – não é previsão de direção.", takeaway: ">50% do intervalo swing = Premium; <50% = Discount.", mistake: "Usar Premium/Discount de um intervalo antigo após mudança clara de estrutura.", q: [{ q: "Acima de 50% é?", a: ["Discount", "Premium", "Liquidez"], c: 1, x: "Acima do meio = Premium." }, { q: "Premium é sinal de compra?", a: ["Sim", "Não – só localização relativa", "Só com FVG"], c: 1, x: "Mapeia localização, não é sinal." }], longLbl: "Discount (mapa long)", shortLbl: "Premium (mapa short)" }
  },
  11: {
    en: { title: "Combined flow (study path)", lead: "A common study sequence – it often fails; never a signal.", body: "Long study path: Sweep of lows → CHoCH up → Retest of FVG/Order Block → place a stop under the sweep low → size the position with the calculator. Short is the mirror: Sweep highs → CHoCH down → retest → stop above the sweep high. This flow frequently fails; use it only to practice process.", takeaway: "Study the sequence in Replay; size risk in the calculator – no signals.", mistake: "Treating the combined flow as a guaranteed setup.", q: [{ q: "Where does the long study stop sit in this flow?", a: ["Above the sweep high", "Under the sweep low", "At mid-range"], c: 1, x: "Under the swept low – still practice, not advice." }, { q: "Is this flow a buy recommendation?", a: ["Yes", "No – learning path that often fails", "Only on BTC"], c: 1, x: "It is for study; Lotwise gives no signals." }], longLbl: "Long study path", shortLbl: "Short study path" },
    de: { title: "Kombinierter Ablauf (Lernpfad)", lead: "Eine übliche Lernsequenz – scheitert oft; nie ein Signal.", body: "Long-Lernpfad: Sweep der Lows → CHoCH nach oben → Retest von FVG/Order Block → Stop unter dem Sweep-Low → Größe mit dem Rechner. Short ist das Spiegelbild. Dieser Ablauf scheitert häufig; nur Prozess üben.", takeaway: "Sequenz im Replay studieren; Risiko im Rechner – keine Signale.", mistake: "Den kombinierten Ablauf als garantiertes Setup behandeln.", q: [{ q: "Wo sitzt der Long-Übungsstop in diesem Ablauf?", a: ["Über dem Sweep-High", "Unter dem Sweep-Low", "In der Mitte"], c: 1, x: "Unter dem gesweepten Low – Übung, kein Rat." }, { q: "Ist das eine Kaufempfehlung?", a: ["Ja", "Nein – Lernpfad, der oft scheitert", "Nur bei BTC"], c: 1, x: "Nur zum Lernen; Lotwise gibt keine Signale." }], longLbl: "Long-Lernpfad", shortLbl: "Short-Lernpfad" },
    tr: { title: "Birleşik akış (öğrenme yolu)", lead: "Yaygın bir çalışma sırası – sık başarısız olur; asla sinyal değil.", body: "Long çalışma yolu: Low sweep → CHoCH yukarı → FVG/OB retest → stop sweep low altında → büyüklük hesaplayıcıda. Short aynasıdır. Bu akış sık başarısız olur; yalnızca süreç pratiği için.", takeaway: "Sırayı Replay’de çalışın; riski hesaplayıcıda – sinyal yok.", mistake: "Birleşik akışı garantili kurulum sanmak.", q: [{ q: "Bu akışta long çalışma stop’u nerede?", a: ["Sweep high üstünde", "Sweep low altında", "Ortalarda"], c: 1, x: "Süpürülen low altında – pratik, tavsiye değil." }, { q: "Bu bir alım önerisi mi?", a: ["Evet", "Hayır – sık başarısız öğrenme yolu", "Sadece BTC’de"], c: 1, x: "Öğrenme içindir; Lotwise sinyal vermez." }], longLbl: "Long öğrenme yolu", shortLbl: "Short öğrenme yolu" },
    ar: { title: "المسار المجمّع (للتعلّم)", lead: "تسلسل دراسة شائع – يفشل كثيرًا؛ وليس إشارة أبدًا.", body: "مسار Long للدراسة: Sweep للقيعان → CHoCH صاعد → Retest لـ FVG/Order Block → ستوب تحت قاع الـ Sweep → الحجم بالحاسبة. Short بالمرآة. هذا المسار يفشل كثيرًا؛ للتدرّب على العملية فقط.", takeaway: "ادرس التسلسل في Replay؛ احسب المخاطرة في الحاسبة – بلا إشارات.", mistake: "معاملة المسار المجمّع كإعداد مضمون.", q: [{ q: "أين يوضع ستوب دراسة Long هنا؟", a: ["فوق قمة الـ Sweep", "تحت قاع الـ Sweep", "في المنتصف"], c: 1, x: "تحت القاع الممسوح – تمرين لا نصيحة." }, { q: "هل هذا توصية شراء؟", a: ["نعم", "لا – مسار تعلّم يفشل كثيرًا", "فقط على BTC"], c: 1, x: "للتعلّم؛ Lotwise لا يعطي إشارات." }], longLbl: "مسار دراسة Long", shortLbl: "مسار دراسة Short" },
    es: { title: "Flujo combinado (ruta de estudio)", lead: "Una secuencia habitual de estudio – suele fallar; nunca es una señal.", body: "Ruta long de estudio: Sweep de mínimos → CHoCH alcista → Retest de FVG/OB → stop bajo el sweep low → tamaño con la calculadora. Short es el espejo. Este flujo falla a menudo; solo para practicar proceso.", takeaway: "Estudia la secuencia en Replay; dimensiona en la calculadora – sin señales.", mistake: "Tratar el flujo combinado como setup garantizado.", q: [{ q: "¿Dónde va el stop de estudio long?", a: ["Sobre el sweep high", "Bajo el sweep low", "A mitad de rango"], c: 1, x: "Bajo el mínimo barrido – práctica, no consejo." }, { q: "¿Es una recomendación de compra?", a: ["Sí", "No – ruta de estudio que suele fallar", "Solo en BTC"], c: 1, x: "Es para aprender; Lotwise no da señales." }], longLbl: "Ruta de estudio long", shortLbl: "Ruta de estudio short" },
    ru: { title: "Комбинированный поток (учебный путь)", lead: "Обычная учебная последовательность – часто не срабатывает; никогда не сигнал.", body: "Long-учёба: Sweep минимумов → CHoCH вверх → Retest FVG/OB → стоп под sweep low → размер в калькуляторе. Short — зеркало. Этот поток часто ломается; только практика процесса.", takeaway: "Изучайте последовательность в Replay; риск в калькуляторе – без сигналов.", mistake: "Считать комбинированный поток гарантированной сетапом.", q: [{ q: "Где учебный long-стоп в этом потоке?", a: ["Над sweep high", "Под sweep low", "В середине"], c: 1, x: "Под снятым минимумом — практика, не совет." }, { q: "Это рекомендация покупать?", a: ["Да", "Нет — учебный путь, который часто ломается", "Только по BTC"], c: 1, x: "Для учёбы; Lotwise не даёт сигналов." }], longLbl: "Учебный путь long", shortLbl: "Учебный путь short" },
    pt: { title: "Fluxo combinado (caminho de estudo)", lead: "Uma sequência comum de estudo – costuma falhar; nunca é sinal.", body: "Caminho long de estudo: Sweep de mínimas → CHoCH de alta → Retest de FVG/OB → stop sob o sweep low → tamanho na calculadora. Short é o espelho. Esse fluxo falha com frequência; só para praticar processo.", takeaway: "Estude a sequência no Replay; dimensione na calculadora – sem sinais.", mistake: "Tratar o fluxo combinado como setup garantido.", q: [{ q: "Onde fica o stop de estudo long?", a: ["Acima do sweep high", "Abaixo do sweep low", "No meio da faixa"], c: 1, x: "Sob a mínima varrida – prática, não conselho." }, { q: "Isso é recomendação de compra?", a: ["Sim", "Não – caminho de estudo que costuma falhar", "Só no BTC"], c: 1, x: "É para aprender; Lotwise não dá sinais." }], longLbl: "Caminho de estudo long", shortLbl: "Caminho de estudo short" }
  },
  12: {
    en: { title: "Glossary A–Z", lead: "Short definitions matching this Learn track.", body: "Use this list as a quick lookup. Terms stay in English; explanations follow the binding definitions on this page.", takeaway: "When unsure, jump back to the chapter that defines the term.", mistake: "Mixing social-media slang that conflicts with these definitions.", q: [{ q: "ATH means?", a: ["Average trade hedge", "All-time high", "After the hour"], c: 1, x: "All-time high – the highest price in the available history." }, { q: "Imbalance here refers mainly to?", a: ["Account leverage", "An FVG-style gap / inefficiency", "Exchange downtime"], c: 1, x: "Often the fair-value gap left by an impulse." }], longLbl: "", shortLbl: "" },
    de: { title: "Glossar A–Z", lead: "Kurze Definitionen passend zu diesem Learn-Track.", body: "Nutze die Liste als Schnellnachschlag. Fachbegriffe bleiben Englisch; Erklärungen folgen den verbindlichen Definitionen dieser Seite.", takeaway: "Im Zweifel zurück zum Kapitel, das den Begriff definiert.", mistake: "Social-Media-Slang mischen, der diesen Definitionen widerspricht.", q: [{ q: "ATH bedeutet?", a: ["Average trade hedge", "All-time high", "After the hour"], c: 1, x: "All-time high – höchstes Preisniveau der verfügbaren Historie." }, { q: "Imbalance meint hier vor allem?", a: ["Kontohebel", "FVG-artige Lücke / Ineffizienz", "Börsenausfall"], c: 1, x: "Oft die Fair-Value-Gap nach einem Impuls." }], longLbl: "", shortLbl: "" },
    tr: { title: "Sözlük A–Z", lead: "Bu Learn yoluna uyan kısa tanımlar.", body: "Hızlı başvuru listesi. Terimler İngilizce kalır; açıklamalar bu sayfadaki bağlayıcı tanımları izler.", takeaway: "Emin değilseniz terimi tanımlayan bölüme dönün.", mistake: "Bu tanımlarla çelişen sosyal medya jargonunu karıştırmak.", q: [{ q: "ATH ne demek?", a: ["Average trade hedge", "All-time high", "After the hour"], c: 1, x: "All-time high – mevcut geçmişteki en yüksek fiyat." }, { q: "Imbalance burada özellikle?", a: ["Hesap kaldıracı", "FVG tarzı boşluk / verimsizlik", "Borsa kesintisi"], c: 1, x: "Sıkça impulsün bıraktığı fair value gap." }], longLbl: "", shortLbl: "" },
    ar: { title: "قاموس A–Z", lead: "تعريفات قصيرة مطابقة لمسار التعلّم هذا.", body: "استخدم القائمة للرجوع السريع. المصطلحات تبقى بالإنجليزية؛ والشروح تتبع التعريفات الملزمة في هذه الصفحة.", takeaway: "عند الشك ارجع إلى الفصل الذي يعرّف المصطلح.", mistake: "خلط مصطلحات وسائل التواصل التي تتعارض مع هذه التعريفات.", q: [{ q: "ماذا يعني ATH؟", a: ["Average trade hedge", "All-time high", "After the hour"], c: 1, x: "All-time high – أعلى سعر في التاريخ المتاح." }, { q: "Imbalance هنا يشير أساسًا إلى؟", a: ["رافعة الحساب", "فجوة بأسلوب FVG / عدم كفاءة", "توقف المنصة"], c: 1, x: "غالبًا فجوة القيمة العادلة بعد اندفاعة." }], longLbl: "", shortLbl: "" },
    es: { title: "Glosario A–Z", lead: "Definiciones cortas alineadas con esta ruta Learn.", body: "Úsalo como consulta rápida. Los términos técnicos siguen en inglés; las explicaciones siguen las definiciones vinculantes de esta página.", takeaway: "Si dudas, vuelve al capítulo que define el término.", mistake: "Mezclar jerga de redes que choque con estas definiciones.", q: [{ q: "¿ATH significa?", a: ["Average trade hedge", "All-time high", "After the hour"], c: 1, x: "All-time high – el precio más alto del historial disponible." }, { q: "¿Imbalance aquí se refiere sobre todo a?", a: ["Apalancamiento de cuenta", "Un hueco tipo FVG / ineficiencia", "Caída del exchange"], c: 1, x: "A menudo el fair value gap tras un impulso." }], longLbl: "", shortLbl: "" },
    ru: { title: "Глоссарий A–Z", lead: "Краткие определения в духе этого Learn-трека.", body: "Быстрый справочник. Термины остаются на английском; пояснения следуют обязательным определениям этой страницы.", takeaway: "При сомнении вернитесь к главе, где термин определён.", mistake: "Смешивать сленг соцсетей, противоречащий этим определениям.", q: [{ q: "ATH означает?", a: ["Average trade hedge", "All-time high", "After the hour"], c: 1, x: "All-time high — максимум доступной истории." }, { q: "Imbalance здесь в основном?", a: ["Плечо счёта", "Гэп в стиле FVG / неэффективность", "Простой биржи"], c: 1, x: "Часто fair value gap после импульса." }], longLbl: "", shortLbl: "" },
    pt: { title: "Glossário A–Z", lead: "Definições curtas alinhadas a esta trilha Learn.", body: "Use como consulta rápida. Os termos técnicos ficam em inglês; as explicações seguem as definições vinculantes desta página.", takeaway: "Na dúvida, volte ao capítulo que define o termo.", mistake: "Misturar gíria de redes que conflite com estas definições.", q: [{ q: "ATH significa?", a: ["Average trade hedge", "All-time high", "After the hour"], c: 1, x: "All-time high – o preço mais alto do histórico disponível." }, { q: "Imbalance aqui refere-se sobretudo a?", a: ["Alavancagem da conta", "Um gap estilo FVG / ineficiência", "Queda da exchange"], c: 1, x: "Muitas vezes o fair value gap após um impulso." }], longLbl: "", shortLbl: "" }
  }
});

const langs = ["en", "de", "tr", "ar", "es", "ru", "pt"];
const pack = {};
for (const lang of langs) pack[lang] = {};

function addChapter(ch, langPack) {
  for (const lang of langs) {
    const src = langPack[lang] || langPack.en;
    const p = pack[lang];
    const id = ch;
    p[`ch${id}Title`] = src.title;
    p[`ch${id}Lead`] = src.lead;
    p[`ch${id}Body`] = src.body;
    p[`ch${id}Take`] = src.takeaway;
    p[`ch${id}Mistake`] = src.mistake;
    if (src.longLbl) p[`ch${id}Long`] = src.longLbl;
    if (src.shortLbl) p[`ch${id}Short`] = src.shortLbl;
    (src.q || []).forEach((qq, qi) => {
      p[`ch${id}Q${qi}`] = qq.q;
      p[`ch${id}X${qi}`] = qq.x;
      qq.a.forEach((ans, ai) => { p[`ch${id}Q${qi}A${ai}`] = ans; });
      p[`ch${id}Q${qi}C`] = String(qq.c);
    });
  }
}

for (const c of chapters) addChapter(c.id, c);
for (const [id, langPack] of Object.entries(more)) addChapter(Number(id), langPack);

// Shared UI chrome
const chrome = {
  en: {
    title: "Learn market structure & Smart Money terms",
    lead: "Beginner-friendly concepts for reading charts. Practice in Replay – never treat this as signals.",
    disclaimer: "These concepts help you read charts. They do not always work. They are not trading signals or buy/sell recommendations. Always practice with a stop and fixed risk.",
    toc: "Chapters",
    takeawayLbl: "Takeaway",
    mistakeLbl: "Common mistake",
    practice: "Practice in Replay →",
    quiz: "Mini quiz",
    check: "Check",
    correct: "Correct.",
    wrong: "Not quite.",
    calcPos: "Calculate position size →",
    overlayHint: "On the Practice chart, turn on “Learning aid: Structure · FVG”.",
    navLearn: "Learn",
    glossATH: "ATH — All-time high: highest price in the available history.",
    glossBOS: "BOS — Break of Structure: Close beyond the last swing high (up) or swing low (down). Wick alone is not BOS. Means trend continuation idea.",
    glossCHoCH: "CHoCH — Change of Character: first Close against the trend (below last HL in an uptrend, above last LH in a downtrend). First sign the trend may reverse – not confirmation.",
    glossWick: "Docht / Wick — Extreme High or Low beyond the candle body.",
    glossEQ: "Equal Highs / Lows — Similar highs or lows where stops often cluster beyond.",
    glossFVG: "FVG — Fair Value Gap: 3-candle imbalance (bull: High(c1)<Low(c3); bear: Low(c1)>High(c3)). Filled when the entire zone is traversed.",
    glossHH: "HH / HL / LH / LL — Higher high, higher low, lower high, lower low – swing labels for structure.",
    glossImb: "Imbalance — Inefficiency left by an impulse; often discussed as an FVG.",
    glossLiq: "Liquidity — Stops resting beyond equal highs/lows and swing highs/lows.",
    glossOB: "Order Block — Last opposite-color candle before the strong move that caused BOS; zone = that candle’s High–Low.",
    glossPD: "Premium / Discount — In a swing-low→swing-high range, above 50% is Premium, below 50% is Discount.",
    glossRetest: "Retest — Price returns to a broken level or zone after the break.",
    glossSweep: "Sweep — Wick beyond liquidity then close back inside.",
    glossSwing: "Swing — Local extreme confirmed by two candles left and two right."
  },
  de: {
    title: "Marktstruktur & Smart-Money-Begriffe lernen",
    lead: "Einsteigerfreundliche Konzepte zum Chartlesen. Übe im Replay – niemals als Signale behandeln.",
    disclaimer: "Diese Konzepte helfen beim Chartlesen. Sie funktionieren nicht immer. Sie sind keine Trading-Signale und keine Kauf-/Verkaufsempfehlungen. Übe immer mit Stop und festem Risiko.",
    toc: "Kapitel",
    takeawayLbl: "Takeaway",
    mistakeLbl: "Häufiger Fehler",
    practice: "Im Replay üben →",
    quiz: "Mini-Quiz",
    check: "Prüfen",
    correct: "Richtig.",
    wrong: "Nicht ganz.",
    calcPos: "Positionsgröße berechnen →",
    overlayHint: "Im Practice-Chart „Lernhilfe: Struktur · FVG“ einschalten.",
    navLearn: "Lernen",
    glossATH: "ATH — All-time high: höchster Preis in der verfügbaren Historie.",
    glossBOS: "BOS — Break of Structure: Close jenseits des letzten Swing High (auf) bzw. Swing Low (ab). Docht allein ist kein BOS. Bedeutet Trendfortsetzungs-Idee.",
    glossCHoCH: "CHoCH — Change of Character: erster Close gegen den Trend (unter letztem HL im Aufwärtstrend, über letztem LH im Abwärtstrend). Erstes Zeichen möglicher Umkehr – keine Bestätigung.",
    glossWick: "Docht / Wick — Extremes High oder Low außerhalb des Kerzenkörpers.",
    glossEQ: "Equal Highs / Lows — Ähnliche Highs oder Lows, hinter denen oft Stops liegen.",
    glossFVG: "FVG — Fair Value Gap: 3-Kerzen-Imbalance (bull: High(c1)<Low(c3); bear: Low(c1)>High(c3)). Gefüllt, wenn die gesamte Zone durchlaufen wurde.",
    glossHH: "HH / HL / LH / LL — Higher high, higher low, lower high, lower low – Swing-Labels für Struktur.",
    glossImb: "Imbalance — Ineffizienz nach einem Impuls; oft als FVG besprochen.",
    glossLiq: "Liquidity — Stops jenseits Equal Highs/Lows und Swing Highs/Lows.",
    glossOB: "Order Block — Letzte Gegenfarbe vor der starken Bewegung mit BOS; Zone = High–Low dieser Kerze.",
    glossPD: "Premium / Discount — In der Spanne Swing-Low→Swing-High: über 50 % Premium, unter 50 % Discount.",
    glossRetest: "Retest — Preis kehrt nach dem Bruch zu Level/Zone zurück.",
    glossSweep: "Sweep — Docht jenseits der Liquidität, Close wieder innen.",
    glossSwing: "Swing — Lokales Extrem, bestätigt durch zwei Kerzen links und zwei rechts."
  },
  tr: {
    title: "Piyasa yapısı ve Smart Money terimlerini öğren",
    lead: "Grafik okumak için yeni başlayanlara uygun kavramlar. Replay’de pratik yapın – sinyal sanmayın.",
    disclaimer: "Bu kavramlar grafik okumaya yardım eder. Her zaman işe yaramaz. Alım-satım sinyali veya tavsiye değildir. Her zaman stop ve sabit riskle pratik yapın.",
    toc: "Bölümler",
    takeawayLbl: "Özet",
    mistakeLbl: "Sık hata",
    practice: "Replay’de pratik →",
    quiz: "Mini quiz",
    check: "Kontrol",
    correct: "Doğru.",
    wrong: "Tam değil.",
    calcPos: "Pozisyon büyüklüğü hesapla →",
    overlayHint: "Pratik grafiğinde “Öğrenme yardımı: Yapı · FVG”yi açın.",
    navLearn: "Öğren",
    glossATH: "ATH — All-time high: mevcut geçmişteki en yüksek fiyat.",
    glossBOS: "BOS — Break of Structure: son swing high (yukarı) veya swing low (aşağı) ötesinde Close. Fitil tek başına BOS değildir. Trend devamı fikri.",
    glossCHoCH: "CHoCH — Change of Character: trende karşı ilk Close (yükselişte son HL altı, düşüşte son LH üstü). Trend dönebilir uyarısı – onay değil.",
    glossWick: "Docht / Wick — Gövde dışındaki High veya Low ucu.",
    glossEQ: "Equal Highs / Lows — Stop’ların sıkça ötesinde toplandığı benzer high/low’lar.",
    glossFVG: "FVG — Fair Value Gap: 3 mumluk dengesizlik (bull: High(c1)<Low(c3); bear: Low(c1)>High(c3)). Tüm bölge geçilince dolu.",
    glossHH: "HH / HL / LH / LL — Higher high, higher low, lower high, lower low – yapı etiketleri.",
    glossImb: "Imbalance — İmpulsün bıraktığı verimsizlik; sıkça FVG olarak geçer.",
    glossLiq: "Liquidity — Equal high/low ve swing high/low ötesindeki stop’lar.",
    glossOB: "Order Block — BOS’u yapan güçlü hareketten önceki son zıt renk mum; bölge = High–Low.",
    glossPD: "Premium / Discount — Swing-low→swing-high aralığında %50 üstü Premium, altı Discount.",
    glossRetest: "Retest — Kırılımdan sonra fiyatın kırılan seviye/bölgeye dönmesi.",
    glossSweep: "Sweep — Likidite ötesi fitil, içeri close.",
    glossSwing: "Swing — Solda iki ve sağda iki mumla doğrulanan yerel uç."
  },
  ar: {
    title: "تعلّم هيكل السوق ومصطلحات Smart Money",
    lead: "مفاهيم للمبتدئين لقراءة الرسوم. تمرّن في Replay – ولا تعتبرها إشارات.",
    disclaimer: "تساعد هذه المفاهيم على قراءة الرسوم. لا تنجح دائمًا. ليست إشارات تداول ولا توصيات شراء/بيع. تمرّن دائمًا بستوب ومخاطرة ثابتة.",
    toc: "الفصول",
    takeawayLbl: "الخلاصة",
    mistakeLbl: "خطأ شائع",
    practice: "تمرّن في Replay →",
    quiz: "اختبار قصير",
    check: "تحقق",
    correct: "صحيح.",
    wrong: "ليس تمامًا.",
    calcPos: "احسب حجم المركز →",
    overlayHint: "في مخطط التدريب فعّل «مساعدة التعلّم: الهيكل · FVG».",
    navLearn: "تعلّم",
    glossATH: "ATH — All-time high: أعلى سعر في التاريخ المتاح.",
    glossBOS: "BOS — Break of Structure: إغلاق بعد آخر Swing high (صعود) أو Swing low (هبوط). الذيل وحده ليس BOS. يعني فكرة استمرار الاتجاه.",
    glossCHoCH: "CHoCH — Change of Character: أول إغلاق ضد الاتجاه (تحت آخر HL في الصاعد، فوق آخر LH في الهابط). أول علامة أن الاتجاه قد ينعكس – ليست تأكيدًا.",
    glossWick: "Docht / Wick — أقصى High أو Low خارج جسم الشمعة.",
    glossEQ: "Equal Highs / Lows — قمم أو قيعان متشابهة تتجمع الستوبات غالبًا خلفها.",
    glossFVG: "FVG — Fair Value Gap: عدم توازن من 3 شموع (صاعد: High(c1)<Low(c3)؛ هابط: Low(c1)>High(c3)). ممتلئ عند اجتياز المنطقة بالكامل.",
    glossHH: "HH / HL / LH / LL — Higher high وhigher low وlower high وlower low – تسميات الهيكل.",
    glossImb: "Imbalance — عدم كفاءة بعد اندفاعة؛ غالبًا كـ FVG.",
    glossLiq: "Liquidity — ستوبات خلف القمم/القيعان المتساوية وSwing highs/lows.",
    glossOB: "Order Block — آخر شمعة بلون معاكس قبل الحركة القوية التي سببت BOS؛ المنطقة = High–Low.",
    glossPD: "Premium / Discount — في مدى من Swing-low إلى Swing-high: فوق 50٪ Premium وتحته Discount.",
    glossRetest: "Retest — عودة السعر إلى مستوى/منطقة مكسورة بعد الكسر.",
    glossSweep: "Sweep — ذيل يتجاوز السيولة ثم إغلاق للداخل.",
    glossSwing: "Swing — طرف محلي تؤكده شمعتان يسارًا وشمعتان يمينًا."
  },
  es: {
    title: "Aprende estructura de mercado y términos Smart Money",
    lead: "Conceptos para principiantes para leer gráficos. Practica en Replay – nunca los trates como señales.",
    disclaimer: "Estos conceptos ayudan a leer gráficos. No siempre funcionan. No son señales de trading ni recomendaciones de compra/venta. Practica siempre con stop y riesgo fijo.",
    toc: "Capítulos",
    takeawayLbl: "Idea clave",
    mistakeLbl: "Error común",
    practice: "Practicar en Replay →",
    quiz: "Mini quiz",
    check: "Comprobar",
    correct: "Correcto.",
    wrong: "No del todo.",
    calcPos: "Calcular tamaño de posición →",
    overlayHint: "En el gráfico de Practice, activa «Ayuda de aprendizaje: Estructura · FVG».",
    navLearn: "Aprender",
    glossATH: "ATH — All-time high: precio más alto del historial disponible.",
    glossBOS: "BOS — Break of Structure: Close más allá del último swing high (alcista) o swing low (bajista). La mecha sola no es BOS. Idea de continuación.",
    glossCHoCH: "CHoCH — Change of Character: primer Close contra la tendencia (bajo el último HL en alcista, sobre el último LH en bajista). Primera señal de posible giro – no confirmación.",
    glossWick: "Docht / Wick — High o Low extremo más allá del cuerpo.",
    glossEQ: "Equal Highs / Lows — Máximos o mínimos similares donde suelen agruparse stops.",
    glossFVG: "FVG — Fair Value Gap: desequilibrio de 3 velas (alcista: High(c1)<Low(c3); bajista: Low(c1)>High(c3)). Lleno cuando se atraviesa toda la zona.",
    glossHH: "HH / HL / LH / LL — Higher high, higher low, lower high, lower low – etiquetas de estructura.",
    glossImb: "Imbalance — Ineficiencia tras un impulso; a menudo un FVG.",
    glossLiq: "Liquidity — Stops más allá de equal highs/lows y swing highs/lows.",
    glossOB: "Order Block — Última vela de color opuesto antes del movimiento fuerte con BOS; zona = High–Low.",
    glossPD: "Premium / Discount — En el rango swing-low→swing-high, >50% Premium y <50% Discount.",
    glossRetest: "Retest — El precio vuelve al nivel/zona rotos tras la ruptura.",
    glossSweep: "Sweep — Mecha más allá de la liquidez y close de vuelta dentro.",
    glossSwing: "Swing — Extremo local confirmado por dos velas a cada lado."
  },
  ru: {
    title: "Изучите структуру рынка и термины Smart Money",
    lead: "Понятия для начинающих о чтении графиков. Практикуйтесь в Replay – не считайте это сигналами.",
    disclaimer: "Эти понятия помогают читать графики. Они не всегда работают. Это не торговые сигналы и не рекомендации купить/продать. Всегда практикуйтесь со стопом и фиксированным риском.",
    toc: "Главы",
    takeawayLbl: "Вывод",
    mistakeLbl: "Частая ошибка",
    practice: "Практика в Replay →",
    quiz: "Мини-тест",
    check: "Проверить",
    correct: "Верно.",
    wrong: "Не совсем.",
    calcPos: "Рассчитать размер позиции →",
    overlayHint: "На графике Practice включите «Подсказка обучения: Структура · FVG».",
    navLearn: "Обучение",
    glossATH: "ATH — All-time high: максимум доступной истории.",
    glossBOS: "BOS — Break of Structure: Close за последним swing high (вверх) или swing low (вниз). Одна тень — не BOS. Идея продолжения тренда.",
    glossCHoCH: "CHoCH — Change of Character: первый Close против тренда (ниже последнего HL в росте, выше последнего LH в падении). Первый признак возможного разворота – не подтверждение.",
    glossWick: "Docht / Wick — Крайний High или Low за пределами тела свечи.",
    glossEQ: "Equal Highs / Lows — Похожие максимумы/минимумы, за которыми часто стоят стопы.",
    glossFVG: "FVG — Fair Value Gap: 3-свечной дисбаланс (бычий: High(c1)<Low(c3); медвежий: Low(c1)>High(c3)). Заполнен, когда пройдена вся зона.",
    glossHH: "HH / HL / LH / LL — Higher high, higher low, lower high, lower low – метки структуры.",
    glossImb: "Imbalance — Неэффективность после импульса; часто как FVG.",
    glossLiq: "Liquidity — Стопы за equal highs/lows и swing highs/lows.",
    glossOB: "Order Block — Последняя свеча противоположного цвета перед сильным ходом с BOS; зона = High–Low.",
    glossPD: "Premium / Discount — В диапазоне swing-low→swing-high выше 50% Premium, ниже 50% Discount.",
    glossRetest: "Retest — Возврат цены к пробитому уровню/зоне после пробоя.",
    glossSweep: "Sweep — Тень за ликвидностью с закрытием обратно внутрь.",
    glossSwing: "Swing — Локальный экстремум, подтверждённый двумя свечами слева и справа."
  },
  pt: {
    title: "Aprenda estrutura de mercado e termos Smart Money",
    lead: "Conceitos para iniciantes lerem gráficos. Pratique no Replay – nunca trate como sinais.",
    disclaimer: "Estes conceitos ajudam a ler gráficos. Nem sempre funcionam. Não são sinais de trading nem recomendações de compra/venda. Pratique sempre com stop e risco fixo.",
    toc: "Capítulos",
    takeawayLbl: "Resumo",
    mistakeLbl: "Erro comum",
    practice: "Praticar no Replay →",
    quiz: "Mini quiz",
    check: "Verificar",
    correct: "Correto.",
    wrong: "Não exatamente.",
    calcPos: "Calcular tamanho da posição →",
    overlayHint: "No gráfico de Practice, ative «Ajuda de aprendizado: Estrutura · FVG».",
    navLearn: "Aprender",
    glossATH: "ATH — All-time high: preço mais alto do histórico disponível.",
    glossBOS: "BOS — Break of Structure: Close além do último swing high (alta) ou swing low (baixa). Pavio sozinho não é BOS. Ideia de continuação.",
    glossCHoCH: "CHoCH — Change of Character: primeiro Close contra a tendência (abaixo do último HL na alta, acima do último LH na baixa). Primeiro sinal de possível inversão – não confirmação.",
    glossWick: "Docht / Wick — High ou Low extremo além do corpo do candle.",
    glossEQ: "Equal Highs / Lows — Máximas ou mínimas semelhantes onde stops costumam se agrupar.",
    glossFVG: "FVG — Fair Value Gap: desequilíbrio de 3 candles (alta: High(c1)<Low(c3); baixa: Low(c1)>High(c3)). Preenchido quando toda a zona é atravessada.",
    glossHH: "HH / HL / LH / LL — Higher high, higher low, lower high, lower low – rótulos de estrutura.",
    glossImb: "Imbalance — Ineficiência após um impulso; muitas vezes um FVG.",
    glossLiq: "Liquidity — Stops além de equal highs/lows e swing highs/lows.",
    glossOB: "Order Block — Último candle de cor oposta antes do movimento forte com BOS; zona = High–Low.",
    glossPD: "Premium / Discount — No intervalo swing-low→swing-high, acima de 50% Premium e abaixo Discount.",
    glossRetest: "Retest — O preço volta ao nível/zona rompidos após o rompimento.",
    glossSweep: "Sweep — Pavio além da liquidez e close de volta para dentro.",
    glossSwing: "Swing — Extremo local confirmado por dois candles à esquerda e à direita."
  }
};

for (const lang of langs) {
  Object.assign(pack[lang], chrome[lang]);
}

fs.writeFileSync(out, JSON.stringify(pack, null, 2) + "\n");
console.log("wrote", out, "keys/en", Object.keys(pack.en).length);
