import { Flag } from "./Flag";
import { T } from "./i18n";
import { Year } from "./Year";

/** `address` is the postal address, shown as written locally (not translated). */
export function Footer({ address }: { address: string }) {
  return (
    <>
      <Flag />
      <footer>
        <div className="wrap">
          <div>
            <b style={{ color: "#fff" }}>
              <T k="hero.title" />
            </b>
            <br />
            <span dir="ltr">{address}</span>
          </div>
          <div>
            <a href="/missions">
              <T k="footer.allMissions" />
            </a>{" "}
            ·{" "}
            <a href="https://statehouse.gov.sl" target="_blank" rel="noopener">
              State House
            </a>{" "}
            ·{" "}
            <a href="https://slid.gov.sl" target="_blank" rel="noopener">
              <T k="footer.immigration" />
            </a>{" "}
            ·{" "}
            <a href="https://sliepa.gov.sl" target="_blank" rel="noopener">
              SLIEPA
            </a>
          </div>
          <div className="by">
            © <Year /> <T k="footer.by" />
          </div>
        </div>
      </footer>
    </>
  );
}
