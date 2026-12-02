"use client";

import { useNetlifyForm, type EmbassyId } from "./netlifyForm";
import { T } from "./i18n";

// Submissions go to the service desk webhook as "diaspora-registration" (see formsConfig.ts). Before launch: add a GDPR notice.
export function RegisterForm({ embassy }: { embassy: EmbassyId }) {
  const { status, onSubmit } = useNetlifyForm("diaspora-registration", embassy);

  return (
    <form className="reg" onSubmit={onSubmit}>
      <p hidden>
        <label>
          Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <label>
        <T k="form.name" />
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        <T k="form.email" />
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        <T k="form.phone" />
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        <T k="form.city" />
        <input name="city" autoComplete="address-level2" />
      </label>
      <button type="submit" disabled={status === "sending"}>
        <T k="form.submit" />
      </button>
      {status === "sent" || status === "error" ? (
        <p className={`form-status form-status-${status}`} role="status">
          <T k={status === "sent" ? "form.sent" : "form.error"} />
        </p>
      ) : null}
    </form>
  );
}
