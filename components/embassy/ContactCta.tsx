import { ArrowRight, MessageSquare } from "lucide-react";
import { T } from "./i18n";

/** Call-to-action band at the end of an embassy page, leading to its contact page. Keeps the old #contact anchor. */
export function ContactCta({ href }: { href: string }) {
  return (
    <section id="contact" className="cta-section">
      <div className="wrap">
        <div className="cta">
          <span className="cta-ico" aria-hidden="true">
            <MessageSquare size={26} strokeWidth={1.8} />
          </span>
          <div className="cta-text">
            <h2>
              <T k="contactPage.cta" />
            </h2>
            <p>
              <T k="contactPage.ctaLead" />
            </p>
          </div>
          <a className="btn primary cta-btn" href={href}>
            <T k="nav.contact" />
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" className="flip-rtl" />
          </a>
        </div>
      </div>
    </section>
  );
}
