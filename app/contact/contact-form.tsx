"use client";

import {
  useActionState,
  useEffect,
  useRef,
  type ComponentProps,
  type ReactNode,
} from "react";
import { submitContactForm, type ContactFormState } from "./actions";

const initialContactState: ContactFormState = { status: "idle" };

const topics = [
  "Retirement planning",
  "Financial planning",
  "Investment management",
  "Tax-aware strategies",
  "Existing client inquiry",
  "Something else",
];

const inputStyle =
  "w-full min-w-0 border border-[#8a8f8f] bg-white px-3 py-2.5 text-base font-normal text-ink placeholder:text-[#5f7280] focus:outline-2 focus:outline-offset-1 focus:outline-slate aria-invalid:border-red-700";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContactForm,
    initialContactState,
  );

  // Set after the page is live in the browser (not during server render),
  // so the timestamp reflects when the visitor actually saw the form.
  const loadedAtRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (loadedAtRef.current) loadedAtRef.current.value = String(Date.now());
  }, []);

  if (state.status === "success") {
    return (
      <div role="status" className="border-t border-gold pt-6">
        <p className="mb-3 font-serif text-3xl text-ink">Thank you.</p>
        <p>{state.message}</p>
      </div>
    );
  }

  // After a problem, the server sends back what was typed so nothing is lost.
  const typed = state.values;

  return (
    <form action={formAction}>
      {/* Honeypot: hidden from real users; bots tend to fill every field. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </label>
      </div>

      {/* Speed check: records when the form appeared; the server rejects
          submissions faster than a person could type. */}
      <input type="hidden" name="loaded_at" ref={loadedAtRef} />

      <div className="grid gap-x-5 gap-y-4 lg:grid-cols-2">
        <Field label="Full name *" error={state.errors?.name}>
          <Input
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
            defaultValue={typed?.name}
            aria-invalid={!!state.errors?.name}
          />
        </Field>
        <Field label="Email address *" error={state.errors?.email}>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Your email"
            required
            defaultValue={typed?.email}
            aria-invalid={!!state.errors?.email}
          />
        </Field>
        <Field label="Phone (optional)">
          <Input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Your phone number"
            defaultValue={typed?.phone}
          />
        </Field>
        <Field label="I’d like to discuss *" error={state.errors?.topic}>
          {/* The key makes the browser keep the chosen topic after an error. */}
          <select
            key={typed?.topic}
            name="topic"
            required
            defaultValue={typed?.topic ?? ""}
            aria-invalid={!!state.errors?.topic}
            className={inputStyle}
          >
            <option value="" disabled>
              Select a topic
            </option>
            {topics.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
        </Field>
        <Field
          label="Message *"
          error={state.errors?.message}
          className="lg:col-span-2"
        >
          <textarea
            name="message"
            required
            rows={5}
            placeholder="How can we help?"
            defaultValue={typed?.message}
            aria-invalid={!!state.errors?.message}
            className={`${inputStyle} resize-y`}
          />
        </Field>
      </div>

      <p className="mt-4 mb-5 text-xs leading-relaxed text-muted-foreground">
        Please do not include account numbers, passwords, Social Security
        numbers or other sensitive financial information.
      </p>

      <div role="alert">
        {state.status === "error" && state.message && (
          <p className="mb-4 text-sm text-red-700">{state.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full bg-navy px-6 text-sm font-semibold text-white transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label
      className={`flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold text-ink ${className}`}
    >
      {label}
      {children}
      {error && <span className="font-normal text-red-700">{error}</span>}
    </label>
  );
}

function Input(props: ComponentProps<"input">) {
  return <input className={inputStyle} {...props} />;
}
