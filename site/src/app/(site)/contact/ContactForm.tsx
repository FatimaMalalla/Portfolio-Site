"use client";

import { startTransition, useActionState } from "react";
import { sendMessage, type ContactState } from "./actions";

const initial: ContactState = { status: "idle", message: "" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);

  if (state.status === "success") {
    return (
      <div role="status" className="py-10 text-center">
        <p className="font-poster text-5xl uppercase">Sent! ✿</p>
        <p className="scrawl mt-3 -rotate-2">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      // Submit manually so the visitor's text isn't cleared when there's an error.
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">
            Name
          </label>
          <input id="name" name="name" required maxLength={120} autoComplete="name" className="w-full border-0 border-b-2 border-ink/25 bg-transparent px-1 py-2 font-serif text-lg text-ink placeholder:text-muted/50 focus:border-olive focus:outline-none" />
        </div>
        <div>
          <label htmlFor="email" className="label">
            Email
          </label>
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className="w-full border-0 border-b-2 border-ink/25 bg-transparent px-1 py-2 font-serif text-lg text-ink placeholder:text-muted/50 focus:border-olive focus:outline-none" />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="label">
          Message
        </label>
        <textarea id="message" name="message" required minLength={10} maxLength={5000} rows={6} className="w-full border-0 border-b-2 border-ink/25 bg-transparent px-1 py-2 font-serif text-lg text-ink placeholder:text-muted/50 focus:border-olive focus:outline-none resize-y leading-8" />
      </div>

      {/* Honeypot field, hidden from people */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && (
        <p role="alert" className="rounded-lg border border-olive/40 px-4 py-3 text-sm text-ink">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary">
        {pending ? "Sending…" : "Send message →"}
      </button>
    </form>
  );
}
