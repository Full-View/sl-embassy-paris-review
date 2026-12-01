import { T, Tbc } from "./i18n";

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
          <article className="card">
            <p className="date">2025</p>
            <h3>
              <T k="news.item1.title" />
            </h3>
            <p>
              <T k="news.item1.body" />
            </p>
          </article>
          <article className="card">
            <p className="date">
              <T k="news.item2.date" />
            </p>
            <h3>
              <T k="news.item2.title" />
            </h3>
            <p>
              <T k="news.item2.body" />
            </p>
          </article>
          <article className="card">
            <p className="date">
              <Tbc k="news.item3.dateTbc" />
            </p>
            <h3>
              <Tbc k="news.item3.titleTbc" />
            </h3>
            <p>
              <T k="news.item3.body" />
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
