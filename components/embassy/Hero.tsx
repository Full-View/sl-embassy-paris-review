import { T, TBase } from "./i18n";

/** Hero banner. Background image comes from the page's CSS class (e.g. `.hero.paris`). */
export function Hero({ variant, creditKey }: { variant: string; creditKey?: string }) {
  return (
    <div className={`hero ${variant}`}>
      <div className="in">
        <p className="eyebrow">
          <T k="hero.eyebrow" />
        </p>
        <h1>
          <T k="hero.title" />
        </h1>
        <p className="lead">
          <T k="hero.lead" />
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
        {creditKey && (
          <p style={{ fontSize: 12, opacity: 0.7, margin: "18px 0 0" }}>
            <TBase k={creditKey} />
          </p>
        )}
      </div>
    </div>
  );
}
