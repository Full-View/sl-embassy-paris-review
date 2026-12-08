"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { applyLangToDocument, isLang, saveLang } from "@/components/shared/languages";
import { CONTACT_MESSAGES, type ContactPageKey } from "./contactMessages";

/**
 * Keys used by the shared embassy components (header, hero, consular, invest, diaspora, footer).
 * Every embassy's English file must define all of them; the embassy's own sections add further keys.
 */
export type CommonKey =
  | "meta.title"
  | "lang"
  | "tr"
  | "draft"
  | "brand"
  | "brand.city"
  | "nav.label"
  | "nav.about"
  | "nav.consular"
  | "nav.invest"
  | "nav.diaspora"
  | "nav.news"
  | "nav.contact"
  | "hero.eyebrow"
  | "hero.title"
  | "hero.lead"
  | "hero.ctaConsular"
  | "hero.ctaInvest"
  | "hero.motto"
  | "consular.kicker"
  | "consular.title"
  | "consular.intro"
  | "consular.visa.title"
  | "consular.visa.body"
  | "consular.visa.link"
  | "consular.passports.title"
  | "consular.passports.body"
  | "consular.emergency.title"
  | "consular.emergency.body"
  | "consular.legal.title"
  | "consular.legal.body"
  | "consular.scam.title"
  | "consular.scam.body"
  | "invest.kicker"
  | "invest.title"
  | "invest.intro"
  | "invest.stat1.value"
  | "invest.stat1.label"
  | "invest.stat2.label"
  | "invest.stat3.label"
  | "invest.invest.title"
  | "invest.invest.body"
  | "invest.visit.title"
  | "invest.visit.body"
  | "invest.talk.title"
  | "invest.talk.body"
  | "invest.talk.link"
  | "diaspora.kicker"
  | "diaspora.title"
  | "diaspora.body"
  | "diaspora.tbc"
  | "form.name"
  | "form.email"
  | "form.phone"
  | "form.city"
  | "form.submit"
  | "form.demoAlert"
  | "form.sent"
  | "form.error"
  | "footer.allMissions"
  | "footer.immigration"
  | "footer.by";

/**
 * Extra keys needed only by the shared Consular section. An embassy with its own consular section (Paris)
 * can leave them out.
 */
export type ConsularCardKey =
  | "consular.passports.requirements"
  | "consular.passports.fees"
  | "consular.passports.time"
  | "consular.emergency.tbc"
  | "consular.legal.tbc";

/** Shape check for an embassy's English file: all common keys, plus any of its own. */
export type EmbassyMessages = Record<CommonKey, string> & Record<string, string>;
/** Add this to the shape check when the embassy uses the shared Consular section. */
export type SharedConsularMessages = Record<ConsularCardKey, string>;

type LangContextValue = {
  lang: string;
  t: (key: string) => string;
  setLang: (lang: string) => void;
};

const LangContext = createContext<LangContextValue>({ lang: "en", t: (k) => k, setLang: () => {} });

/**
 * Holds the page language for one embassy page. The first render is English (static HTML); the inline
 * script in the layout has already set <html lang> to the visitor's language, applied right after hydration.
 */
export function LangProvider({
  messages: embassyMessages,
  titleKey,
  children,
}: {
  messages: Record<string, Record<string, string>>;
  /** Optional key shown before the embassy name in the browser tab, e.g. "nav.contact" -> "Contact · Embassy…". */
  titleKey?: string;
  children: ReactNode;
}) {
  // Shared contact-page text first, so an embassy can override any of it.
  const messages = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(embassyMessages).map(([l, m]) => [l, { ...CONTACT_MESSAGES[l], ...m }]),
      ) as Record<string, Record<string, string>>,
    [embassyMessages],
  );
  const [langState, setLangState] = useState<string | null>(null);
  const lang = langState ?? "en";

  useEffect(() => {
    const initial = document.documentElement.lang;
    setLangState(isLang(initial) && messages[initial] ? initial : "en");
  }, [messages]);

  useEffect(() => {
    if (langState === null) return;
    const m = messages[langState];
    const title = titleKey ? `${m[titleKey] ?? messages.en[titleKey]} · ${m["meta.title"]}` : m["meta.title"];
    applyLangToDocument(langState, title);
  }, [langState, messages, titleKey]);

  const setLang = useCallback(
    (l: string) => {
      if (l === lang || !isLang(l) || !messages[l]) return;
      // Re-arm the fade-in so the new text animates on every switch.
      const root = document.documentElement;
      root.classList.remove("lang-anim");
      void root.offsetWidth;
      root.classList.add("lang-anim");
      setLangState(l);
      saveLang(l);
    },
    [lang, messages],
  );

  const t = useCallback((key: string) => messages[lang]?.[key] ?? messages.en[key] ?? key, [lang, messages]);
  const value = useMemo(() => ({ lang, t, setLang }), [lang, t, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

/** Untyped access; embassy folders re-export typed versions of these. */
export const useLangBase = () => useContext(LangContext);

export function TBase({ k }: { k: string }) {
  return <>{useLangBase().t(k)}</>;
}

/** Review notes ("to be confirmed") are no longer shown on the site. */
export function TbcBase(_props: { k: string }) {
  return null;
}

/** Keys every embassy page can use: the common ones plus the shared contact-page text. */
export type SharedKey = CommonKey | ConsularCardKey | ContactPageKey;

/** Typed helpers for the shared components. */
export const useLang = useLangBase as () => Omit<LangContextValue, "t"> & { t: (key: SharedKey) => string };
export const T = TBase as (props: { k: SharedKey }) => ReactNode;
export const Tbc = TbcBase as (props: { k: SharedKey }) => ReactNode;
