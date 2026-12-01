"use client";

import type { ReactNode } from "react";
import { LangProvider, TBase, TbcBase, useLangBase } from "@/components/embassy/i18n";
import { ar } from "./ar";
import { de } from "./de";
import { en, type MessageKey, type Messages } from "./en";
import { es } from "./es";
import { fa } from "./fa";
import { fr } from "./fr";
import { kri } from "./kri";
import { ko } from "./ko";
import { ru } from "./ru";
import { tr } from "./tr";
import { zh } from "./zh";

export type { MessageKey } from "./en";

const MESSAGES: Record<string, Messages> = { en, fr, ar, zh, ru, es, de, ko, fa, tr, kri };

export function BrusselsLangProvider({ children, titleKey }: { children: ReactNode; titleKey?: string }) {
  return (
    <LangProvider messages={MESSAGES} titleKey={titleKey}>
      {children}
    </LangProvider>
  );
}

// Typed versions for the Brussels-only sections: a misspelt key is a type error.
export const useLang = useLangBase as () => {
  lang: string;
  t: (key: MessageKey) => string;
  setLang: (lang: string) => void;
};
export const T = TBase as (props: { k: MessageKey }) => ReactNode;
export const Tbc = TbcBase as (props: { k: MessageKey }) => ReactNode;
