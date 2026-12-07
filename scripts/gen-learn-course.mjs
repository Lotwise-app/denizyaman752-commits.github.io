#!/usr/bin/env node
/**
 * Generates src/learn/course-data.js – 7-stage beginner Learn course (7 langs).
 * Technical terms stay English; explanations in page language.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, "..", "src", "learn", "course-data.js");
const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];

/** @type {Record<string, Record<string, string>>} */
const UI = {
  en: {
    title: "Learn trading – beginner course",
    lead: "Seven stages from exchange basics to market structure. Concepts for reading charts – not signals.",
    disclaimer:
      "These concepts help you read charts. They do not always work. They are not trading signals or buy/sell recommendations. Always practice with a stop and fixed risk.",
    progress: "{x} of {y} chapters",
    stages: "Stages",
    stageTest: "Stage test",
    takeaway: "Takeaway",
    mistake: "Common mistake",
    quiz: "Mini quiz",
    check: "Check",
    correct: "Correct.",
    wrong: "Not quite.",
    practice: "Practice in Replay →",
    calcPos: "Calculate position size →",
    nextStage: "Next stage →",
    prevStage: "← Previous stage",
    overview: "← Course overview",
    startStage: "Open stage →",
    chapters: "Chapters",
    lexicon: "Lexicon A–Z",
    lexiconSearch: "Search terms…",
    exportProg: "Export progress",
    importProg: "Import progress",
    importOk: "Progress imported.",
    importBad: "Not a Lotwise learn/journal export.",
    passNeed: "Pass ≥80%",
    yourScore: "Your score: {score}%",
    passed: "Passed",
    failed: "Not passed yet",
    submitTest: "Submit test",
    shuffleHint: "Questions appear in random order.",
    markDone: "Mark chapter done",
    done: "Done",
    overlayHint: "On Practice, enable Structure · FVG · Order Blocks (learning aid, not a signal).",
    planTitle: "Trading plan template",
    planSave: "Save plan locally",
    planExport: "Export plan JSON",
    homeCard: "Learn trading – beginner course →",
    stageOf: "Stage {n}",
    navLearn: "Learn",
    free: "free & open source",
  },
  de: {
    title: "Trading lernen – Kurs für Anfänger",
    lead: "Sieben Stufen von Börsen-Basics bis Marktstruktur. Konzepte zum Chartlesen – keine Signale.",
    disclaimer:
      "Diese Konzepte helfen beim Chartlesen. Sie funktionieren nicht immer. Sie sind keine Trading-Signale und keine Kauf-/Verkaufsempfehlungen. Übe immer mit Stop und festem Risiko.",
    progress: "{x} von {y} Kapiteln",
    stages: "Stufen",
    stageTest: "Stufen-Test",
    takeaway: "Merksatz",
    mistake: "Häufiger Fehler",
    quiz: "Mini-Quiz",
    check: "Prüfen",
    correct: "Richtig.",
    wrong: "Nicht ganz.",
    practice: "Im Replay üben →",
    calcPos: "Positionsgröße berechnen →",
    nextStage: "Nächste Stufe →",
    prevStage: "← Vorherige Stufe",
    overview: "← Kursübersicht",
    startStage: "Stufe öffnen →",
    chapters: "Kapitel",
    lexicon: "Lexikon A–Z",
    lexiconSearch: "Begriff suchen…",
    exportProg: "Fortschritt exportieren",
    importProg: "Fortschritt importieren",
    importOk: "Fortschritt importiert.",
    importBad: "Keine Lotwise Learn-/Journal-Datei.",
    passNeed: "Bestanden ab ≥80%",
    yourScore: "Dein Score: {score}%",
    passed: "Bestanden",
    failed: "Noch nicht bestanden",
    submitTest: "Test abschicken",
    shuffleHint: "Fragen in zufälliger Reihenfolge.",
    markDone: "Kapitel als erledigt",
    done: "Erledigt",
    overlayHint: "Unter Üben: Struktur · FVG · Order Blocks einschalten (Lernhilfe, kein Signal).",
    planTitle: "Trading-Plan Vorlage",
    planSave: "Plan lokal speichern",
    planExport: "Plan als JSON exportieren",
    homeCard: "Trading lernen – Kurs für Anfänger →",
    stageOf: "Stufe {n}",
    navLearn: "Lernen",
    free: "gratis & Open Source",
  },
  tr: {
    title: "Trading öğren – başlangıç kursu",
    lead: "Borsa temellerinden piyasa yapısına yedi aşama. Grafik okuma kavramları – sinyal değil.",
    disclaimer:
      "Bu kavramlar grafik okumaya yardımcı olur. Her zaman işe yaramaz. Alım-satım sinyali veya tavsiye değildir. Her zaman stop ve sabit riskle pratik yapın.",
    progress: "{y} bölümden {x}",
    stages: "Aşamalar",
    stageTest: "Aşama testi",
    takeaway: "Özet",
    mistake: "Yaygın hata",
    quiz: "Mini quiz",
    check: "Kontrol",
    correct: "Doğru.",
    wrong: "Tam değil.",
    practice: "Replay’de pratik →",
    calcPos: "Pozisyon boyutu hesapla →",
    nextStage: "Sonraki aşama →",
    prevStage: "← Önceki aşama",
    overview: "← Kurs özeti",
    startStage: "Aşamayı aç →",
    chapters: "Bölümler",
    lexicon: "Sözlük A–Z",
    lexiconSearch: "Terim ara…",
    exportProg: "İlerlemeyi dışa aktar",
    importProg: "İlerlemeyi içe aktar",
    importOk: "İlerleme içe aktarıldı.",
    importBad: "Lotwise learn/journal dosyası değil.",
    passNeed: "Geçme ≥%80",
    yourScore: "Skorunuz: %{score}",
    passed: "Geçti",
    failed: "Henüz geçmedi",
    submitTest: "Testi gönder",
    shuffleHint: "Sorular rastgele sırada.",
    markDone: "Bölümü tamamla",
    done: "Tamam",
    overlayHint: "Pratik’te Yapı · FVG · Order Blocks’u açın (öğrenme yardımı, sinyal değil).",
    planTitle: "Trading planı şablonu",
    planSave: "Planı yerelde kaydet",
    planExport: "Planı JSON dışa aktar",
    homeCard: "Trading öğren – başlangıç kursu →",
    stageOf: "Aşama {n}",
    navLearn: "Öğren",
    free: "ücretsiz ve açık kaynak",
  },
  ar: {
    title: "تعلّم التداول – دورة للمبتدئين",
    lead: "سبع مراحل من أساسيات المنصة إلى هيكل السوق. مفاهيم لقراءة الرسوم – ليست إشارات.",
    disclaimer:
      "تساعد هذه المفاهيم على قراءة الرسوم. لا تنجح دائمًا. ليست إشارات تداول أو توصيات شراء/بيع. تدرب دائمًا بوقف وخاطرة ثابتة.",
    progress: "{x} من {y} فصلًا",
    stages: "المراحل",
    stageTest: "اختبار المرحلة",
    takeaway: "الخلاصة",
    mistake: "خطأ شائع",
    quiz: "اختبار قصير",
    check: "تحقق",
    correct: "صحيح.",
    wrong: "ليس تمامًا.",
    practice: "تمرّن في Replay →",
    calcPos: "احسب حجم المركز →",
    nextStage: "المرحلة التالية →",
    prevStage: "← المرحلة السابقة",
    overview: "← نظرة على الدورة",
    startStage: "افتح المرحلة →",
    chapters: "الفصول",
    lexicon: "المعجم أ–ي",
    lexiconSearch: "ابحث عن مصطلح…",
    exportProg: "تصدير التقدّم",
    importProg: "استيراد التقدّم",
    importOk: "تم استيراد التقدّم.",
    importBad: "ليس ملف Lotwise للتعلّم/اليومية.",
    passNeed: "النجاح ≥80%",
    yourScore: "نتيجتك: {score}%",
    passed: "ناجح",
    failed: "لم ينجح بعد",
    submitTest: "إرسال الاختبار",
    shuffleHint: "الأسئلة بترتيب عشوائي.",
    markDone: "وضع علامة مكتمل",
    done: "مكتمل",
    overlayHint: "في التدريب فعّل الهيكل · FVG · Order Blocks (مساعدة تعلّم وليست إشارة).",
    planTitle: "قالب خطة تداول",
    planSave: "حفظ الخطة محليًا",
    planExport: "تصدير الخطة JSON",
    homeCard: "تعلّم التداول – دورة للمبتدئين →",
    stageOf: "المرحلة {n}",
    navLearn: "تعلّم",
    free: "مجاني ومفتوح المصدر",
  },
  es: {
    title: "Aprender trading – curso para principiantes",
    lead: "Siete etapas desde lo básico del exchange hasta la estructura de mercado. Conceptos para leer gráficos – no señales.",
    disclaimer:
      "Estos conceptos ayudan a leer gráficos. No siempre funcionan. No son señales de trading ni recomendaciones de compra/venta. Practica siempre con stop y riesgo fijo.",
    progress: "{x} de {y} capítulos",
    stages: "Etapas",
    stageTest: "Test de etapa",
    takeaway: "Idea clave",
    mistake: "Error común",
    quiz: "Mini quiz",
    check: "Comprobar",
    correct: "Correcto.",
    wrong: "No del todo.",
    practice: "Practicar en Replay →",
    calcPos: "Calcular tamaño de posición →",
    nextStage: "Siguiente etapa →",
    prevStage: "← Etapa anterior",
    overview: "← Resumen del curso",
    startStage: "Abrir etapa →",
    chapters: "Capítulos",
    lexicon: "Léxico A–Z",
    lexiconSearch: "Buscar término…",
    exportProg: "Exportar progreso",
    importProg: "Importar progreso",
    importOk: "Progreso importado.",
    importBad: "No es un export Lotwise de learn/journal.",
    passNeed: "Aprobado ≥80%",
    yourScore: "Tu puntuación: {score}%",
    passed: "Aprobado",
    failed: "Aún no aprobado",
    submitTest: "Enviar test",
    shuffleHint: "Preguntas en orden aleatorio.",
    markDone: "Marcar capítulo hecho",
    done: "Hecho",
    overlayHint: "En Práctica activa Estructura · FVG · Order Blocks (ayuda de aprendizaje, no señal).",
    planTitle: "Plantilla de plan de trading",
    planSave: "Guardar plan localmente",
    planExport: "Exportar plan JSON",
    homeCard: "Aprender trading – curso para principiantes →",
    stageOf: "Etapa {n}",
    navLearn: "Aprender",
    free: "gratis y código abierto",
  },
  ru: {
    title: "Обучение трейдингу – курс для начинающих",
    lead: "Семь ступеней от основ биржи до структуры рынка. Понятия для чтения графиков – не сигналы.",
    disclaimer:
      "Эти понятия помогают читать графики. Они работают не всегда. Это не торговые сигналы и не рекомендации купить/продать. Всегда практикуйтесь со стопом и фиксированным риском.",
    progress: "{x} из {y} глав",
    stages: "Ступени",
    stageTest: "Тест ступени",
    takeaway: "Вывод",
    mistake: "Частая ошибка",
    quiz: "Мини-тест",
    check: "Проверить",
    correct: "Верно.",
    wrong: "Не совсем.",
    practice: "Практика в Replay →",
    calcPos: "Рассчитать размер позиции →",
    nextStage: "Следующая ступень →",
    prevStage: "← Предыдущая ступень",
    overview: "← Обзор курса",
    startStage: "Открыть ступень →",
    chapters: "Главы",
    lexicon: "Лексикон A–Z",
    lexiconSearch: "Поиск термина…",
    exportProg: "Экспорт прогресса",
    importProg: "Импорт прогресса",
    importOk: "Прогресс импортирован.",
    importBad: "Это не экспорт Lotwise learn/journal.",
    passNeed: "Проход ≥80%",
    yourScore: "Ваш результат: {score}%",
    passed: "Сдано",
    failed: "Пока не сдано",
    submitTest: "Отправить тест",
    shuffleHint: "Вопросы в случайном порядке.",
    markDone: "Отметить главу",
    done: "Готово",
    overlayHint: "В Практике включите Структуру · FVG · Order Blocks (подсказка обучения, не сигнал).",
    planTitle: "Шаблон торгового плана",
    planSave: "Сохранить план локально",
    planExport: "Экспорт плана JSON",
    homeCard: "Обучение трейдингу – курс для начинающих →",
    stageOf: "Ступень {n}",
    navLearn: "Обучение",
    free: "бесплатно и open source",
  },
  pt: {
    title: "Aprender trading – curso para iniciantes",
    lead: "Sete etapas do básico da exchange à estrutura de mercado. Conceitos para ler gráficos – sem sinais.",
    disclaimer:
      "Estes conceitos ajudam a ler gráficos. Nem sempre funcionam. Não são sinais de trading nem recomendações de compra/venda. Pratique sempre com stop e risco fixo.",
    progress: "{x} de {y} capítulos",
    stages: "Etapas",
    stageTest: "Teste da etapa",
    takeaway: "Resumo",
    mistake: "Erro comum",
    quiz: "Mini quiz",
    check: "Verificar",
    correct: "Correto.",
    wrong: "Não exatamente.",
    practice: "Praticar no Replay →",
    calcPos: "Calcular tamanho da posição →",
    nextStage: "Próxima etapa →",
    prevStage: "← Etapa anterior",
    overview: "← Visão do curso",
    startStage: "Abrir etapa →",
    chapters: "Capítulos",
    lexicon: "Léxico A–Z",
    lexiconSearch: "Buscar termo…",
    exportProg: "Exportar progresso",
    importProg: "Importar progresso",
    importOk: "Progresso importado.",
    importBad: "Não é um export Lotwise de learn/journal.",
    passNeed: "Aprovação ≥80%",
    yourScore: "Sua pontuação: {score}%",
    passed: "Aprovado",
    failed: "Ainda não aprovado",
    submitTest: "Enviar teste",
    shuffleHint: "Perguntas em ordem aleatória.",
    markDone: "Marcar capítulo feito",
    done: "Feito",
    overlayHint: "Na Prática ative Estrutura · FVG · Order Blocks (ajuda de aprendizado, não sinal).",
    planTitle: "Modelo de plano de trading",
    planSave: "Salvar plano localmente",
    planExport: "Exportar plano JSON",
    homeCard: "Aprender trading – curso para iniciantes →",
    stageOf: "Etapa {n}",
    navLearn: "Aprender",
    free: "grátis e código aberto",
  },
};

function L(map) {
  const o = {};
  for (const lang of LANGS) o[lang] = map[lang] != null ? map[lang] : map.en;
  return o;
}

function ch(id, fig, fields) {
  return {
    id,
    fig,
    title: L(fields.title),
    lead: L(fields.lead),
    body: L(fields.body),
    takeaway: L(fields.takeaway),
    mistake: L(fields.mistake),
    longLbl: L(fields.longLbl),
    shortLbl: L(fields.shortLbl),
    practice: fields.practice !== false,
    calc: !!fields.calc,
    quiz: (fields.quiz || []).map((q) => ({
      q: L(q.q),
      a: q.a.map((opt) => L(opt)),
      c: q.c,
      x: L(q.x),
    })),
  };
}

function stageMeta(n, titles, leads, chapterIds) {
  return {
    n,
    title: L(titles),
    lead: L(leads),
    chapters: chapterIds,
  };
}

// —— Stage titles ——
const STAGES = [
  stageMeta(
    1,
    {
      en: "Basics",
      de: "Grundlagen",
      tr: "Temeller",
      ar: "الأساسيات",
      es: "Fundamentos",
      ru: "Основы",
      pt: "Fundamentos",
    },
    {
      en: "Spot vs futures, orders, fees, book, margin, funding.",
      de: "Spot vs Futures, Orders, Gebühren, Orderbuch, Margin, Funding.",
      tr: "Spot vs futures, emirler, ücretler, defter, margin, funding.",
      ar: "Spot مقابل العقود، الأوامر، الرسوم، الدفتر، الهامش، التمويل.",
      es: "Spot vs futuros, órdenes, comisiones, libro, margen, funding.",
      ru: "Spot vs фьючерсы, ордера, комиссии, стакан, маржа, funding.",
      pt: "Spot vs futuros, ordens, taxas, book, margem, funding.",
    },
    ["1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7"]
  ),
  stageMeta(
    2,
    {
      en: "Chart reading",
      de: "Chart lesen",
      tr: "Grafik okuma",
      ar: "قراءة الرسم",
      es: "Lectura de gráficos",
      ru: "Чтение графика",
      pt: "Leitura de gráficos",
    },
    {
      en: "Candles, timeframes, patterns, S/R, trends, volume.",
      de: "Kerzen, Timeframes, Muster, S/R, Trends, Volumen.",
      tr: "Mumlar, zaman dilimleri, formasyonlar, S/R, trend, hacim.",
      ar: "الشموع والأطر الزمنية والأنماط والدعم/المقاومة والاتجاه والحجم.",
      es: "Velas, marcos temporales, patrones, S/R, tendencia, volumen.",
      ru: "Свечи, таймфреймы, паттерны, S/R, тренд, объём.",
      pt: "Candles, timeframes, padrões, S/R, tendência, volume.",
    },
    ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6"]
  ),
  stageMeta(
    3,
    {
      en: "Indicators (limits)",
      de: "Indikatoren (Grenzen)",
      tr: "Göstergeler (sınırlar)",
      ar: "المؤشرات (حدودها)",
      es: "Indicadores (límites)",
      ru: "Индикаторы (пределы)",
      pt: "Indicadores (limites)",
    },
    {
      en: "MA, RSI, MACD, VWAP, ATR, Bollinger – and why not ten at once.",
      de: "MA, RSI, MACD, VWAP, ATR, Bollinger – und warum nicht zehn gleichzeitig.",
      tr: "MA, RSI, MACD, VWAP, ATR, Bollinger – ve neden on taneyi birden kullanmamalı.",
      ar: "MA وRSI وMACD وVWAP وATR وBollinger – ولماذا لا تستخدم عشرة دفعة واحدة.",
      es: "MA, RSI, MACD, VWAP, ATR, Bollinger – y por qué no diez a la vez.",
      ru: "MA, RSI, MACD, VWAP, ATR, Bollinger – и почему не десять сразу.",
      pt: "MA, RSI, MACD, VWAP, ATR, Bollinger – e por que não dez de uma vez.",
    },
    ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7"]
  ),
  stageMeta(
    4,
    {
      en: "Market structure & Smart Money",
      de: "Marktstruktur & Smart Money",
      tr: "Piyasa yapısı & Smart Money",
      ar: "هيكل السوق وSmart Money",
      es: "Estructura de mercado y Smart Money",
      ru: "Структура рынка и Smart Money",
      pt: "Estrutura de mercado e Smart Money",
    },
    {
      en: "Swings, BOS, CHoCH, liquidity, FVG, Order Blocks, premium/discount, study flow.",
      de: "Swings, BOS, CHoCH, Liquidität, FVG, Order Blocks, Premium/Discount, Lernfluss.",
      tr: "Swing, BOS, CHoCH, likidite, FVG, Order Block, premium/discount, çalışma akışı.",
      ar: "Swings وBOS وCHoCH والسيولة وFVG وOrder Blocks وPremium/Discount ومسار الدراسة.",
      es: "Swings, BOS, CHoCH, liquidez, FVG, Order Blocks, premium/discount, flujo de estudio.",
      ru: "Swings, BOS, CHoCH, ликвидность, FVG, Order Blocks, premium/discount, учебный поток.",
      pt: "Swings, BOS, CHoCH, liquidez, FVG, Order Blocks, premium/discount, fluxo de estudo.",
    },
    ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7", "4.8", "4.9"]
  ),
  stageMeta(
    5,
    {
      en: "Sessions & context",
      de: "Sessions & Kontext",
      tr: "Seanslar & bağlam",
      ar: "الجلسات والسياق",
      es: "Sesiones y contexto",
      ru: "Сессии и контекст",
      pt: "Sessões e contexto",
    },
    {
      en: "Sessions, economic events, BTC correlation, gold & silver.",
      de: "Sessions, Wirtschaftsdaten, BTC-Korrelation, Gold & Silber.",
      tr: "Seanslar, ekonomik olaylar, BTC korelasyonu, altın ve gümüş.",
      ar: "الجلسات والأحداث الاقتصادية وارتباط BTC والذهب والفضة.",
      es: "Sesiones, eventos económicos, correlación BTC, oro y plata.",
      ru: "Сессии, экономкалендарь, корреляция BTC, золото и серебро.",
      pt: "Sessões, eventos econômicos, correlação BTC, ouro e prata.",
    },
    ["5.1", "5.2", "5.3", "5.4"]
  ),
  stageMeta(
    6,
    {
      en: "Risk, plan & psychology",
      de: "Risiko, Plan & Psychologie",
      tr: "Risk, plan & psikoloji",
      ar: "المخاطر والخطة وعلم النفس",
      es: "Riesgo, plan y psicología",
      ru: "Риск, план и психология",
      pt: "Risco, plano e psicologia",
    },
    {
      en: "R:R, expectancy, limits, trading plan, journal, replay, mindset.",
      de: "R:R, Expectancy, Limits, Trading-Plan, Journal, Replay, Mindset.",
      tr: "R:R, expectancy, limitler, plan, günlük, replay, psikoloji.",
      ar: "R:R والتوقع والحدود وخطة التداول واليومية وReplay والعقلية.",
      es: "R:R, expectancy, límites, plan, diario, replay, mentalidad.",
      ru: "R:R, expectancy, лимиты, план, журнал, replay, мышление.",
      pt: "R:R, expectancy, limites, plano, diário, replay, mentalidade.",
    },
    ["6.1", "6.2", "6.3", "6.4", "6.5", "6.6", "6.7"]
  ),
  stageMeta(
    7,
    {
      en: "Safety",
      de: "Sicherheit",
      tr: "Güvenlik",
      ar: "الأمان",
      es: "Seguridad",
      ru: "Безопасность",
      pt: "Segurança",
    },
    {
      en: "Scams, 2FA, API keys, only risk money you can afford to lose.",
      de: "Betrug, 2FA, API-Keys, nur Geld riskieren, das du verlieren kannst.",
      tr: "Dolandırıcılık, 2FA, API anahtarları; yalnızca kaybedebileceğin parayı riske at.",
      ar: "الاحتيال و2FA ومفاتيح API؛ خاطر فقط بما يمكنك تحمّل خسارته.",
      es: "Estafas, 2FA, claves API; solo arriesga dinero que puedas perder.",
      ru: "Мошенничество, 2FA, API-ключи; рискуйте только посильными деньгами.",
      pt: "Golpes, 2FA, chaves API; arrisque só o que pode perder.",
    },
    ["7.1", "7.2", "7.3", "7.4"]
  ),
];

/** Helper: pack EN + DE + short fills for other langs from EN/DE pairs */
function pack(en, de, tr, ar, es, ru, pt) {
  return { en, de, tr: tr || en, ar: ar || en, es: es || en, ru: ru || en, pt: pt || en };
}

const CHAPTERS = {};

function add(chapter) {
  CHAPTERS[chapter.id] = chapter;
}

// ========== STAGE 1 ==========
add(
  ch("1.1", "spotFutures", {
    title: pack("Spot vs Futures / Perpetual", "Spot vs Futures / Perpetual", "Spot vs Futures / Perpetual", "Spot مقابل Futures / Perpetual", "Spot vs futuros / Perpetual", "Spot vs фьючерсы / Perpetual", "Spot vs futuros / Perpetual"),
    lead: pack(
      "Spot buys the asset; futures bet on price with contracts.",
      "Spot kauft den Asset; Futures wetten mit Kontrakten auf den Preis.",
      "Spot varlığı alır; futures fiyat üzerine kontratla bahis yapar.",
      "Spot يشتري الأصل؛ العقود الآجلة تراهن على السعر بعقود.",
      "Spot compra el activo; los futuros apuestan al precio con contratos.",
      "Spot покупает актив; фьючерсы ставят на цену контрактами.",
      "Spot compra o ativo; futuros apostam no preço com contratos."
    ),
    body: pack(
      "Spot settles in the coin itself. Futures and perpetual contracts use margin and can go long or short. Perpetuals have no expiry date. Linear USDT/USDC contracts settle in stablecoin notional. Lotwise sizes linear USDT-style futures risk – not investment advice.",
      "Spot wird im Coin selbst abgerechnet. Futures und Perpetuals nutzen Margin und können Long oder Short. Perpetuals haben kein Ablaufdatum. Lineare USDT/USDC-Kontrakte rechnen in Stablecoin ab. Lotwise dimensioniert lineares USDT-Futures-Risiko – keine Anlageberatung.",
      "Spot coin’in kendisiyle settle olur. Futures ve perpetual margin kullanır; long veya short olabilir. Perpetual’ın vadesi yoktur. Lineer USDT/USDC kontratlar stablecoin notional ile settle olur. Lotwise lineer USDT riskini boyutlar – yatırım tavsiyesi değil.",
      "Spot يُسوّى بالعملة نفسها. العقود الآجلة والـ Perpetual تستخدم الهامش ويمكن Long أو Short. الـ Perpetual بلا تاريخ انتهاء. عقود USDT/USDC الخطية تُسوّى بقيمة Stablecoin. Lotwise يحسب مخاطرة عقود خطية – ليست نصيحة استثمار.",
      "Spot se liquida en el propio activo. Futuros y perpetuos usan margen y pueden ir long o short. Los perpetuos no caducan. Contratos lineales USDT/USDC liquidan en stablecoin. Lotwise dimensiona riesgo de futuros lineales – no es asesoramiento.",
      "Spot рассчитывается самой монетой. Фьючерсы и perpetual используют маржу и могут быть long/short. У perpetual нет экспирации. Линейные USDT/USDC считают нотионал в стейблкоине. Lotwise считает риск линейных фьючерсов – не инвестрекомендация.",
      "Spot liquida no próprio ativo. Futuros e perpetuals usam margem e podem ser long ou short. Perpetuals não têm vencimento. Contratos lineares USDT/USDC liquidam em stablecoin. Lotwise dimensiona risco de futuros lineares – sem recomendação."
    ),
    takeaway: pack("Perpetual = no expiry; linear USDT/USDC settle in stablecoin.", "Perpetual = kein Ablauf; linear USDT/USDC in Stablecoin.", "Perpetual = vade yok; lineer USDT/USDC stablecoin settle.", "Perpetual = بلا انتهاء؛ USDT/USDC الخطي يُسوّى بـ Stablecoin.", "Perpetual = sin vencimiento; lineal USDT/USDC en stablecoin.", "Perpetual = без экспирации; линейные USDT/USDC в стейбле.", "Perpetual = sem vencimento; linear USDT/USDC em stablecoin."),
    mistake: pack("Treating futures like spot without understanding liquidation.", "Futures wie Spot handeln, ohne Liquidation zu verstehen.", "Futures’ı spot gibi görmek; likidasyonu bilmemek.", "معاملة العقود كـ Spot دون فهم التصفية.", "Tratar futuros como spot sin entender liquidación.", "Путать фьючерсы со spot без понимания ликвидации.", "Tratar futuros como spot sem entender liquidação."),
    longLbl: pack("Spot hold", "Spot halten", "Spot tutmak", "احتفاظ Spot", "Mantener spot", "Держать spot", "Manter spot"),
    shortLbl: pack("Perpetual long/short", "Perpetual Long/Short", "Perpetual long/short", "Perpetual long/short", "Perpetual long/short", "Perpetual long/short", "Perpetual long/short"),
    quiz: [
      {
        q: pack("What is special about a perpetual?", "Was ist besonders an einem Perpetual?", "Perpetual’ın özelliği?", "ما يميز الـ Perpetual؟", "¿Qué tiene de especial un perpetual?", "Что особенного у perpetual?", "O que é especial num perpetual?"),
        a: [
          pack("Fixed monthly expiry", "Fixes Monatsende", "Sabit aylık vade", "انتهاء شهري ثابت", "Vencimiento mensual fijo", "Фиксированный месячный expiry", "Vencimento mensal fixo"),
          pack("No expiry date", "Kein Ablaufdatum", "Vade yok", "بلا تاريخ انتهاء", "Sin fecha de vencimiento", "Нет даты экспирации", "Sem data de vencimento"),
          pack("Only spot settlement", "Nur Spot-Abrechnung", "Sadece spot settle", "تسوية Spot فقط", "Solo liquidación spot", "Только spot-расчёт", "Só liquidação spot"),
        ],
        c: 1,
        x: pack("Perpetuals have no expiry.", "Perpetuals haben kein Ablaufdatum.", "Perpetual’ın vadesi yoktur.", "الـ Perpetual بلا انتهاء.", "Los perpetuos no caducan.", "У perpetual нет экспирации.", "Perpetuals não têm vencimento."),
      },
      {
        q: pack("Linear USDT/USDC futures settle in?", "Lineare USDT/USDC-Futures rechnen ab in?", "Lineer USDT/USDC ne ile settle olur?", "عقود USDT/USDC الخطية تُسوّى بـ؟", "¿En qué liquidan los futuros lineales USDT/USDC?", "Чем рассчитываются линейные USDT/USDC?", "Futuros lineares USDT/USDC liquidam em?"),
        a: [
          pack("The base coin only", "Nur Basis-Coin", "Sadece baz coin", "العملة الأساسية فقط", "Solo la moneda base", "Только базовой монетой", "Só a moeda base"),
          pack("Stablecoin notional (USDT/USDC)", "Stablecoin-Notional (USDT/USDC)", "Stablecoin notional (USDT/USDC)", "قيمة Stablecoin (USDT/USDC)", "Notional en stablecoin (USDT/USDC)", "Нотионал в стейблкоине (USDT/USDC)", "Notional em stablecoin (USDT/USDC)"),
          pack("Gold bars", "Goldbarren", "Altın külçe", "سبائك ذهب", "Barras de oro", "Золотыми слитками", "Barras de ouro"),
        ],
        c: 1,
        x: pack("Linear contracts use USDT/USDC notional.", "Lineare Kontrakte nutzen USDT/USDC-Notional.", "Lineer kontratlar USDT/USDC notional kullanır.", "العقود الخطية تستخدم قيمة USDT/USDC.", "Los lineales usan notional USDT/USDC.", "Линейные используют нотионал USDT/USDC.", "Lineares usam notional USDT/USDC."),
      },
    ],
  })
);

add(
  ch("1.2", "longShort", {
    title: pack("Long & Short", "Long & Short", "Long & Short", "Long و Short", "Long y Short", "Long и Short", "Long e Short"),
    lead: pack("Long profits if price rises; Short if price falls.", "Long profitiert von steigenden Preisen; Short von fallenden.", "Long fiyat yükselirse; Short düşerse kâr eder.", "Long يربح إن ارتفع السعر؛ Short إن انخفض.", "Long gana si sube el precio; Short si baja.", "Long зарабатывает на росте; Short на падении.", "Long lucra se o preço sobe; Short se cai."),
    body: pack(
      "A Long opens expecting higher prices. A Short opens expecting lower prices. Both need a stop and a defined risk size. Direction alone is not a plan – Lotwise helps size the risk, not pick the side.",
      "Long eröffnet mit Erwartung steigender Preise. Short mit fallenden. Beide brauchen Stop und festes Risiko. Richtung allein ist kein Plan – Lotwise hilft beim Risiko, nicht bei der Seite.",
      "Long fiyat artışı bekler; Short düşüş. İkisinde de stop ve sabit risk gerekir. Yön tek başına plan değildir – Lotwise risk boyutlar, taraf seçmez.",
      "Long يتوقع ارتفاع السعر؛ Short انخفاضه. كلاهما يحتاج وقفًا ومخاطرة محددة. الاتجاه وحده ليس خطة – Lotwise يساعد على حجم المخاطرة لا اختيار الجانب.",
      "Long espera precios más altos; Short más bajos. Ambos necesitan stop y riesgo definido. La dirección sola no es un plan – Lotwise dimensiona el riesgo, no elige el lado.",
      "Long ждёт роста; Short – снижения. Обоим нужен стоп и фиксированный риск. Направление само по себе не план – Lotwise считает риск, не сторону.",
      "Long espera alta; Short espera queda. Ambos precisam de stop e risco definido. Só a direção não é um plano – Lotwise dimensiona o risco, não escolhe o lado."
    ),
    takeaway: pack("Long = up bias; Short = down bias; both need a stop.", "Long = Aufwärts; Short = Abwärts; beide brauchen Stop.", "Long = yukarı; Short = aşağı; ikisi de stop ister.", "Long = صعود؛ Short = هبوط؛ كلاهما بوقف.", "Long = sesgo alcista; Short = bajista; ambos con stop.", "Long = вверх; Short = вниз; обоим нужен стоп.", "Long = viés de alta; Short = baixa; ambos com stop."),
    mistake: pack("Opening without knowing max loss in account currency.", "Eröffnen ohne Max-Verlust in Kontowährung zu kennen.", "Hesap para biriminde max zararı bilmeden açmak.", "الفتح دون معرفة أقصى خسارة بعملة الحساب.", "Abrir sin saber la pérdida máxima en la divisa de la cuenta.", "Открывать, не зная макс. убыток в валюте счёта.", "Abrir sem saber a perda máxima na moeda da conta."),
    longLbl: pack("Long idea", "Long-Idee", "Long fikri", "فكرة Long", "Idea long", "Идея Long", "Ideia long"),
    shortLbl: pack("Short idea", "Short-Idee", "Short fikri", "فكرة Short", "Idea short", "Идея Short", "Ideia short"),
    quiz: [
      {
        q: pack("A Short profits when?", "Wann profitiert ein Short?", "Short ne zaman kâr eder?", "متى يربح الـ Short؟", "¿Cuándo gana un Short?", "Когда Short в прибыли?", "Quando um Short lucra?"),
        a: [
          pack("Price rises", "Preis steigt", "Fiyat yükselir", "يرتفع السعر", "Sube el precio", "Цена растёт", "Preço sobe"),
          pack("Price falls", "Preis fällt", "Fiyat düşer", "ينخفض السعر", "Baja el precio", "Цена падает", "Preço cai"),
          pack("Funding is zero", "Funding ist null", "Funding sıfır", "التمويل صفر", "Funding es cero", "Funding = 0", "Funding é zero"),
        ],
        c: 1,
        x: pack("Shorts benefit from falling prices.", "Shorts profitieren von fallenden Preisen.", "Short düşen fiyattan yararlanır.", "الـ Short يستفيد من هبوط السعر.", "El short gana si el precio baja.", "Short выигрывает от падения.", "Short lucra com a queda."),
      },
      {
        q: pack("Direction alone is?", "Richtung allein ist?", "Yalnızca yön?", "الاتجاه وحده؟", "¿La dirección sola es?", "Одно направление – это?", "Só a direção é?"),
        a: [
          pack("A complete plan", "Ein kompletter Plan", "Tam plan", "خطة كاملة", "Un plan completo", "Полный план", "Um plano completo"),
          pack("Not a plan – risk sizing still needed", "Kein Plan – Risikogröße fehlt noch", "Plan değil – risk boyutu gerekir", "ليست خطة – ما زال حجم المخاطرة لازمًا", "No es un plan – aún falta dimensionar el riesgo", "Не план – нужен расчёт риска", "Não é plano – ainda falta dimensionar o risco"),
          pack("Always a signal", "Immer ein Signal", "Her zaman sinyal", "دائمًا إشارة", "Siempre una señal", "Всегда сигнал", "Sempre um sinal"),
        ],
        c: 1,
        x: pack("You still need stop and size.", "Stop und Größe fehlen noch.", "Stop ve boyut hâlâ gerekir.", "ما زلت تحتاج وقفًا وحجمًا.", "Aún faltan stop y tamaño.", "Нужны стоп и размер.", "Ainda faltam stop e tamanho."),
      },
    ],
  })
);

// Continue generating remaining chapters in a separate write via shell heredoc for size...
// We'll append more chapters programmatically below.

const moreChapters = [];

function q2(q, opts, c, x) {
  return { q, a: opts, c, x };
}

function simpleCh(id, fig, enTitle, bodies) {
  // bodies: {en:{lead,body,take,mistake,long,short,qs:[[q,[a0,a1,a2],c,x],...]}} plus optional de/...
  const b = bodies;
  const title = {};
  const lead = {};
  const body = {};
  const takeaway = {};
  const mistake = {};
  const longLbl = {};
  const shortLbl = {};
  for (const lang of LANGS) {
    const src = b[lang] || b.en;
    title[lang] = src.title || enTitle;
    lead[lang] = src.lead;
    body[lang] = src.body;
    takeaway[lang] = src.takeaway;
    mistake[lang] = src.mistake;
    longLbl[lang] = src.longLbl || "Long";
    shortLbl[lang] = src.shortLbl || "Short";
  }
  const quiz = (b.en.qs || []).map((row, i) => {
    const q = {};
    const x = {};
    const a = [{}, {}, {}];
    for (const lang of LANGS) {
      const src = (b[lang] && b[lang].qs && b[lang].qs[i]) || row;
      q[lang] = src[0];
      x[lang] = src[3];
      for (let j = 0; j < 3; j++) a[j][lang] = src[1][j];
    }
    return { q, a, c: row[2], x };
  });
  const practice = !(b.practice === false || (b.en && b.en.practice === false));
  const calc = !!(b.calc || (b.en && b.en.calc));
  return ch(id, fig, { title, lead, body, takeaway, mistake, longLbl, shortLbl, quiz, practice, calc });
}

// Stage 1 remaining (1.3–1.7) – compact bilingual-first
const S1 = [
  ["1.3", "orders", "Order types", {
    en: {
      lead: "Market, Limit, Stop-Market, Stop-Limit, TP/SL, Reduce-only, Post-only.",
      body: "Market fills now at available prices. Limit rests until price reaches your level. Stop-Market triggers a market order after a stop price. Stop-Limit triggers a limit – in fast moves it may not fill. Take-profit and stop-loss exit rules. Reduce-only only shrinks a position. Post-only rejects if it would take liquidity (maker intent).",
      takeaway: "Stop-Limit can miss in fast markets; know each type’s fill risk.",
      mistake: "Assuming every stop order fills at the exact stop price.",
      longLbl: "Limit bid",
      shortLbl: "Stop-Market trigger",
      qs: [
        ["Stop-Limit in a fast move may?", ["Always fill at stop", "Fail to fill", "Cancel funding"], 1, "The limit may never trade in a gap."],
        ["Post-only aims to be?", ["Taker", "Maker (or reject)", "Liquidation"], 1, "Post-only rejects if it would take."],
      ],
    },
    de: {
      title: "Order-Typen",
      lead: "Market, Limit, Stop-Market, Stop-Limit, TP/SL, Reduce-only, Post-only.",
      body: "Market füllt sofort zu verfügbaren Preisen. Limit wartet auf dein Level. Stop-Market löst nach Stoppreis eine Market-Order aus. Stop-Limit löst ein Limit aus – in schnellen Moves kann es ungefüllt bleiben. TP/SL sind Exit-Regeln. Reduce-only verkleinert nur. Post-only wird abgelehnt, wenn sie Liquidity nehmen würde (Maker-Absicht).",
      takeaway: "Stop-Limit kann in schnellen Märkten fehlen; kenne das Fill-Risiko.",
      mistake: "Annehmen, jede Stop-Order füllt genau am Stoppreis.",
      longLbl: "Limit-Bid",
      shortLbl: "Stop-Market-Trigger",
      qs: [
        ["Stop-Limit bei schnellem Move kann?", ["Immer am Stop füllen", "Nicht füllen", "Funding streichen"], 1, "Das Limit kann in einer Gap nie handeln."],
        ["Post-only will?", ["Taker sein", "Maker sein (oder reject)", "Liquidation"], 1, "Post-only rejectet, wenn sie nehmen würde."],
      ],
    },
  }],
  ["1.4", "fees", "Fees, spread, slippage", {
    en: {
      lead: "Maker/taker fees, bid–ask spread and slippage all eat R.",
      body: "Makers add liquidity (often lower fee); takers remove it. Spread is ask minus bid. Slippage is the difference between expected and filled price, worse in thin books or large size. Include fees and slippage in break-even and risk math.",
      takeaway: "Fee + spread + slippage shrink your edge before PnL.",
      mistake: "Ignoring fees when judging a 1:1 R:R as ‘fair’.",
      longLbl: "Maker rest",
      shortLbl: "Taker lift",
      qs: [
        ["Who usually pays the higher fee?", ["Maker", "Taker", "Neither ever"], 1, "Takers often pay more."],
        ["Slippage is worse when?", ["Book is thin / size large", "Always zero", "Only on spot"], 0, "Thin liquidity and large size increase slippage."],
      ],
    },
    de: {
      title: "Gebühren, Spread, Slippage",
      lead: "Maker/Taker-Gebühren, Bid–Ask-Spread und Slippage fressen R.",
      body: "Maker stellen Liquidität (oft günstiger); Taker nehmen sie. Spread = Ask − Bid. Slippage ist die Differenz zwischen erwartetem und gefülltem Preis – schlimmer bei dünnem Buch oder großer Size. Gebühren und Slippage gehören in Break-even und Risiko.",
      takeaway: "Gebühr + Spread + Slippage schrumpfen den Edge vor dem PnL.",
      mistake: "Gebühren ignorieren und 1:1 R:R als ‚fair‘ sehen.",
      longLbl: "Maker liegt",
      shortLbl: "Taker hebt",
      qs: [
        ["Wer zahlt meist höhere Fee?", ["Maker", "Taker", "Nie jemand"], 1, "Taker zahlen oft mehr."],
        ["Slippage ist schlimmer bei?", ["Dünnem Buch / großer Size", "Immer null", "Nur Spot"], 0, "Wenig Liquidität und große Size erhöhen Slippage."],
      ],
    },
  }],
  ["1.5", "book", "Order book Bid / Ask", {
    en: {
      lead: "Bids buy; asks sell. A thin book means more slippage.",
      body: "The order book lists resting bids (buy) and asks (sell). Depth shows how much size sits at each price. Thin books move farther when you take liquidity. Watching depth is context – not a timing signal.",
      takeaway: "Thin book → expect worse fills for the same size.",
      mistake: "Reading one level of the book as a guaranteed bounce.",
      longLbl: "Bids below",
      shortLbl: "Asks above",
      qs: [
        ["Ask is the?", ["Sell side", "Buy side", "Funding rate"], 0, "Asks are offers to sell."],
        ["Thin book implies?", ["More slippage risk", "Zero risk", "Free fills"], 0, "Less depth → larger price impact."],
      ],
    },
    de: {
      title: "Orderbuch Bid / Ask",
      lead: "Bids kaufen; Asks verkaufen. Dünnes Buch = mehr Slippage.",
      body: "Das Orderbuch listet ruhende Bids (Kauf) und Asks (Verkauf). Tiefe zeigt Size je Preis. Dünne Bücher bewegen sich stärker, wenn du Liquidität nimmst. Tiefe ist Kontext – kein Timing-Signal.",
      takeaway: "Dünnes Buch → schlechtere Fills bei gleicher Size.",
      mistake: "Eine Buch-Ebene als garantierten Bounce lesen.",
      longLbl: "Bids darunter",
      shortLbl: "Asks darüber",
      qs: [
        ["Ask ist die?", ["Verkaufsseite", "Kaufseite", "Funding-Rate"], 0, "Asks sind Verkaufsangebote."],
        ["Dünnes Buch heißt?", ["Mehr Slippage-Risiko", "Null Risiko", "Gratis-Fills"], 0, "Weniger Tiefe → größerer Preiseinfluss."],
      ],
    },
  }],
  ["1.6", "margin", "Margin, leverage, liquidation", {
    en: {
      lead: "Isolated vs Cross; leverage changes margin, not your risk definition.",
      body: "Isolated margin limits loss to that position’s margin. Cross shares margin across positions. Leverage changes how much margin is locked for a notional – it does not redefine how many dollars you chose to risk if your stop is fixed. Liquidation closes you when margin is exhausted. Mark price (fair) vs Last (last trade) matters for liq and stops on many venues.",
      takeaway: "Risk = distance to stop × size; leverage mainly changes margin locked.",
      mistake: "Raising leverage and thinking ‘risk’ automatically rose without moving the stop.",
      longLbl: "Isolated",
      shortLbl: "Cross",
      qs: [
        ["Leverage mainly changes?", ["Your stop distance definition", "Margin locked for notional", "Candle color"], 1, "With a fixed stop, risk dollars come from size × stop distance."],
        ["Mark vs Last: Mark is often?", ["Fair/index-style price for liq", "Always higher", "Only for spot"], 0, "Mark is used for liquidation on many futures venues."],
      ],
    },
    de: {
      title: "Margin, Hebel, Liquidation",
      lead: "Isolated vs Cross; Hebel ändert Margin, nicht die Risikodefinition.",
      body: "Isolated begrenzt Verlust auf die Margin der Position. Cross teilt Margin. Hebel ändert, wie viel Margin für ein Notional gebunden ist – nicht, wie viele Dollar du riskierst, wenn der Stop fest ist. Liquidation schließt dich bei erschöpfter Margin. Mark (fair) vs Last (letzter Trade) zählt für Liq und Stops an vielen Börsen.",
      takeaway: "Risiko = Stop-Abstand × Size; Hebel ändert vor allem gebundene Margin.",
      mistake: "Hebel erhöhen und denken, ‚Risiko‘ steige automatisch ohne Stop-Änderung.",
      longLbl: "Isolated",
      shortLbl: "Cross",
      qs: [
        ["Hebel ändert vor allem?", ["Stop-Definition", "Gebundene Margin für Notional", "Kerzenfarbe"], 1, "Bei festem Stop kommt Risiko aus Size × Stop-Abstand."],
        ["Mark vs Last: Mark ist oft?", ["Fair-/Index-Preis für Liq", "Immer höher", "Nur Spot"], 0, "Mark dient oft der Liquidation."],
      ],
    },
  }],
  ["1.7", "funding", "Funding", {
    en: {
      lead: "Perpetuals use funding payments between longs and shorts.",
      body: "Funding transfers periodically between Long and Short to anchor perpetual price to spot. Positive funding usually means Longs pay Shorts. It is a cost/income over time – not a directional signal. See homepage lesson 7 for the fee/funding intuition in Lotwise.",
      takeaway: "Funding is a periodic transfer – plan for holding cost, not a buy/sell tip.",
      mistake: "Treating funding sign alone as a trade entry signal.",
      longLbl: "Longs pay",
      shortLbl: "Shorts pay",
      practice: false,
      qs: [
        ["Funding exists mainly on?", ["Perpetuals", "Spot only", "Options only"], 0, "Perps use funding to track spot."],
        ["Funding is?", ["A guaranteed profit tip", "A periodic Long/Short transfer", "A free rebate always"], 1, "It is a transfer, not advice."],
      ],
    },
    de: {
      title: "Funding",
      lead: "Perpetuals nutzen Funding-Zahlungen zwischen Longs und Shorts.",
      body: "Funding fließt periodisch zwischen Long und Short, damit der Perpetual dem Spot folgt. Positives Funding heißt oft: Longs zahlen Shorts. Es ist Kosten/Ertrag über Zeit – kein Richtungssignal. Siehe Lektion 7 auf der Startseite für die Lotwise-Intuition zu Fees/Funding.",
      takeaway: "Funding ist ein periodischer Transfer – Haltekosten planen, kein Kauf-/Verkaufstipp.",
      mistake: "Funding-Vorzeichen allein als Entry-Signal lesen.",
      longLbl: "Longs zahlen",
      shortLbl: "Shorts zahlen",
      practice: false,
      qs: [
        ["Funding gibt es vor allem bei?", ["Perpetuals", "Nur Spot", "Nur Optionen"], 0, "Perps nutzen Funding zum Spot-Anker."],
        ["Funding ist?", ["Garantierter Profit-Tipp", "Periodischer Long/Short-Transfer", "Immer Gratis-Rabatt"], 1, "Es ist ein Transfer, keine Empfehlung."],
      ],
    },
  }],
];

for (const [id, fig, enTitle, bodies] of S1) {
  add(simpleCh(id, fig, enTitle, bodies));
}

// ========== STAGE 2 ==========
const S2 = [
  ["2.1", "candles", "Candles (OHLC)", {
    en: {
      lead: "Every candle shows Open, High, Low and Close for one period.",
      body: "The body is the range between Open and Close. Wicks reach the High and Low. Green means Close > Open; red means Close < Open. Reading candles is the base for every later idea in this course.",
      takeaway: "OHLC is the raw data; body and wick are just how we draw it.",
      mistake: "Treating the wick as the close – decisions that need a break use the Close.",
      longLbl: "Long candle",
      shortLbl: "Short candle",
      qs: [
        ["When is a candle green?", ["Close > Open", "High > Low", "Open > Close"], 0, "Green means the period closed above its open."],
        ["What does the wick show?", ["Only volume", "Extreme High/Low beyond the body", "The average price"], 1, "Wicks mark the High and Low of the period."],
      ],
    },
    de: {
      title: "Kerzen (OHLC)",
      lead: "Jede Kerze zeigt Open, High, Low und Close für eine Periode.",
      body: "Der Körper ist der Bereich zwischen Open und Close. Dochte reichen zum High und Low. Grün = Close > Open; rot = Close < Open. Kerzen lesen ist die Basis für alles Weitere in diesem Kurs.",
      takeaway: "OHLC sind die Rohdaten; Körper und Docht sind nur die Darstellung.",
      mistake: "Den Docht wie den Close behandeln – echte Breaks brauchen den Close.",
      longLbl: "Long-Kerze",
      shortLbl: "Short-Kerze",
      qs: [
        ["Wann ist eine Kerze grün?", ["Close > Open", "High > Low", "Open > Close"], 0, "Grün heißt: die Periode schloss über dem Open."],
        ["Was zeigt der Docht?", ["Nur Volumen", "Extremes High/Low außerhalb des Körpers", "Den Durchschnittspreis"], 1, "Dochte markieren High und Low der Periode."],
      ],
    },
  }],
  ["2.2", "mtf", "Timeframes / MTF", {
    en: {
      lead: "Higher timeframes frame context; lower ones refine timing.",
      body: "Multi-timeframe (MTF) reading means checking a higher timeframe for structure, then a lower one for detail. Conflicts are normal. No timeframe is ‘correct’ alone – they answer different questions.",
      takeaway: "HTF = context; LTF = detail – not two opposite signals to average.",
      mistake: "Flipping timeframe until you see the story you want.",
      longLbl: "HTF up",
      shortLbl: "LTF pullback",
      qs: [
        ["HTF mainly gives?", ["Context", "Guaranteed entries", "Funding"], 0, "Higher TF frames the bigger picture."],
        ["MTF conflicts are?", ["Normal", "Impossible", "Always a buy"], 0, "Different TF ask different questions."],
      ],
    },
    de: {
      title: "Timeframes / MTF",
      lead: "Höhere Timeframes geben Kontext; niedrigere verfeinern Timing.",
      body: "Multi-Timeframe (MTF) heißt: höheren TF für Struktur prüfen, niedrigeren für Detail. Konflikte sind normal. Kein TF ist allein ‚richtig‘ – sie beantworten andere Fragen.",
      takeaway: "HTF = Kontext; LTF = Detail – keine zwei Signale zum Mitteln.",
      mistake: "TF wechseln, bis die gewünschte Story erscheint.",
      longLbl: "HTF up",
      shortLbl: "LTF-Pullback",
      qs: [
        ["HTF gibt vor allem?", ["Kontext", "Garantierte Entries", "Funding"], 0, "Höherer TF rahmt das große Bild."],
        ["MTF-Konflikte sind?", ["Normal", "Unmöglich", "Immer ein Kauf"], 0, "Verschiedene TF stellen verschiedene Fragen."],
      ],
    },
  }],
  ["2.3", "patterns", "Candle patterns", {
    en: {
      lead: "Engulfing, Pin/Hammer/Shooting Star, Doji, Inside Bar – patterns alone ≠ a trade.",
      body: "Engulfing: body2 fully engulfs body1 and is the opposite color. Pin/Hammer/Shooting Star: wick ≥ 2× body. Doji: open ≈ close. Inside Bar: high–low range inside the prior bar. Patterns describe shape – they are not buy/sell signals by themselves.",
      takeaway: "Pattern = description of shape, not a permission to enter.",
      mistake: "Trading every engulfing without context or risk plan.",
      longLbl: "Bull engulfing",
      shortLbl: "Bear pin",
      qs: [
        ["Engulfing needs?", ["Body2 fully engulfs body1, opposite color", "Only equal wicks", "Volume zero"], 0, "Full body engulf + opposite color."],
        ["Patterns alone are?", ["A complete strategy", "Not a trade by themselves", "Always TP"], 1, "Shape ≠ signal."],
      ],
    },
    de: {
      title: "Kerzenmuster",
      lead: "Engulfing, Pin/Hammer/Shooting Star, Doji, Inside Bar – Muster allein ≠ Trade.",
      body: "Engulfing: Körper2 umschließt Körper1 vollständig und hat die Gegenfarbe. Pin/Hammer/Shooting Star: Docht ≥ 2× Körper. Doji: Open ≈ Close. Inside Bar: High–Low liegt im vorherigen Bar. Muster beschreiben Form – allein keine Kauf-/Verkaufssignale.",
      takeaway: "Muster = Formbeschreibung, keine Entry-Erlaubnis.",
      mistake: "Jedes Engulfing ohne Kontext oder Risikoplan handeln.",
      longLbl: "Bullisches Engulfing",
      shortLbl: "Bärischer Pin",
      qs: [
        ["Engulfing braucht?", ["Körper2 umschließt Körper1, Gegenfarbe", "Nur gleiche Dochte", "Volumen null"], 0, "Voller Körper-Engulf + Gegenfarbe."],
        ["Muster allein sind?", ["Komplette Strategie", "Für sich kein Trade", "Immer TP"], 1, "Form ≠ Signal."],
      ],
    },
  }],
  ["2.4", "sr", "Support / Resistance role flip", {
    en: {
      lead: "Broken support can become resistance – and the reverse.",
      body: "Support is a zone where buying previously appeared; resistance where selling appeared. After a clear close through a level, traders often watch the opposite reaction (role flip). Zones are areas, not exact ticks. Role flip is a reading aid, not a signal.",
      takeaway: "S/R are zones; role flip is context after a close-break.",
      mistake: "Drawing a single pixel line and forcing every wick to it.",
      longLbl: "Support hold",
      shortLbl: "Resistance reject",
      qs: [
        ["After support breaks on close, it may act as?", ["New resistance (role flip)", "Funding", "Maker fee"], 0, "Broken support often watched as resistance."],
        ["S/R are best treated as?", ["Exact ticks only", "Zones", "Signals to buy"], 1, "Zones beat single ticks."],
      ],
    },
    de: {
      title: "Support / Resistance Role Flip",
      lead: "Gebrochener Support kann Resistance werden – und umgekehrt.",
      body: "Support ist eine Zone früheren Kaufinteresses; Resistance früheren Verkaufs. Nach klarem Close durch ein Level beobachten viele die Gegenreaktion (Role Flip). Zonen, keine exakten Ticks. Role Flip ist Lesehilfe, kein Signal.",
      takeaway: "S/R sind Zonen; Role Flip ist Kontext nach Close-Break.",
      mistake: "Eine Pixel-Linie zeichnen und jeden Docht erzwingen.",
      longLbl: "Support hält",
      shortLbl: "Resistance weist ab",
      qs: [
        ["Nach Support-Break per Close kann er wirken als?", ["Neue Resistance (Role Flip)", "Funding", "Maker-Fee"], 0, "Gebrochener Support oft als Resistance beobachtet."],
        ["S/R am besten als?", ["Nur exakte Ticks", "Zonen", "Kaufsignale"], 1, "Zonen schlagen einzelne Ticks."],
      ],
    },
  }],
  ["2.5", "trendRange", "Trendlines & range", {
    en: {
      lead: "Trends connect swings; ranges oscillate between bounds.",
      body: "An uptrendline links higher lows; a downtrendline lower highs. A range moves between support and resistance without clean HH/HL or LH/LL. Lines are subjective – two traders draw differently. Use them as map sketches, not destiny.",
      takeaway: "Trendline/range = map sketch, not a guarantee.",
      mistake: "Redrawing the line after every wick to stay ‘right’.",
      longLbl: "Uptrend line",
      shortLbl: "Range box",
      qs: [
        ["A range means?", ["Clean HH+HL forever", "Oscillation between bounds", "Only shorts"], 1, "Ranges move between bounds without clean trend."],
        ["Trendlines are?", ["Objective math only", "Subjective sketches", "Exchange orders"], 1, "Different traders draw different lines."],
      ],
    },
    de: {
      title: "Trendlinien & Range",
      lead: "Trends verbinden Swings; Ranges oszillieren zwischen Grenzen.",
      body: "Aufwärtstrendlinie verbindet höhere Tiefs; Abwärtstrendlinie niedrigere Hochs. Eine Range läuft zwischen Support und Resistance ohne klares HH/HL oder LH/LL. Linien sind subjektiv. Nutze sie als Kartenskizze, nicht als Schicksal.",
      takeaway: "Trendlinie/Range = Skizze, keine Garantie.",
      mistake: "Nach jedem Docht neu zeichnen, um ‚recht‘ zu behalten.",
      longLbl: "Aufwärtstrendlinie",
      shortLbl: "Range-Box",
      qs: [
        ["Eine Range heißt?", ["Ewig HH+HL", "Oszillation zwischen Grenzen", "Nur Shorts"], 1, "Ranges ohne klaren Trend."],
        ["Trendlinien sind?", ["Nur objektive Mathematik", "Subjektive Skizzen", "Börsenorders"], 1, "Zeichnungen unterscheiden sich."],
      ],
    },
  }],
  ["2.6", "volume", "Volume", {
    en: {
      lead: "Volume shows participation – context, not a crystal ball.",
      body: "Rising price on rising volume often shows stronger participation than rising price on dying volume. Crypto volume quality varies by venue. Use volume as confirmation context, never as a standalone buy/sell rule.",
      takeaway: "Volume = participation clue, not a signal by itself.",
      mistake: "Buying only because one bar printed huge volume.",
      longLbl: "Rising vol",
      shortLbl: "Dry vol",
      qs: [
        ["Volume mainly indicates?", ["Participation", "Guaranteed direction", "API keys"], 0, "It reflects activity, not destiny."],
        ["Volume alone is?", ["Enough to enter", "Not a standalone rule", "Always bullish"], 1, "Never trade on volume alone."],
      ],
    },
    de: {
      title: "Volumen",
      lead: "Volumen zeigt Teilnahme – Kontext, keine Kristallkugel.",
      body: "Steigender Preis bei steigendem Volumen zeigt oft stärkere Teilnahme als bei absterbendem Volumen. Krypto-Volumenqualität variiert je Börse. Volumen als Bestätigungs-Kontext – nie als alleinige Kauf-/Verkaufsregel.",
      takeaway: "Volumen = Teilnahme-Hinweis, kein Signal allein.",
      mistake: "Nur kaufen, weil ein Bar riesiges Volumen hatte.",
      longLbl: "Steigendes Vol",
      shortLbl: "Trockenes Vol",
      qs: [
        ["Volumen zeigt vor allem?", ["Teilnahme", "Garantierte Richtung", "API-Keys"], 0, "Aktivität, kein Schicksal."],
        ["Volumen allein ist?", ["Genug zum Entry", "Keine alleinige Regel", "Immer bullisch"], 1, "Nie nur auf Volumen handeln."],
      ],
    },
  }],
];
for (const row of S2) add(simpleCh(...row));

// ========== STAGE 3 ==========
const S3 = [
  ["3.1", "ma", "SMA / EMA 20 / 50 / 200", {
    en: {
      lead: "Moving averages smooth price; they lag.",
      body: "SMA averages closes equally; EMA weights recent closes more. Common looks: 20, 50, 200. Crosses and distance to MA are popular – and lagging. They describe past average price, not the future.",
      takeaway: "MAs lag; they summarize the past average.",
      mistake: "Treating a golden cross as a mandatory buy.",
      longLbl: "Price above MA",
      shortLbl: "Price below MA",
      qs: [
        ["EMA vs SMA?", ["EMA weights recent more", "SMA predicts future", "EMA has no lag"], 0, "EMA emphasizes recent closes."],
        ["MAs are?", ["Leading crystal balls", "Lagging averages", "Order types"], 1, "They follow price."],
      ],
    },
    de: {
      title: "SMA / EMA 20 / 50 / 200",
      lead: "Gleitende Durchschnitte glätten den Preis; sie hinken hinterher.",
      body: "SMA mittelt Closes gleich; EMA gewichtet aktuelle stärker. Üblich: 20, 50, 200. Kreuze und Abstand zur MA sind populär – und nachlaufend. Sie beschreiben die vergangene Durchschnittspreis-Lage, nicht die Zukunft.",
      takeaway: "MAs hinken; sie fassen die Vergangenheit zusammen.",
      mistake: "Golden Cross als Pflichtkauf behandeln.",
      longLbl: "Preis über MA",
      shortLbl: "Preis unter MA",
      qs: [
        ["EMA vs SMA?", ["EMA gewichtet aktueller", "SMA sagt Zukunft voraus", "EMA ohne Lag"], 0, "EMA betont aktuelle Closes."],
        ["MAs sind?", ["Führende Kristallkugel", "Nachlaufende Mittel", "Order-Typen"], 1, "Sie folgen dem Preis."],
      ],
    },
  }],
  ["3.2", "rsi", "RSI(14)", {
    en: {
      lead: "RSI(14) >70 / <30 – but trends can stay extreme.",
      body: "RSI measures recent gains vs losses on a 0–100 scale. Classic readings call >70 ‘overbought’ and <30 ‘oversold’. In strong trends RSI can stay extreme for long stretches. Divergence (price vs RSI) is a observation tool – not a signal guarantee.",
      takeaway: "Extremes can persist in trends; RSI ≠ automatic reverse.",
      mistake: "Shorting every RSI>70 in a strong uptrend without a plan.",
      longLbl: "RSI rising",
      shortLbl: "RSI extreme",
      qs: [
        ["Classic overbought label is often?", [">70", "<30", "=50 only"], 0, ">70 is the classic overbought zone label."],
        ["In strong trends RSI can?", ["Never stay extreme", "Stay extreme for a long time", "Set your stop"], 1, "Trends can keep RSI extreme."],
      ],
    },
    de: {
      title: "RSI(14)",
      lead: "RSI(14) >70 / <30 – Trends können extrem bleiben.",
      body: "RSI misst jüngste Gewinne vs Verluste auf 0–100. Klassisch: >70 ‚overbought‘, <30 ‚oversold‘. In starken Trends kann RSI lange extrem bleiben. Divergenz (Preis vs RSI) ist Beobachtung – keine Signalgarantie.",
      takeaway: "Extreme können in Trends anhalten; RSI ≠ automatische Umkehr.",
      mistake: "Jeden RSI>70 im Aufwärtstrend shorten ohne Plan.",
      longLbl: "RSI steigt",
      shortLbl: "RSI extrem",
      qs: [
        ["Klassisch overbought oft?", [">70", "<30", "Nur =50"], 0, ">70 ist die klassische Zone."],
        ["In starken Trends kann RSI?", ["Nie extrem bleiben", "Lange extrem bleiben", "Deinen Stop setzen"], 1, "Trends halten RSI oft extrem."],
      ],
    },
  }],
  ["3.3", "macd", "MACD 12 / 26 / 9", {
    en: {
      lead: "MACD uses EMA12/26 with a 9-period signal line.",
      body: "MACD line = EMA12 − EMA26; signal = EMA9 of MACD; histogram = difference. Crosses and histogram flips are common study points. Like other MA tools, MACD lags and can whipsaw in ranges.",
      takeaway: "MACD is a lagging momentum view of two EMAs.",
      mistake: "Trading every MACD cross in a choppy range.",
      longLbl: "MACD cross up",
      shortLbl: "Hist fade",
      qs: [
        ["MACD line is?", ["EMA12 − EMA26", "RSI − 50", "ATR × 2"], 0, "Difference of two EMAs."],
        ["MACD tends to?", ["Lead every tick", "Lag and whipsaw in ranges", "Replace a stop"], 1, "Lagging tool with range noise."],
      ],
    },
    de: {
      title: "MACD 12 / 26 / 9",
      lead: "MACD nutzt EMA12/26 mit 9er Signallinie.",
      body: "MACD-Linie = EMA12 − EMA26; Signal = EMA9 des MACD; Histogramm = Differenz. Kreuze und Histogramm-Drehungen sind übliche Lernpunkte. Wie andere MA-Tools hinkt MACD und peitscht in Ranges.",
      takeaway: "MACD ist eine nachlaufende Momentum-Sicht zweier EMAs.",
      mistake: "Jeden MACD-Cross in choppy Range handeln.",
      longLbl: "MACD-Cross up",
      shortLbl: "Hist schwindet",
      qs: [
        ["MACD-Linie ist?", ["EMA12 − EMA26", "RSI − 50", "ATR × 2"], 0, "Differenz zweier EMAs."],
        ["MACD neigt zu?", ["Jedem Tick voraus", "Lag und Whipsaw in Ranges", "Stop ersetzen"], 1, "Nachlaufend mit Range-Rauschen."],
      ],
    },
  }],
  ["3.4", "vwap", "VWAP", {
    en: {
      lead: "Volume-weighted average price; crypto often resets 00:00 UTC.",
      body: "VWAP weights each price by volume. Many crypto charts reset VWAP at 00:00 UTC (venue-dependent). Price vs VWAP is a common reference for intraday context – not a buy/sell command.",
      takeaway: "Know your chart’s VWAP reset (often 00:00 UTC).",
      mistake: "Assuming every exchange resets VWAP the same way.",
      longLbl: "Above VWAP",
      shortLbl: "Below VWAP",
      qs: [
        ["Crypto VWAP often resets at?", ["00:00 UTC", "Whenever you open the app", "Never"], 0, "Many charts use 00:00 UTC."],
        ["VWAP is?", ["Volume-weighted average", "A guaranteed TP", "An order type"], 0, "Average price weighted by volume."],
      ],
    },
    de: {
      title: "VWAP",
      lead: "Volumengewichteter Durchschnittspreis; Krypto oft Reset 00:00 UTC.",
      body: "VWAP gewichtet Preise nach Volumen. Viele Krypto-Charts resetten VWAP um 00:00 UTC (börsenabhängig). Preis vs VWAP ist Intraday-Kontext – kein Kauf-/Verkaufsbefehl.",
      takeaway: "Kenne den VWAP-Reset deines Charts (oft 00:00 UTC).",
      mistake: "Annehmen, jede Börse resettet VWAP gleich.",
      longLbl: "Über VWAP",
      shortLbl: "Unter VWAP",
      qs: [
        ["Krypto-VWAP reset oft um?", ["00:00 UTC", "App-Start", "Nie"], 0, "Viele Charts: 00:00 UTC."],
        ["VWAP ist?", ["Volumengewichteter Durchschnitt", "Garantiertes TP", "Order-Typ"], 0, "Nach Volumen gewichteter Preis."],
      ],
    },
  }],
  ["3.5", "atr", "ATR(14)", {
    en: {
      lead: "ATR measures typical range; example stops use 1–2×ATR as illustration only.",
      body: "Average True Range (14) summarizes recent volatility. Some learners sketch stops around 1–2×ATR as an example of scaling distance to volatility – that is an illustration for study, not a recommended rule or signal. ATR does not tell direction.",
      takeaway: "ATR = volatility size, not direction; 1–2×ATR is an example only.",
      mistake: "Copying 2×ATR stops blindly on every market.",
      longLbl: "Wide ATR",
      shortLbl: "Tight ATR",
      qs: [
        ["ATR measures?", ["Volatility / typical range", "Trend direction", "Funding"], 0, "ATR is about range size."],
        ["1–2×ATR stop mention here is?", ["A binding signal", "An example for study only", "Exchange law"], 1, "Illustration only – not advice."],
      ],
    },
    de: {
      title: "ATR(14)",
      lead: "ATR misst typische Range; Beispiel-Stops 1–2×ATR nur zur Illustration.",
      body: "Average True Range (14) fasst aktuelle Volatilität zusammen. Manche skizzieren Stops mit 1–2×ATR als Beispiel, Abstand an Volatilität zu skalieren – nur Lernillustration, keine empfohlene Regel oder Signal. ATR sagt keine Richtung.",
      takeaway: "ATR = Volatilitätsgröße, keine Richtung; 1–2×ATR nur Beispiel.",
      mistake: "2×ATR-Stops blind auf jedem Markt kopieren.",
      longLbl: "Weites ATR",
      shortLbl: "Enges ATR",
      qs: [
        ["ATR misst?", ["Volatilität / typische Range", "Trendrichtung", "Funding"], 0, "ATR betrifft die Range-Größe."],
        ["1–2×ATR-Stop hier ist?", ["Bindendes Signal", "Nur Lernbeispiel", "Börsengesetz"], 1, "Nur Illustration – keine Empfehlung."],
      ],
    },
  }],
  ["3.6", "bb", "Bollinger 20, 2", {
    en: {
      lead: "Bollinger Bands: 20-period MA with ±2 standard deviations.",
      body: "Bands widen when volatility rises and contract when it falls. Price tagging a band is common – it is not an automatic reverse signal. Squeeze and expansion describe volatility state.",
      takeaway: "Band touch ≠ reverse; bands map volatility around an MA.",
      mistake: "Fading every band touch without a risk plan.",
      longLbl: "Band expand",
      shortLbl: "Squeeze",
      qs: [
        ["Classic Bollinger settings often?", ["20, 2", "14, 7", "200, 1"], 0, "20-period MA ±2σ is classic."],
        ["Touching the band means?", ["Automatic reverse", "Price at a volatility envelope – not a signal", "Free entry"], 1, "Not an automatic trade."],
      ],
    },
    de: {
      title: "Bollinger 20, 2",
      lead: "Bollinger Bänder: 20er MA mit ±2 Standardabweichungen.",
      body: "Bänder weiten sich bei steigender Volatilität und ziehen sich zusammen bei fallender. Preis am Band ist üblich – kein automatisches Umkehrsignal. Squeeze und Expansion beschreiben den Volatilitätszustand.",
      takeaway: "Band-Touch ≠ Umkehr; Bänder kartieren Volatilität um eine MA.",
      mistake: "Jeden Band-Touch ohne Risikoplan fadern.",
      longLbl: "Band weitet",
      shortLbl: "Squeeze",
      qs: [
        ["Klassische Bollinger oft?", ["20, 2", "14, 7", "200, 1"], 0, "20er MA ±2σ ist klassisch."],
        ["Band berühren heißt?", ["Automatische Umkehr", "Preis an Volatilitäts-Hülle – kein Signal", "Gratis-Entry"], 1, "Kein Automatik-Trade."],
      ],
    },
  }],
  ["3.7", "lag", "Lagging tools & indicator clutter", {
    en: {
      lead: "Indicators lag; stacking ten of them rarely helps.",
      body: "Most classic indicators are transforms of past price/volume, so they lag. Adding many similar tools creates overlapping noise and false confidence. Prefer a few well-understood tools plus structure and risk – never ten indicators as a ‘system’.",
      takeaway: "Fewer clear tools beat a crowded indicator panel.",
      mistake: "Adding indicators until the chart ‘agrees’ with your bias.",
      longLbl: "Clean chart",
      shortLbl: "Indicator clutter",
      practice: false,
      qs: [
        ["Most classic indicators?", ["Lead the future perfectly", "Lag past price/volume", "Replace risk"], 1, "They transform the past."],
        ["Ten indicators at once?", ["Usually clearer", "Rarely helps – more noise", "Required by exchanges"], 1, "Clutter adds noise."],
      ],
    },
    de: {
      title: "Nachlaufende Tools & Indikator-Müll",
      lead: "Indikatoren hinken; zehn auf einmal helfen selten.",
      body: "Die meisten klassischen Indikatoren sind Transformationen von Preis/Volumen – sie hinken. Viele ähnliche Tools erzeugen überlappendes Rauschen und Scheinsicherheit. Lieber wenige verstandene Tools plus Struktur und Risiko – nie zehn Indikatoren als ‚System‘.",
      takeaway: "Wenige klare Tools schlagen ein volles Indikator-Panel.",
      mistake: "Indikatoren stapeln, bis der Chart dem Bias ‚zustimmt‘.",
      longLbl: "Sauberer Chart",
      shortLbl: "Indikator-Müll",
      practice: false,
      qs: [
        ["Klassische Indikatoren?", ["Zukunft perfekt voraus", "Hinken hinter Preis/Volumen", "Ersetzen Risiko"], 1, "Sie transformieren die Vergangenheit."],
        ["Zehn Indikatoren gleichzeitig?", ["Meist klarer", "Hilft selten – mehr Rauschen", "Von Börsen Pflicht"], 1, "Müll erzeugt Noise."],
      ],
    },
  }],
];
for (const row of S3) add(simpleCh(...row));

export { UI, STAGES, CHAPTERS, LANGS, add, simpleCh, ch, pack, L, OUT };
