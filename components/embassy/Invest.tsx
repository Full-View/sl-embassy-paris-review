import { ArrowRight } from "lucide-react";
import { T, type CommonKey } from "./i18n";

const stats: { value: CommonKey | string; label: CommonKey }[] = [
  { value: "invest.stat1.value", label: "invest.stat1.label" },
  { value: "~75%", label: "invest.stat2.label" },
  { value: "UNESCO", label: "invest.stat3.label" },
];

const cards: { k: "invest" | "visit" | "talk"; green: boolean }[] = [
  { k: "invest", green: false },
  { k: "visit", green: true },
  { k: "talk", green: false },
];

/**
 * `contactHref` is where "Get in touch" leads (the embassy's contact page).
 * `showSliepa` (default true) shows the sliepa.gov.sl link under "Invest".
 */
export function Invest({ contactHref, showSliepa = true }: { contactHref: string; showSliepa?: boolean }) {
  return (
    <section className="alt" id="invest">
      <div className="wrap">
        <p className="kicker">
          <T k="invest.kicker" />
        </p>
        <h2>
          <T k="invest.title" />
        </h2>
        <p className="intro">
          <T k="invest.intro" />
        </p>

        <div className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <b>{s.value.startsWith("invest.") ? <T k={s.value as CommonKey} /> : s.value}</b>
              <span>
                <T k={s.label} />
              </span>
            </div>
          ))}
        </div>

        <div className="grid g3">
          {cards.map((c) => (
            <div key={c.k} className={c.green ? "card green" : "card"}>
              <h3>
                <T k={`invest.${c.k}.title`} />
              </h3>
              <p>
                <T k={`invest.${c.k}.body`} />
              </p>
              {c.k === "invest" && showSliepa && (
                <p>
                  <a href="https://sliepa.gov.sl" target="_blank" rel="noopener">
                    sliepa.gov.sl
                  </a>
                </p>
              )}
              {c.k === "talk" && (
                <p>
                  <a href={contactHref} className="arrow-link">
                    <T k="invest.talk.link" />
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" className="flip-rtl" />
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
