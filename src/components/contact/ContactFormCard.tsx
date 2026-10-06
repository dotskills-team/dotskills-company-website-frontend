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

import { BUDGETS, PROJECT_TYPES, tone } from "./contact.shared";

const inputClass =
  "w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 hover:border-secondary/40 focus:border-secondary focus:ring-4 focus:ring-secondary/15";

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
    <div className="relative overflow-hidden rounded-3xl bg-card p-6 shadow-2xl shadow-secondary/10 sm:p-10">
      {/* <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-secondary via-primary to-secondary" /> */}
      <div className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-secondary/10 blur-3xl" />

      {submitted ? (
        <div className="relative py-10 text-center sm:py-16" role="status">
          <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-primary text-white shadow-xl shadow-secondary/30">
            <CheckCircle2 className="size-10" strokeWidth={1.8} />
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
        <form onSubmit={handleSubmit} className="relative space-y-9">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Start your project</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              It takes about two minutes. Fields marked * are required.
            </p>
          </div>

          {/* Honeypot: hidden from real users. Name is intentionally not a common
              autofill keyword (website/url/email), so browsers will not fill it. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="hp_field">Leave this empty</label>
            <input id="hp_field" name="hp_field" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {/* Project type */}
          <fieldset disabled={isPending}>
            <legend className="text-sm font-semibold">What do you need? *</legend>

            <div className="mt-3 flex flex-wrap gap-2.5">
              {PROJECT_TYPES.map((t) => {
                const active = types.includes(t.label);
                return (
                  <button
                    key={t.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleType(t.label)}
                    className="inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary/20"
                    style={
                      active
                        ? {
                            borderColor: tone(t.hue, 0.65, 0.16),
                            backgroundColor: tone(t.hue, 0.72, 0.16, 0.14),
                          }
                        : undefined
                    }
                  >
                    <span
                      className="flex size-4 items-center justify-center rounded-full"
                      style={{ backgroundColor: tone(t.hue, 0.7, 0.16) }}
                    >
                      {active && <Check className="size-2.5 text-white" strokeWidth={4} />}
                    </span>
                    <span className={active ? "text-foreground" : "text-muted-foreground"}>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Budget */}
          <fieldset disabled={isPending}>
            <legend className="text-sm font-semibold">Estimated budget</legend>

            <div
              role="radiogroup"
              aria-label="Estimated budget"
              className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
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
                    className={`h-11 rounded-xl border px-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary/20 ${
                      active
                        ? "border-transparent bg-gradient-to-r from-secondary to-primary text-white shadow-lg shadow-secondary/25"
                        : "border-border text-muted-foreground hover:-translate-y-0.5 hover:border-secondary/50 hover:text-foreground"
                    }`}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Details */}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Full name *" icon={<User className="size-4" />}>
              <input id="name" name="name" type="text" required minLength={2} maxLength={100} autoComplete="name" placeholder="John Doe" disabled={isPending} className={`h-12 ${inputClass}`} />
            </Field>

            <Field id="email" label="Email address *" icon={<Mail className="size-4" />}>
              <input id="email" name="email" type="email" required maxLength={150} autoComplete="email" placeholder="john@company.com" disabled={isPending} className={`h-12 ${inputClass}`} />
            </Field>

            <Field id="phone" label="Phone number" icon={<Phone className="size-4" />}>
              <input id="phone" name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+880 1XXX-XXXXXX" disabled={isPending} className={`h-12 ${inputClass}`} />
            </Field>

            <Field id="company" label="Company" icon={<Building2 className="size-4" />}>
              <input id="company" name="company" type="text" maxLength={120} autoComplete="organization" placeholder="Your company" disabled={isPending} className={`h-12 ${inputClass}`} />
            </Field>
          </div>

          <Field id="message" label="Tell us about your project *" icon={<MessageSquare className="size-4" />} top>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              minLength={10}
              maxLength={5000}
              disabled={isPending}
              placeholder="What are you building? What problem should it solve? Any deadline or links we should see?"
              className={`resize-y py-3 ${inputClass}`}
            />
          </Field>

          {error && (
            <p
              className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
              role="alert"
            >
              {error}
            </p>
          )}

          <div className="flex flex-col gap-5 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-xs leading-5 text-muted-foreground">
              By sending this, you agree to be contacted about your inquiry. We never share your details.
            </p>

            <button
              type="submit"
              disabled={isPending}
              className="group inline-flex h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-secondary to-primary px-8 text-sm font-semibold text-white shadow-lg shadow-secondary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary/30 disabled:pointer-events-none disabled:opacity-70 sm:w-auto"
            >
              {isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  Send project brief
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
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
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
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