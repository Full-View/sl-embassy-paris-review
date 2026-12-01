import { T, Tbc } from "./i18n";
import { RegisterForm } from "./RegisterForm";

export function Diaspora() {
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
        <RegisterForm />
      </div>
    </section>
  );
}
