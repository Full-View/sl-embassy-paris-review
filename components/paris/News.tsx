"use client";

import { T, Tbc, useLang, type MessageKey } from "./i18n";

type Photo = { src: string; credit?: boolean };

const official: Photo[] = [
  { src: "official-01" },
  { src: "official-02" },
  { src: "official-03" },
  { src: "official-04", credit: true },
  { src: "official-05" },
  { src: "official-06" },
  { src: "official-07" },
  { src: "official-08" },
  { src: "official-09" },
  { src: "official-10" },
  { src: "official-11" },
  { src: "official-12", credit: true },
];

const community: Photo[] = [{ src: "community-01" }, { src: "community-02" }, { src: "community-03" }];

/** "official-04" -> "photo.official04" */
const captionKey = (src: string) => `photo.${src.replace("-", "")}` as MessageKey;

function Gallery({ photos }: { photos: Photo[] }) {
  const { t } = useLang();
  return (
    <div className="gallery">
      {photos.map((p) => (
        <figure key={p.src}>
          <img src={`/images/${p.src}.jpg`} alt={t(captionKey(p.src))} loading="lazy" />
          <figcaption>
            <T k={captionKey(p.src)} />
            {p.credit && (
              <span className="credit">
                <T k="creditFirstLady" />
              </span>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** News and photos in one section ("Actualités"). `#photos` still lands on the photo galleries. */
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
            <p className="date">
              <T k="news.item1.date" />
            </p>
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
              <T k="news.item3.title" />
            </h3>
            <p>
              <Tbc k="news.item3.bodyTbc" />
            </p>
          </article>
        </div>

        <h3 className="gh" id="photos">
          <T k="photos.official" />
        </h3>
        <Gallery photos={official} />
        <h3 className="gh">
          <T k="photos.community" />
        </h3>
        <Gallery photos={community} />
      </div>
    </section>
  );
}
