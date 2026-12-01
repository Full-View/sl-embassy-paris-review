import { T, Tbc } from "./i18n";

const socials = ["Facebook", "X", "Instagram", "LinkedIn", "WhatsApp", "YouTube"];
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
              {/* Postal address stays in French so it works on letters and in maps */}
              <span dir="ltr" lang="fr">
                7 ter rue Léonard de Vinci
                <br />
                75116 Paris, France
              </span>
              <br />
              <a
                href="https://www.google.com/maps/search/?api=1&query=7+ter+rue+L%C3%A9onard+de+Vinci+75116+Paris"
                target="_blank"
                rel="noopener"
              >
                <T k="contact.maps" />
              </a>
            </dd>
            <dt>
              <T k="contact.email" />
            </dt>
            <dd>
              <a href="mailto:head.chancery@fr.slembassy.gov.sl" dir="ltr">
                head.chancery@fr.slembassy.gov.sl
              </a>
              <br />
              <Tbc k="contact.emailTbc" />
            </dd>
            <dt>
              <T k="contact.phone" />
            </dt>
            <dd>
              <Tbc k="contact.phoneTbc" />
            </dd>
            <dt>
              <T k="contact.hours" />
            </dt>
            <dd>
              <Tbc k="contact.hoursTbc" />
            </dd>
            <dt>
              <T k="contact.head" />
            </dt>
            <dd>
              <T k="contact.headName" />
              <br />
              <T k="contact.headRole" />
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
        </div>
      </div>
    </section>
  );
}
