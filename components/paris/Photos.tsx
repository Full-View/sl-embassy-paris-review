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

export function Photos() {
  return (
    <section id="photos">
      <div className="wrap">
        <p className="kicker">
          <T k="photos.kicker" />
        </p>
        <h2>
          <T k="photos.title" />
        </h2>
        <p className="intro">
          <Tbc k="photos.tbc" />
        </p>
        <h3 className="gh">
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
