import { T, Tbc } from "./i18n";

export function Ambassador() {
  return (
    <section className="alt" id="ambassador">
      <div className="wrap welcome">
        <div className="portrait">
          <Tbc k="amb.portraitTbc" />
        </div>
        <div>
          <p className="kicker">
            <T k="amb.kicker" />
          </p>
          <blockquote>
            <Tbc k="amb.draftTbc" /> <T k="amb.quote" />
          </blockquote>
          <p className="sig">
            <b>
              <T k="amb.name" />
            </b>
            <T k="amb.title" />
          </p>
          <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 18 }}>
            <T k="amb.staff" />
          </p>
        </div>
      </div>
    </section>
  );
}
