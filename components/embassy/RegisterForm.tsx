"use client";

import { useNetlifyForm, type EmbassyId } from "./netlifyForm";
import { T, TBase } from "./i18n";

/**
 * Submissions go to the service desk webhook as "diaspora-registration" (see formsConfig.ts). Before launch: add a GDPR notice.
 * `extended` asks for full addresses instead of the city: address in France, address in Sierra Leone and a contact
 * person in Sierra Leone (keys `form.address`, `form.slAddress`, `form.slContact` in the embassy's own messages).
 */
export function RegisterForm({ embassy, extended = false }: { embassy: EmbassyId; extended?: boolean }) {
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
      {extended ? (
        <>
          <label>
            <TBase k="form.address" />
            <input name="address" autoComplete="street-address" />
          </label>
          <label>
            <TBase k="form.slAddress" />
            <input name="sl_address" autoComplete="off" />
          </label>
          <label>
            <TBase k="form.slContact" />
            <input name="sl_contact" autoComplete="off" />
          </label>
        </>
      ) : (
        <label>
          <T k="form.city" />
          <input name="city" autoComplete="address-level2" />
        </label>
      )}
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
