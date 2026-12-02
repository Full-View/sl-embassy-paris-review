"use client";

import { Send } from "lucide-react";
import { useNetlifyForm, type EmbassyId } from "./netlifyForm";
import { T, Tbc, useLang } from "./i18n";

// Submissions go to the service desk webhook as "contact" (see formsConfig.ts). Before launch: add a GDPR notice.
export function ContactForm({ embassy }: { embassy: EmbassyId }) {
  const { t } = useLang();
  const { status, onSubmit } = useNetlifyForm("contact", embassy);

  return (
    <form className="cp-form" onSubmit={onSubmit}>
      <p hidden>
        <label>
          Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="cp-row">
        <label>
          <span>
            <T k="form.name" />
          </span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>
            <T k="form.email" />
          </span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label>
        <span>
          <T k="contactPage.form.topic" />
        </span>
        <select name="topic" defaultValue="consular">
          <option value="consular">{t("nav.consular")}</option>
          <option value="invest">{t("nav.invest")}</option>
          <option value="diaspora">{t("nav.diaspora")}</option>
          <option value="other">{t("contactPage.form.topicOther")}</option>
        </select>
      </label>
      <label>
        <span>
          <T k="contactPage.form.message" />
        </span>
        <textarea name="message" rows={6} required />
      </label>
      <button type="submit" disabled={status === "sending"}>
        <Send size={18} strokeWidth={2} aria-hidden="true" className="flip-rtl" />
        <T k="contactPage.form.send" />
      </button>
      <p className="cp-note">
        <Tbc k="diaspora.tbc" />
      </p>
      {status === "sent" || status === "error" ? (
        <p className={`form-status form-status-${status}`} role="status">
          <T k={status === "sent" ? "form.sent" : "form.error"} />
        </p>
      ) : null}
    </form>
  );
}
