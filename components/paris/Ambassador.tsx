import { T, Tbc, type MessageKey } from "./i18n";

const PARAGRAPHS: MessageKey[] = ["amb.p1", "amb.p2", "amb.p3", "amb.p4"];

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
            {PARAGRAPHS.map((k) => (
              <p key={k}>
                <T k={k} />
              </p>
            ))}
          </blockquote>
          <p className="sig">
            <b>
              <T k="amb.name" />
            </b>
            <T k="amb.title" />
          </p>
        </div>
      </div>
    </section>
  );
}
