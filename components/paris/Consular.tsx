import { ArrowRight, BookUser, FileText, Plane, ShieldAlert, Stamp } from "lucide-react";
import { T, Tbc, type MessageKey } from "./i18n";

const ICON = { size: 22, strokeWidth: 1.8, "aria-hidden": true } as const;

const LEGALISED: MessageKey[] = [
  "consular.legal.civil",
  "consular.legal.academic",
  "consular.legal.adoption",
  "consular.legal.affidavits",
];

function ContactLink() {
  return (
    <p>
      <a href="/contact" className="arrow-link">
        <T k="consular.contactLink" />
        <ArrowRight size={16} strokeWidth={2} aria-hidden="true" className="flip-rtl" />
      </a>
    </p>
  );
}

/**
 * Paris consular services. Passports are issued only in Freetown, so the Embassy offers consular cards and
 * documents in lieu of passport instead; requirements and fees are given by the Embassy on request.
 */
export function Consular() {
  return (
    <section id="consular">
      <div className="wrap">
        <p className="kicker">
          <T k="consular.kicker" />
        </p>
        <h2>
          <T k="consular.title" />
        </h2>
        <p className="intro">
          <T k="consular.intro" />
        </p>

        <div className="grid g2">
          <div className="card">
            <div className="ico">
              <Plane {...ICON} />
            </div>
            <h3>
              <T k="consular.visa.title" />
            </h3>
            <p>
              <T k="consular.visa.body" />
            </p>
            <p>
              <T k="consular.visa.embassy" /> <Tbc k="consular.visa.tbc" />
            </p>
            <p>
              <a href="https://slid.gov.sl" target="_blank" rel="noopener">
                <T k="consular.visa.link" />
              </a>
            </p>
            <ContactLink />
          </div>

          <div className="card green">
            <div className="ico">
              <BookUser {...ICON} />
            </div>
            <h3>
              <T k="consular.passports.title" />
            </h3>
            <p>
              <T k="consular.passports.body" />
            </p>
            <ul>
              <li>
                <T k="consular.passports.card" />
              </li>
              <li>
                <T k="consular.passports.lieu" />
              </li>
            </ul>
            <ContactLink />
          </div>

          <div className="card">
            <div className="ico">
              <FileText {...ICON} />
            </div>
            <h3>
              <T k="consular.emergency.title" />
            </h3>
            <p>
              <T k="consular.emergency.body" />
            </p>
            <p>
              <T k="consular.emergency.contact" />
            </p>
            <ContactLink />
          </div>

          <div className="card green">
            <div className="ico">
              <Stamp {...ICON} />
            </div>
            <h3>
              <T k="consular.legal.title" />
            </h3>
            <p>
              <T k="consular.legal.body" />
            </p>
            <ul>
              {LEGALISED.map((k) => (
                <li key={k}>
                  <T k={k} />
                </li>
              ))}
            </ul>
            <ContactLink />
          </div>
        </div>

        <div className="notice warn">
          <ShieldAlert className="notice-ico" size={20} strokeWidth={2} aria-hidden="true" />
          <strong>
            <T k="consular.scam.title" />
          </strong>{" "}
          <T k="consular.scam.body" />
        </div>
      </div>
    </section>
  );
}
