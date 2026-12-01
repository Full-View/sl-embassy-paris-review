"use client";

import type { FormEvent } from "react";
import { T, useLang } from "./i18n";

// Demo only. Before launch: connect to the Embassy's inbox or a secure form service and add a GDPR notice.
export function RegisterForm() {
  const { t } = useLang();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert(t("form.demoAlert"));
  }

  return (
    <form className="reg" onSubmit={onSubmit}>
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
      <button type="submit">
        <T k="form.submit" />
      </button>
    </form>
  );
}
