"use client";

import { useState } from "react";
import { Btn } from "@/components/ui/Btn";
import { site } from "@/content/site";

/**
 * Honest demo: there is no server to receive this. The form validates, then hands the
 * message to the visitor's own email app, and says so.
 */
export function ContactForm() {
  const [err, setErr] = useState<Record<string, string>>({});
  const [opened, setOpened] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const topic = String(f.get("topic") || "General question");
    const message = String(f.get("message") || "").trim();
    const next: Record<string, string> = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "Please write a short message (at least 10 characters).";
    setErr(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    const body = `${message}\n\nFrom: ${name} <${email}>`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${topic}: ${name}`)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  const fieldErr = (k: string) =>
    err[k] ? (
      <p id={`c-${k}-e`} className="mt-1 text-[0.8125rem] text-[#9b2c2c]">
        {err[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="eyebrow text-taupe">
            Name
          </label>
          <input id="c-name" name="name" autoComplete="name" className="field mt-1" aria-invalid={err.name ? true : undefined} aria-describedby={err.name ? "c-name-e" : undefined} />
          {fieldErr("name")}
        </div>
        <div>
          <label htmlFor="c-email" className="eyebrow text-taupe">
            Email
          </label>
          <input id="c-email" name="email" type="email" autoComplete="email" className="field mt-1" aria-invalid={err.email ? true : undefined} aria-describedby={err.email ? "c-email-e" : undefined} />
          {fieldErr("email")}
        </div>
      </div>
      <div>
        <label htmlFor="c-topic" className="eyebrow text-taupe">
          Topic
        </label>
        <select id="c-topic" name="topic" className="field mt-1">
          <option>General question</option>
          <option>Sizing and styling</option>
          <option>An order</option>
          <option>Press and collaborations</option>
        </select>
      </div>
      <div>
        <label htmlFor="c-message" className="eyebrow text-taupe">
          Message
        </label>
        <textarea id="c-message" name="message" rows={5} className="field mt-1 resize-y" aria-invalid={err.message ? true : undefined} aria-describedby={err.message ? "c-message-e" : undefined} />
        {fieldErr("message")}
      </div>
      <div>
        <Btn type="submit" className="w-full sm:w-auto sm:min-w-64">
          Open in email app
        </Btn>
        <p role="status" className="mt-4 text-[0.875rem] text-taupe">
          {opened
            ? "Your email app should have opened with the message ready to send. Nothing is sent from this page, so please press send there."
            : "This demo has no mail server: the button opens a prefilled email in your own mail app."}
        </p>
      </div>
    </form>
  );
}
