"use client";

import { COAT_OF_ARMS_SRC, SierraLeoneFlag } from "./Emblems";
import { T, Tbc, useLang } from "./i18n";

/** Paris hero: the photo sits above the text, and the text carries the coat of arms and the national flag. */
export function Hero() {
  const { t } = useLang();
  return (
    <div className="hero paris">
      <figure className="hero-photo">
        <img src="/images/hero-bio-macron.jpg" alt={t("hero.photoAlt")} />
        <figcaption>
          <T k="creditStateHouse" />
        </figcaption>
      </figure>
      <div className="in">
        <div className="hero-emblems">
          <img src={COAT_OF_ARMS_SRC} alt={t("hero.coatOfArms")} width={84} height={84} />
          <SierraLeoneFlag className="hero-flag" label={t("hero.flag")} />
        </div>
        <p className="eyebrow">
          <T k="hero.eyebrow" />
        </p>
        <h1>
          <T k="hero.title" />
        </h1>
        <p className="lead">
          <T k="hero.lead" />
        </p>
        <p className="accredited">
          <T k="hero.accredited" /> <Tbc k="hero.accreditedTbc" />
        </p>
        <div className="btns">
          <a className="btn primary" href="#consular">
            <T k="hero.ctaConsular" />
          </a>
          <a className="btn ghost" href="#invest">
            <T k="hero.ctaInvest" />
          </a>
        </div>
        <p className="motto">
          <T k="hero.motto" />
        </p>
      </div>
    </div>
  );
}
