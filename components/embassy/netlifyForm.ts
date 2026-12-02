"use client";

import { useState, type FormEvent } from "react";

/**
 * Sends a form to Netlify Forms. The form must also exist, with the same name and fields, in
 * public/__forms.html: Netlify only registers forms it finds in static HTML at deploy time.
 * Each submission records which embassy it came from (first path segment, e.g. "paris").
 */
async function submitNetlifyForm(formName: string, form: HTMLFormElement) {
  const params = new URLSearchParams();
  new FormData(form).forEach((value, key) => {
    if (typeof value === "string") params.append(key, value);
  });
  params.set("form-name", formName);
  params.set("embassy", window.location.pathname.split("/")[1] || "unknown");

  const res = await fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
  });
  if (!res.ok) throw new Error(`Form submission failed: ${res.status}`);
}

export type FormStatus = "idle" | "sending" | "sent" | "error";

/** Submit handler and status for a Netlify form. */
export function useNetlifyForm(formName: string) {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await submitNetlifyForm(formName, form);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return { status, onSubmit };
}
