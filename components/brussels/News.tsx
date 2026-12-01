import { T, type MessageKey } from "./i18n";

const ITEMS = [1, 2, 3] as const;
const key = (n: number, field: "date" | "title" | "body") => `news.item${n}.${field}` as MessageKey;

export function News() {
  return (
    <section className="alt news" id="news">
      <div className="wrap">
        <p className="kicker">
          <T k="news.kicker" />
        </p>
        <h2>
          <T k="news.title" />
        </h2>
        <div className="grid g3" style={{ marginTop: 28 }}>
          {ITEMS.map((n) => (
            <article key={n} className="card">
              <p className="date">
                <T k={key(n, "date")} />
              </p>
              <h3>
                <T k={key(n, "title")} />
              </h3>
              <p>
                <T k={key(n, "body")} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
