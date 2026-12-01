"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  LANG_STORAGE_KEY,
  LEADERS,
  MISSIONS,
  MISSION_BY_ID,
  REGIONS,
  isLang,
  isRtl,
  localName,
  translate,
  type Mission,
} from "./data";
import { Globe, type GlobeHandle } from "./Globe";
import { LanguageMenu } from "@/components/shared/LanguageMenu";
import { MissionLink } from "./MissionLink";
import { MissionList, type Filter } from "./MissionList";

const LIVE = MISSIONS.filter((m) => m.live && m.url);

const SILHOUETTE = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="8.5" r="4.5" />
    <path d="M3 24c0-5.5 4-9 9-9s9 3.5 9 9z" />
  </svg>
);

export function MissionsApp() {
  // null until the browser has told us which language to use (see the inline script in the layout).
  const [langState, setLangState] = useState<string | null>(null);
  const lang = langState ?? "en";
  const t = useCallback((key: string) => translate(lang, key), [lang]);

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [flash, setFlash] = useState<{ id: string; n: number } | null>(null);
  const globe = useRef<GlobeHandle>(null);

  useEffect(() => {
    const initial = document.documentElement.lang;
    setLangState(isLang(initial) ? initial : "en");
  }, []);

  useEffect(() => {
    if (langState === null) return;
    const root = document.documentElement;
    root.lang = langState;
    root.dir = isRtl(langState) ? "rtl" : "ltr";
    root.removeAttribute("data-lang-pending");
    document.title = translate(langState, "brand");
  }, [langState]);

  function changeLang(l: string) {
    setLangState(l);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, l);
    } catch {
      // Storage blocked: the choice still applies for this visit.
    }
  }

  function fly(id: string) {
    if (window.innerWidth < 900) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("gw-anchor")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    }
    if (id === "?") globe.current?.surprise();
    else globe.current?.select(MISSION_BY_ID[id]);
  }

  function showInList(m: Mission) {
    setQuery("");
    setFilter("all");
    setFlash({ id: m.id, n: Date.now() });
  }

  const tr = t("tr");

  return (
    <>
      <div className="draft">{t("draft")}</div>
      <div className="trn" hidden={!tr}>
        {tr}
      </div>

      <header>
        <div className="flag">
          <i />
          <i />
          <i />
        </div>
        <div className="bar">
          <div className="brand">
            <span className="emblem" aria-hidden="true" />
            <span>
              <b>{t("brand")}</b>
              <small>{t("rep")}</small>
            </span>
          </div>
          <LanguageMenu lang={lang} t={t} onChange={changeLang} />
        </div>
      </header>

      <div className="hero">
        <div className="in">
          <div className="hc">
            <p className="eyebrow">{t("rep")}</p>
            <h1>{t("h1")}</h1>
            <p className="lead">{t("lead")}</p>
            <div className="leaders">
              <p className="lh">{t("lead_h")}</p>
              <div className="lrow">
                {LEADERS.map((p) => (
                  <div key={p.name} className="ldr">
                    <span className="por">
                      {p.img ? (
                        <img src={p.img} alt={p.name} />
                      ) : (
                        <span role="img" aria-label={p.name}>
                          {SILHOUETTE}
                        </span>
                      )}
                    </span>
                    <span>
                      <b>{p.name}</b>
                      <small>{t(p.role)}</small>
                    </span>
                  </div>
                ))}
              </div>
              <p className="lnote">{t("port")}</p>
            </div>
            <div className="stats">
              <div className="stat">
                <CountUp n={MISSIONS.length} />
                <span>{t("s1")}</span>
              </div>
              <div className="stat">
                <CountUp n={LIVE.length} />
                <span>{t("s2")}</span>
              </div>
              <div className="stat">
                <CountUp n={REGIONS.length} />
                <span>{t("s3")}</span>
              </div>
            </div>
            <div className="fly">
              {["paris", "brussels"].map((id) => (
                <button key={id} type="button" onClick={() => fly(id)}>
                  {t("fly").replace("{c}", localName(MISSION_BY_ID[id].city, lang))}
                </button>
              ))}
              <button type="button" className="sur" onClick={() => fly("?")}>
                {t("sur")}
              </button>
            </div>
          </div>
          <div className="gcol" id="gw-anchor">
            <Globe ref={globe} lang={lang} t={t} onShowInList={showInList} />
            <p className="ghint">{t("hint")}</p>
          </div>
        </div>
      </div>

      <div className="tools">
        <div className="tbox">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("ph")}
            aria-label={t("ph")}
          />
          <div className="chips" role="group">
            {(["all", "live"] as const).map((f) => (
              <button
                key={f}
                type="button"
                className="chip"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {t(f === "all" ? "all" : "on")}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main>
        <MissionList
          lang={lang}
          t={t}
          query={query}
          filter={filter}
          flash={flash}
          onLocate={(m) => globe.current?.focus(m)}
        />
        <p className="src">{t("src")}</p>
      </main>

      <div className="flag">
        <i />
        <i />
        <i />
      </div>
      <footer>
        <div className="wrap">
          <b style={{ color: "#fff" }}>{t("brand")}</b>
          <span style={{ opacity: 0.7 }}>{t("by")}</span>
        </div>
      </footer>

      <Toast t={t} lang={lang} />
    </>
  );
}

/** Counts up from 0 on first load. */
function CountUp({ n }: { n: number }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(n);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 1100);
      setValue(Math.round(n * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [n]);
  return <b>{value}</b>;
}

/** "Now online" announcement that slides in shortly after load. */
function Toast({ t, lang }: { t: (key: string) => string; lang: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setShow(true), window.innerWidth < 600 ? 4500 : 2200);
    return () => clearTimeout(id);
  }, []);
  return (
    <div className={show ? "toast show" : "toast"} role="status">
      <span className="tdot" aria-hidden="true" />
      <div>
        <b>{t("tt")}</b>
        <p>{t("tx")}</p>
        <div className="tl">
          {LIVE.map((m) => (
            <MissionLink key={m.id} url={m.url!}>
              {localName(m.city, lang)} <span className="arr" aria-hidden="true">→</span>
            </MissionLink>
          ))}
        </div>
      </div>
      <button type="button" className="x" aria-label={t("close")} onClick={() => setShow(false)}>
        ×
      </button>
    </div>
  );
}
