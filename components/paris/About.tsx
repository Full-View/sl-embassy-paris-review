"use client";

import { Handshake, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { Person } from "./Person";
import { T, useLang, type MessageKey } from "./i18n";

const pillars: { Icon: LucideIcon; green: boolean; k: "diplomacy" | "trade" | "citizens" }[] = [
  { Icon: Handshake, green: false, k: "diplomacy" },
  { Icon: TrendingUp, green: true, k: "trade" },
  { Icon: Users, green: false, k: "citizens" },
];

/** Head of State, Vice President and Ambassador. Add `photo` paths once the official portraits arrive. */
const leaders: { name: MessageKey; role: MessageKey; photo?: string }[] = [
  { name: "leaders.president.name", role: "leaders.president.role", photo: "/images/president.jpeg" },
  { name: "leaders.vp.name", role: "leaders.vp.role", photo: "/images/vice-president.jpg" },
  { name: "amb.name", role: "amb.title", photo: "/images/Ambassador_paris.jpeg" },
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
            <T k="about.featureCaption" /> <span className="credit">{t("about.featureCredit")}</span>
          </figcaption>
        </figure>

        <h3 className="gh">
          <T k="leaders.title" />
        </h3>
        <div className="people">
          {leaders.map((p) => (
            <Person key={p.name} {...p} />
          ))}
        </div>

        <div className="grid g3" style={{ marginTop: 40 }}>
          {pillars.map((p) => (
            <div key={p.k} className={p.green ? "card green" : "card"}>
              <div className="ico">
                <p.Icon size={22} strokeWidth={1.8} aria-hidden="true" />
              </div>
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
