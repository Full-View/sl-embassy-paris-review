import { T, Tbc } from "./i18n";

const socials = ["Facebook", "X", "Instagram", "LinkedIn", "YouTube"];
const subhead = { fontFamily: "var(--serif)", fontWeight: 400, fontSize: 24, margin: "0 0 8px" } as const;

export function Contact() {
  return (
    <section id="contact">
      <div className="wrap contact">
        <div>
          <p className="kicker">
            <T k="contact.kicker" />
          </p>
          <h2>
            <T k="contact.title" />
          </h2>
          <dl className="info">
            <dt>
              <T k="contact.address" />
            </dt>
            <dd>
              {/* Postal address stays as written locally so it works on letters and in maps */}
              <span dir="ltr">
                Avenue de Tervueren 410
                <br />
                1150 Brussels, Belgium
              </span>
              <br />
              <a
                href="https://www.google.com/maps/search/?api=1&query=Avenue+de+Tervuren+410+1150+Brussels"
                target="_blank"
                rel="noopener"
              >
                <T k="contact.maps" />
              </a>
            </dd>
            <dt>
              <T k="contact.phone" />
            </dt>
            <dd>
              <a href="tel:+3227710053" dir="ltr">
                +32 2 771 00 53
              </a>
            </dd>
            <dt>
              <T k="contact.email" />
            </dt>
            <dd>
              <a href="mailto:info@be.slembassy.gov.sl" dir="ltr">
                info@be.slembassy.gov.sl
              </a>
              <br />
              <Tbc k="contact.emailTbc" />
            </dd>
            <dt>
              <T k="contact.ambOffice" />
            </dt>
            <dd>
              <a href="mailto:ambassador@sierraleoneembassy.brussels" dir="ltr">
                ambassador@sierraleoneembassy.brussels
              </a>
            </dd>
            <dt>
              <T k="contact.hours" />
            </dt>
            <dd>
              <T k="contact.hoursValue" />
            </dd>
          </dl>
        </div>
        <div>
          <h3 style={subhead}>
            <T k="contact.follow.title" />
          </h3>
          <p style={{ color: "var(--muted)" }}>
            <T k="contact.follow.body" />
          </p>
          <div className="social">
            {socials.map((s) => (
              <a key={s} href="#" className="tbc">
                {s}
              </a>
            ))}
          </div>
          <p style={{ marginTop: 22, fontSize: 15, color: "var(--muted)" }}>
            <T k="contact.honorary" /> <Tbc k="contact.honoraryTbc" />
          </p>
        </div>
      </div>
    </section>
  );
}
