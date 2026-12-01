"use client";

import { useEffect, useRef, useState } from "react";
import { LANGS } from "./languages";

type Props = { lang: string; t: (key: string) => string; onChange: (lang: string) => void };

export function LanguageMenu({ lang, t, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = LANGS.find(([code]) => code === lang)?.[1] ?? "English";

  return (
    <div className="lp" ref={rootRef}>
      <button
        type="button"
        className="lbtn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={t("lang")}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19M12 2.5c2.8 3 2.8 16 0 19M12 2.5c-2.8 3-2.8 16 0 19" />
        </svg>
        <span>{current}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 14, height: 14 }} aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div className={open ? "lmenu show" : "lmenu"} role="menu" hidden={!open}>
        {LANGS.map(([code, label]) => (
          <button
            key={code}
            type="button"
            role="menuitem"
            lang={code}
            aria-current={code === lang ? "true" : "false"}
            onClick={() => {
              onChange(code);
              setOpen(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
