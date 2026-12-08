import { T, Tbc } from "./i18n";
import type { EmbassyId } from "./netlifyForm";
import { RegisterForm } from "./RegisterForm";

/**
 * `embassy` is recorded with each registration so it reaches the right embassy.
 * `extended` asks for addresses in France and Sierra Leone and a contact in Sierra Leone (see RegisterForm).
 */
export function Diaspora({ embassy, extended }: { embassy: EmbassyId; extended?: boolean }) {
  return (
    <section id="diaspora">
      <div className="wrap contact">
        <div>
          <p className="kicker">
            <T k="diaspora.kicker" />
          </p>
          <h2>
            <T k="diaspora.title" />
          </h2>
          <p>
            <T k="diaspora.body" />
          </p>
          <p>
            <Tbc k="diaspora.tbc" />
          </p>
        </div>
        <RegisterForm embassy={embassy} extended={extended} />
      </div>
    </section>
  );
}
