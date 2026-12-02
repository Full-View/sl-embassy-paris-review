"use client";

import { useState, type FormEvent } from "react";
import { FORMS_WEBHOOK_URL } from "./formsConfig";

/**
 * Sends a form submission to the embassy service desk webhook (see formsConfig.ts), which creates
 * a card on the Paris Trello board; Trello rules then label it and move Brussels cards to the
 * Brussels board. Each submission records which embassy it came from; pages pass this explicitly
 * rather than it being read from the URL, because Paris is served at the site root.
 */
export type EmbassyId = "paris" | "brussels";

type FormName = "contact" | "diaspora-registration";

/** Card title for Trello. The [tags] drive the board's automation rules, so keep them exact. */
function cardTitle(formName: FormName, embassy: EmbassyId, fields: URLSearchParams) {
  const name = (fields.get("name") ?? "").trim() || "Unknown";
  const tag = formName === "contact" ? fields.get("topic") || "other" : "registration";
  return `${name} [${tag}] [${embassy}]`;
}

async function submitForm(formName: FormName, embassy: EmbassyId, form: HTMLFormElement) {
  const fields = new URLSearchParams();
  new FormData(form).forEach((value, key) => {
    if (typeof value === "string") fields.append(key, value);
  });

  // Spam trap: real visitors never see or fill this field. Pretend it worked and send nothing.
  if (fields.get("bot-field")) return;
  fields.delete("bot-field");

  if (!FORMS_WEBHOOK_URL) throw new Error("Forms webhook URL is not configured");

  fields.set("form", formName);
  fields.set("embassy", embassy);
  fields.set("title", cardTitle(formName, embassy, fields));
  fields.set("submitted_at", new Date().toISOString());
  fields.set("page", window.location.href);

  // URL-encoded body keeps this a "simple" cross-origin request (no CORS preflight).
  const res = await fetch(FORMS_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: fields.toString(),
  });
  if (!res.ok) throw new Error(`Form submission failed: ${res.status}`);
}

export type FormStatus = "idle" | "sending" | "sent" | "error";

/** Submit handler and status for an embassy form. */
export function useNetlifyForm(formName: FormName, embassy: EmbassyId) {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await submitForm(formName, embassy, form);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return { status, onSubmit };
}
