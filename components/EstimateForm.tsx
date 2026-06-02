"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { serviceOptions } from "@/lib/content";

export default function EstimateForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // NOTE: email delivery is intentionally not wired yet.
    // Hook this up to a form handler / Resend once the domain is live.
    setStatus("sending");
    setTimeout(() => setStatus("done"), 700);
  }

  if (status === "done") {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl bg-white p-8 text-center shadow-card">
        <CheckCircle2 className="h-16 w-16 text-creation" strokeWidth={1.5} />
        <h3 className="mt-5 font-display text-2xl font-bold text-deep">
          Thank you!
        </h3>
        <p className="mt-2 max-w-xs text-stone">
          Your request is in. Anthony or Andrei will reach out shortly to set up
          your free estimate.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-bold text-creation underline-offset-4 hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border border-deep/15 bg-cream/50 px-4 py-3 text-deep placeholder:text-stone/60 outline-none transition-colors focus:border-creation focus:bg-white focus:ring-2 focus:ring-creation/20";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white p-6 shadow-card sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="ef-name" className="mb-1.5 block text-sm font-semibold text-deep">
            Name <span className="text-creation">*</span>
          </label>
          <input id="ef-name" required name="name" autoComplete="name" placeholder="Your name" className={field} />
        </div>
        <div className="sm:col-span-1">
          <label htmlFor="ef-phone" className="mb-1.5 block text-sm font-semibold text-deep">
            Phone <span className="text-creation">*</span>
          </label>
          <input
            id="ef-phone"
            required
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(940) 000-0000"
            className={field}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="ef-email" className="mb-1.5 block text-sm font-semibold text-deep">Email</label>
          <input id="ef-email" name="email" type="email" autoComplete="email" placeholder="you@email.com" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="ef-address" className="mb-1.5 block text-sm font-semibold text-deep">
            Property address
          </label>
          <input
            id="ef-address"
            name="address"
            autoComplete="street-address"
            placeholder="Street, city"
            className={field}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="ef-service" className="mb-1.5 block text-sm font-semibold text-deep">
            What do you need?
          </label>
          <select id="ef-service" name="service" className={field} defaultValue="">
            <option value="" disabled>
              Select a service…
            </option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="ef-message" className="mb-1.5 block text-sm font-semibold text-deep">
            Details <span className="font-normal text-stone">(optional)</span>
          </label>
          <textarea
            id="ef-message"
            name="message"
            rows={3}
            placeholder="Tell us a little about the job…"
            className={`${field} resize-none`}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-base font-bold text-ink shadow-soft transition-transform hover:scale-[1.01] active:scale-95 disabled:opacity-70"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> Sending…
          </>
        ) : (
          "Request My Free Estimate"
        )}
      </button>
      <p className="mt-3 text-center text-xs text-stone">
        Free estimates · No obligation · We&apos;ll respond fast.
      </p>
    </form>
  );
}
