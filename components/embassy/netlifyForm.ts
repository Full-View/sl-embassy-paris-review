"use client";

import { useState, type FormEvent } from "react";

/**
 * Sends a form to Netlify Forms. The form must also exist, with the same name and fields, in
 * public/__forms.html: Netlify only registers forms it finds in static HTML at deploy time.
 * Each submission records which embassy it came from; pages pass this explicitly rather than
 * it being read from the URL, because Paris is served at the site root.
 */
export type EmbassyId = "paris" | "brussels";

async function submitNetlifyForm(formName: string, embassy: EmbassyId, form: HTMLFormElement) {
  const params = new URLSearchParams();
  new FormData(form).forEach((value, key) => {
    if (typeof value === "string") params.append(key, value);
  });
  params.set("form-name", formName);
  params.set("embassy", embassy);

  const res = await fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
  });
  if (!res.ok) throw new Error(`Form submission failed: ${res.status}`);
}

export type FormStatus = "idle" | "sending" | "sent" | "error";

/** Submit handler and status for a Netlify form. */
export function useNetlifyForm(formName: string, embassy: EmbassyId) {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await submitNetlifyForm(formName, embassy, form);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return { status, onSubmit };
}
