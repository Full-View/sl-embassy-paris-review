/** Languages offered across the whole site (homepage and embassy pages). */
export const LANGS: [code: string, label: string][] = [
  ["en", "English"],
  ["fr", "Français"],
  ["ar", "العربية"],
  ["zh", "中文"],
  ["ru", "Русский"],
  ["es", "Español"],
  ["de", "Deutsch"],
  ["ko", "한국어"],
  ["fa", "فارسی"],
  ["tr", "Türkçe"],
  ["kri", "Krio"],
];

export const LANG_CODES = LANGS.map(([code]) => code);
export const RTL_LANGS = ["ar", "fa"];

/** One saved choice for the whole site, so the language carries over between pages. */
export const LANG_STORAGE_KEY = "slm-lang";

export const LOCALES: Record<string, string> = {
  en: "en-GB",
  kri: "en-GB",
  fr: "fr-FR",
  ar: "ar",
  zh: "zh-CN",
  ru: "ru-RU",
  es: "es-ES",
  de: "de-DE",
  ko: "ko-KR",
  fa: "fa-IR",
  tr: "tr-TR",
};

export const isLang = (l: string | null | undefined): l is string => !!l && LANG_CODES.includes(l);
export const isRtl = (l: string) => RTL_LANGS.includes(l);

/**
 * Inline script for <head>: runs before first paint. Picks the saved language, else the browser's,
 * else English, and sets lang/dir so right-to-left languages lay out correctly from the start.
 * For non-English visitors the page stays hidden (html[data-lang-pending]) until React has swapped in
 * the translated text, with a 2.5 s safety net.
 */
export const INITIAL_LANG_SCRIPT = `(function(){var r=document.documentElement,L=${JSON.stringify(LANG_CODES)},l="";try{l=localStorage.getItem(${JSON.stringify(LANG_STORAGE_KEY)})||""}catch(e){}if(L.indexOf(l)<0){l=(navigator.language||"en").toLowerCase().split("-")[0];if(L.indexOf(l)<0)l="en"}r.lang=l;r.dir=${JSON.stringify(RTL_LANGS)}.indexOf(l)>-1?"rtl":"ltr";if(l!=="en"){r.setAttribute("data-lang-pending","");setTimeout(function(){r.removeAttribute("data-lang-pending")},2500)}})();`;

/** Save the visitor's choice; ignored if storage is blocked. */
export function saveLang(l: string) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, l);
  } catch {
    // Private mode etc.: the choice still applies for this visit.
  }
}

/** Apply a language to the document and reveal the page if it was waiting for it. */
export function applyLangToDocument(l: string, title: string) {
  const root = document.documentElement;
  root.lang = l;
  root.dir = isRtl(l) ? "rtl" : "ltr";
  root.removeAttribute("data-lang-pending");
  document.title = title;
}
