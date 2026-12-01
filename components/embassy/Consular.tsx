import { BookUser, FileText, Info, Plane, ShieldAlert, Stamp } from "lucide-react";
import { T, TBase, Tbc } from "./i18n";

const ICON = { size: 22, strokeWidth: 1.8, "aria-hidden": true } as const;

/**
 * Consular services. `notice` optionally adds an information box above the scam warning,
 * using the keys `<notice>.title` and `<notice>.body` from the embassy's own messages.
 */
export function Consular({ notice }: { notice?: string }) {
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
              <a href="https://slid.gov.sl" target="_blank" rel="noopener">
                <T k="consular.visa.link" />
              </a>
            </p>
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
              <li className="tbc">
                <T k="consular.passports.requirements" />
              </li>
              <li className="tbc">
                <T k="consular.passports.fees" />
              </li>
              <li className="tbc">
                <T k="consular.passports.time" />
              </li>
            </ul>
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
              <Tbc k="consular.emergency.tbc" />
            </p>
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
            <p>
              <Tbc k="consular.legal.tbc" />
            </p>
          </div>
        </div>

        {notice && (
          <div className="notice">
            <Info className="notice-ico" size={20} strokeWidth={2} aria-hidden="true" />
            <strong>
              <TBase k={`${notice}.title`} />
            </strong>{" "}
            <TBase k={`${notice}.body`} />
          </div>
        )}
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
