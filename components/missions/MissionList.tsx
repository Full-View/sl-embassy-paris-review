"use client";

import { useEffect, useRef } from "react";
import { LOCALES, MISSIONS, REGIONS, SEARCH_TEXT, localName, type Mission } from "./data";
import { MissionLink } from "./MissionLink";

export type Filter = "all" | "live";

type Props = {
  lang: string;
  t: (key: string) => string;
  query: string;
  filter: Filter;
  /** Scroll to and highlight this card; `n` changes on every request so repeats still fire. */
  flash: { id: string; n: number } | null;
  onLocate: (m: Mission) => void;
};

const PIN = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);

export function MissionList({ lang, t, query, filter, flash, onLocate }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const s = query.trim().toLowerCase();
  const matches = (m: Mission) => (!s || SEARCH_TEXT[m.id].includes(s)) && (filter === "all" || !!m.live);

  const regions = REGIONS.map((r) => {
    const items = MISSIONS.filter((m) => m.r === r).sort(
      (a, b) => b.live - a.live || localName(a.city, lang).localeCompare(localName(b.city, lang), LOCALES[lang]),
    );
    return { r, total: items.length, shown: items.filter(matches) };
  });
  const anyShown = regions.some((g) => g.shown.length);

  // Cards fade up as they scroll into view, on first load only.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.remove("wait");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.12 },
    );
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".m"));
    cards.forEach((c, i) => {
      c.classList.add("wait");
      c.style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(c);
    });
    const clear = window.setTimeout(() => cards.forEach((c) => (c.style.transitionDelay = "")), 1500);
    return () => {
      io.disconnect();
      clearTimeout(clear);
      cards.forEach((c) => c.classList.remove("wait"));
    };
  }, []);

  useEffect(() => {
    if (!flash) return;
    const c = document.getElementById("m-" + flash.id);
    if (!c) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    c.classList.remove("wait");
    c.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    c.classList.remove("flash");
    void c.offsetWidth; // restart the animation
    c.classList.add("flash");
  }, [flash]);

  function head(m: Mission) {
    return (
      <>
        <div className="mt">
          <span className={`badge ${m.live ? "live" : "soon"}`}>{t(m.live ? "b_on" : "b_soon")}</span>
          <span className="type">{t("t_" + m.type)}</span>
        </div>
        <h3>{localName(m.city, lang)}</h3>
        <p className="cty">{localName(m.country, lang)}</p>
        {m.note && <p className="note">{t(m.note)}</p>}
      </>
    );
  }

  return (
    <div ref={rootRef}>
      {regions.map(({ r, total, shown }) =>
        shown.length ? (
          <section key={r} className="reg" data-r={r}>
            <div className="rh">
              <h2>{t("r_" + r)}</h2>
              <span className="cnt">{total}</span>
            </div>
            <div className="grid">
              {shown.map((m) =>
                m.live && m.url ? (
                  <MissionLink key={m.id} id={"m-" + m.id} className="m is-live" url={m.url}>
                    {head(m)}
                    <div className="mf">
                      <span className="go">
                        {t("visit")} <span className="arr" aria-hidden="true">→</span>
                      </span>
                    </div>
                  </MissionLink>
                ) : (
                  <div
                    key={m.id}
                    id={"m-" + m.id}
                    className="m"
                    role="button"
                    tabIndex={0}
                    onClick={() => onLocate(m)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onLocate(m);
                      }
                    }}
                  >
                    {head(m)}
                    <div className="mf">
                      <span className="go off">{t("soonl")}</span>
                      <span className="pin">
                        {PIN}
                        {t("pin")}
                      </span>
                    </div>
                  </div>
                ),
              )}
            </div>
          </section>
        ) : null,
      )}
      <p className="empty" style={{ display: anyShown ? "none" : "block" }}>
        {t("empty")}
      </p>
    </div>
  );
}
