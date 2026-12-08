"use client";

import { LanguageMenu } from "@/components/shared/LanguageMenu";
import { Flag } from "./Flag";
import { TBase, useLang } from "./i18n";

/** Page sections that can appear in the nav; the label key is `nav.<id>`. */
export type NavSection = "about" | "consular" | "invest" | "diaspora" | "photos" | "news" | "staff" | "contact";

export function DraftBar() {
  const { t } = useLang();
  const tr = t("tr");
  return (
    <>
      {/* Draft-translation notice, shown for languages that still need native-speaker review */}
      <div className="trn" hidden={!tr}>
        {tr}
      </div>
    </>
  );
}

/**
 * Site header. `base` is the embassy's home path (e.g. "/" or "/brussels"): sections link to `<base>#<id>`, so they work
 * from the contact page too, and "contact" links to the separate `<base>/contact` page.
 * `emblemSrc` replaces the round tricolour badge with an image (e.g. the coat of arms).
 */
export function Header({
  base,
  sections,
  current,
  emblemSrc,
}: {
  base: string;
  sections: NavSection[];
  current?: NavSection;
  emblemSrc?: string;
}) {
  const { lang, t, setLang } = useLang();
  return (
    <header className="top">
      <Flag />
      <div className="bar">
        <a className="brand" href={`${base}#top`}>
          {emblemSrc ? (
            <img className="emblem-img" src={emblemSrc} alt="" width={46} height={46} />
          ) : (
            <span className="emblem" aria-hidden="true" />
          )}
          <span>
            <b>{t("brand")}</b>
            <small>{t("brand.city")}</small>
          </span>
        </a>
        <nav className="links" aria-label={t("nav.label")}>
          {sections.map((id) => (
            <a
              key={id}
              href={id === "contact" ? `${base.replace(/\/$/, "")}/contact` : `${base}#${id}`}
              aria-current={current === id ? "page" : undefined}
            >
              <TBase k={`nav.${id}`} />
            </a>
          ))}
        </nav>
        <LanguageMenu lang={lang} t={(k) => t(k as "lang")} onChange={setLang} />
      </div>
    </header>
  );
}
