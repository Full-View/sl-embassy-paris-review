"use client";

import type { ComponentType } from "react";
import { BelgiumFlag, EuFlag, GreeceFlag, HolySeeFlag, LuxembourgFlag, NetherlandsFlag } from "./Flags";
import { T, useLang, type MessageKey } from "./i18n";

type Accreditation = {
  id: "be" | "eu" | "nl" | "lu" | "gr" | "va";
  Flag: ComponentType<{ label: string }>;
  host?: boolean;
  extra?: boolean;
};

const ACCREDITATIONS: Accreditation[] = [
  { id: "be", Flag: BelgiumFlag, host: true },
  { id: "eu", Flag: EuFlag },
  { id: "nl", Flag: NetherlandsFlag, extra: true },
  { id: "lu", Flag: LuxembourgFlag },
  { id: "gr", Flag: GreeceFlag },
  { id: "va", Flag: HolySeeFlag },
];

const key = (id: Accreditation["id"], field: string) => `acc.${id}.${field}` as MessageKey;

/** "About" section for Brussels: the six countries and institutions the Ambassador is accredited to. */
export function Accreditations() {
  const { t } = useLang();
  return (
    <section id="about" className="acc-section">
      <div className="wrap">
        <div className="acc-head">
          <div>
            <p className="kicker">
              <T k="about.kicker" />
            </p>
            <h2>
              <T k="about.title" />
            </h2>
            <p className="intro">
              <T k="about.intro" />
            </p>
          </div>
          <div className="acc-count">
            <b>{ACCREDITATIONS.length}</b>
            <span>
              <T k="acc.count" />
            </span>
          </div>
        </div>
        <div className="acc-grid">
          {ACCREDITATIONS.map(({ id, Flag, host, extra }) => (
            <article key={id} className="acc">
              <div className="acc-flag">
                <Flag label={t(key(id, "flag"))} />
                {host && (
                  <span className="acc-badge">
                    <T k="acc.host" />
                  </span>
                )}
              </div>
              <div className="acc-body">
                <h3>
                  <T k={key(id, "name")} />
                </h3>
                <p className="acc-date">
                  <T k={key(id, "date")} />
                </p>
                <p className="acc-cred">
                  <T k={key(id, "cred")} />
                </p>
                {extra && (
                  <p className="acc-extra">
                    <T k={key(id, "extra")} />
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
