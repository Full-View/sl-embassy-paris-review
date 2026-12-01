"use client";

import { T, Tbc, useLang, type MessageKey } from "./i18n";

const pillars: { icon: string; green: boolean; k: "diplomacy" | "trade" | "citizens" }[] = [
  { icon: "🤝", green: false, k: "diplomacy" },
  { icon: "📈", green: true, k: "trade" },
  { icon: "🛂", green: false, k: "citizens" },
];

export function About() {
  const { t } = useLang();
  return (
    <section id="about">
      <div className="wrap">
        <p className="kicker">
          <T k="about.kicker" />
        </p>
        <h2>
          <T k="about.title" />
        </h2>
        <p className="intro">
          <T k="about.intro" />
        </p>

        <figure className="feature">
          <img src="/images/credence.jpg" alt={t("about.featureCaption")} />
          <figcaption>
            <T k="about.featureCaption" /> <Tbc k="about.featureTbc" />
          </figcaption>
        </figure>

        <div className="grid g3">
          {pillars.map((p) => (
            <div key={p.k} className={p.green ? "card green" : "card"}>
              <div className="ico">{p.icon}</div>
              <h3>
                <T k={`about.${p.k}.title` as MessageKey} />
              </h3>
              <p>
                <T k={`about.${p.k}.body` as MessageKey} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
