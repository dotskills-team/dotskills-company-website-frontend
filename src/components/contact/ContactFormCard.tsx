"use client";

import { useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  User,
} from "lucide-react";

import { useSubmitContact } from "@/lib/queries/contact.queries";
import { getErrorMessage } from "@/lib/utils/error";

import { BUDGETS, PROJECT_TYPES } from "./contact.shared";

const inputClass =
  "w-full rounded-xl border border-border bg-muted/30 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 hover:border-secondary/40 focus:border-secondary focus:bg-background focus:ring-4 focus:ring-secondary/15 disabled:opacity-60";

export default function ContactFormCard() {
  const [submitted, setSubmitted] = useState(false);
  const [types, setTypes] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [error, setError] = useState("");

  const { mutate, isPending } = useSubmitContact();

  const toggleType = (t: string) => {
    setError("");
    setTypes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending) return;

    if (types.length === 0) {
      setError("Please choose at least one project type.");
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    setError("");

    mutate(
      {
        name: get("name"),
        email: get("email"),
        phone: get("phone"),
        company: get("company"),
        message: get("message"),
        hpField: get("hp_field"), // honeypot
        projectTypes: types,
        budget,
      },
      {
        onSuccess: () => {
          form.reset();
          setSubmitted(true);
        },
        onError: (err) => setError(getErrorMessage(err)),
      },
    );
  };

  const reset = () => {
    setSubmitted(false);
    setTypes([]);
    setBudget("");
    setError("");
  };

  return (
    <div className="relative h-full p-6 sm:p-9 lg:p-8 desk:p-10">
      <div className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-secondary/10 blur-3xl" />

      {submitted ? (
        <div className="relative flex h-full flex-col items-center justify-center py-12 text-center" role="status">
          <div className="relative flex size-20 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-xl shadow-secondary/30">
            <span className="absolute inset-0 animate-ping rounded-full bg-secondary/30" />
            <CheckCircle2 className="relative size-10" strokeWidth={1.8} />
          </div>
          <h2 className="mt-8 text-3xl font-bold tracking-tight">Brief received. Thank you!</h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-7 text-muted-foreground">
            We&apos;ve got your message and will reply within one business day to schedule a short intro call.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-8 inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold transition-colors hover:border-secondary hover:text-secondary"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="relative space-y-8 lg:space-y-7 desk:space-y-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-[1.6rem] desk:text-3xl">Start your project</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              It takes about two minutes. Fields marked * are required.
            </p>
          </div>

          {/* Honeypot: hidden from real users. Name is intentionally not a common
              autofill keyword (website/url/email), so browsers will not fill it. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="hp_field">Leave this empty</label>
            <input id="hp_field" name="hp_field" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {/* 01 Project type */}
          <fieldset disabled={isPending}>
            <StepLegend n="01">What do you need? *</StepLegend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {PROJECT_TYPES.map((t) => {
                const active = types.includes(t.label);
                return (
                  <button
                    key={t.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleType(t.label)}
                    className={`flex min-h-11 items-center gap-2.5 rounded-xl border px-3.5 py-2 text-left text-sm font-medium leading-tight transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary/20 ${
                      active
                        ? "border-secondary bg-secondary/[0.07] text-foreground shadow-[0_8px_24px_-14px] shadow-secondary/60"
                        : "border-border bg-muted/30 text-muted-foreground hover:border-secondary/40 hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`flex size-4 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        active ? "border-secondary bg-secondary text-secondary-foreground" : "border-border bg-background"
                      }`}
                    >
                      {active && <Check className="size-3" strokeWidth={3.5} />}
                    </span>
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 02 Budget — segmented control */}
          <fieldset disabled={isPending}>
            <StepLegend n="02">Estimated budget</StepLegend>
            <div
              role="radiogroup"
              aria-label="Estimated budget"
              className="mt-3 flex flex-wrap gap-1 rounded-2xl border border-border bg-muted/40 p-1"
            >
              {BUDGETS.map((b) => {
                const active = budget === b;
                return (
                  <button
                    key={b}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setBudget(active ? "" : b)}
                    className={`h-10 flex-1 basis-[30%] whitespace-nowrap rounded-xl px-3 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary/20 sm:basis-0 ${
                      active
                        ? "bg-background text-secondary shadow-sm ring-1 ring-secondary/30"
                        : "text-muted-foreground hover:bg-background/60 hover:text-foreground"
                    }`}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 03 Details */}
          <fieldset disabled={isPending}>
            <StepLegend n="03">Your details</StepLegend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Full name *" icon={<User className="size-4" />}>
                <input id="name" name="name" type="text" required minLength={2} maxLength={100} autoComplete="name" placeholder="John Doe" className={`h-12 ${inputClass}`} />
              </Field>
              <Field id="email" label="Email address *" icon={<Mail className="size-4" />}>
                <input id="email" name="email" type="email" required maxLength={150} autoComplete="email" placeholder="john@company.com" className={`h-12 ${inputClass}`} />
              </Field>
              <Field id="phone" label="Phone number" icon={<Phone className="size-4" />}>
                <input id="phone" name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+880 1XXX-XXXXXX" className={`h-12 ${inputClass}`} />
              </Field>
              <Field id="company" label="Company" icon={<Building2 className="size-4" />}>
                <input id="company" name="company" type="text" maxLength={120} autoComplete="organization" placeholder="Your company" className={`h-12 ${inputClass}`} />
              </Field>
            </div>
          </fieldset>

          {/* 04 Message */}
          <fieldset disabled={isPending}>
            <StepLegend n="04">Your project</StepLegend>
            <div className="mt-3">
              <Field id="message" label="Tell us about your project *" icon={<MessageSquare className="size-4" />} top>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={5000}
                  placeholder="What are you building? What problem should it solve? Any deadline or links we should see?"
                  className={`resize-y py-3 ${inputClass}`}
                />
              </Field>
            </div>
          </fieldset>

          {error && (
            <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-xs leading-5 text-muted-foreground">
              By sending this, you agree to be contacted about your inquiry. We never share your details.
            </p>
            <button
              type="submit"
              disabled={isPending}
              className="group inline-flex h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-secondary pl-7 pr-2 text-sm font-semibold text-secondary-foreground shadow-lg shadow-secondary/30 transition-all hover:-translate-y-0.5 hover:bg-secondary/90 hover:shadow-xl hover:shadow-secondary/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary/30 disabled:pointer-events-none disabled:opacity-70 sm:w-auto"
            >
              {isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending…
                  <span className="w-3" />
                </>
              ) : (
                <>
                  Send project brief
                  <span className="flex size-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="size-4" />
                  </span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function StepLegend({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <legend className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
      <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-secondary/10 px-1.5 font-mono text-[11px] font-bold text-secondary">
        {n}
      </span>
      {children}
    </legend>
  );
}

function Field({
  id,
  label,
  icon,
  top,
  children,
}: {
  id: string;
  label: string;
  icon: React.ReactNode;
  top?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-foreground/80">
        {label}
      </label>
      <div className="relative">
        <span
          className={`pointer-events-none absolute left-4 text-muted-foreground ${
            top ? "top-4" : "top-1/2 -translate-y-1/2"
          }`}
        >
          {icon}
        </span>
        {children}
      </div>
    </div>
  );
}