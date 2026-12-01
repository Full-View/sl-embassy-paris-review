"use client";

import { Send } from "lucide-react";
import type { FormEvent } from "react";
import { T, Tbc, useLang } from "./i18n";

// Demo only. Before launch: connect to the Embassy's inbox or a secure form service and add a GDPR notice.
export function ContactForm() {
  const { t } = useLang();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert(t("form.demoAlert"));
  }

  return (
    <form className="cp-form" onSubmit={onSubmit}>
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
      <button type="submit">
        <Send size={18} strokeWidth={2} aria-hidden="true" className="flip-rtl" />
        <T k="contactPage.form.send" />
      </button>
      <p className="cp-note">
        <Tbc k="diaspora.tbc" />
      </p>
    </form>
  );
}
