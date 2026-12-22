"use client";

import { useState } from "react";

/** Demo only: validates the address but stores and sends nothing, and says so. */
export function Newsletter() {
  const [state, setState] = useState<"idle" | "invalid" | "demo">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = String(new FormData(e.currentTarget).get("email") || "").trim();
    setState(/^\S+@\S+\.\S+$/.test(v) ? "demo" : "invalid");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 max-w-md">
      <label htmlFor="nl-email" className="eyebrow text-ivory/60">
        Email address
      </label>
      <div className="mt-2 flex border-b border-ivory/40 focus-within:border-ivory">
        <input
          id="nl-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-describedby="nl-note"
          className="min-h-12 w-full bg-transparent text-ivory outline-none placeholder:text-ivory/40"
        />
        <button type="submit" className="eyebrow min-h-12 px-3 text-[0.6875rem] hover:text-sand">
          Subscribe
        </button>
      </div>
      <p id="nl-note" role="status" className="mt-3 min-h-5 text-[0.8125rem] text-ivory/60">
        {state === "idle" && "Demo store: addresses are not stored."}
        {state === "invalid" && "Please enter a valid email address."}
        {state === "demo" && "This is a demo, so nothing was subscribed or saved. A live store would confirm by email."}
      </p>
    </form>
  );
}
