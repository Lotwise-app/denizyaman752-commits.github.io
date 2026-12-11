/** Shared helpers for the knowledge content modules. */
export const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];

/** One string in all 7 languages (order: en, de, tr, ar, es, ru, pt). */
export function L(en, de, tr, ar, es, ru, pt) {
  return { en, de, tr, ar, es, ru, pt };
}

/** Same text in every language (symbols, numbers, proper names). */
export function same(s) {
  return L(s, s, s, s, s, s, s);
}
