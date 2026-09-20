"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* =========================================================
          HERO
      ========================================================== */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        {/* Decorative Grid */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        {/* Accent Glow */}
        <div className="pointer-events-none absolute -right-40 -top-40 size-[500px] rounded-full bg-secondary/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            {/* Main Heading */}
            <div>
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-secondary" />

                <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
                  Contact Us
                </p>
              </div>

              <h1 className="mt-7 max-w-5xl text-5xl font-bold leading-[0.9] tracking-[-0.055em] sm:text-6xl lg:text-8xl">
                Let&apos;s build
                <span className="block text-muted-foreground">
                  something meaningful.
                </span>
              </h1>
            </div>

            {/* Intro */}
            <div className="lg:pb-2">
              <p className="max-w-md text-base leading-7 text-muted-foreground sm:text-lg">
                Have a project in mind, a business challenge to solve, or an
                idea you want to bring to life? Start a conversation with our
                team.
              </p>

              <div className="mt-8 flex items-center gap-3 text-sm font-semibold">
                <span className="flex size-9 items-center justify-center rounded-full border border-border">
                  <ArrowDownIcon />
                </span>

                Start a conversation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CONTACT CONTENT
      ========================================================== */}
      <section className="py-24 sm:py-32 lg:py-40">
        <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
          {/* =====================================================
              CONTACT INFORMATION
          ====================================================== */}
          <div>
            <div className="sticky top-24">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
                Get In Touch
              </p>

              <h2 className="mt-5 max-w-md text-4xl font-bold leading-[0.95] tracking-[-0.045em] sm:text-5xl">
                Tell us what
                <span className="block text-muted-foreground">
                  you&apos;re building.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">
                Whether you&apos;re starting from scratch or improving an
                existing product, we&apos;re always open to discussing
                meaningful ideas and opportunities.
              </p>

              {/* Contact Details */}
              <div className="mt-12 border-t border-border">
                {/* Email */}
                <ContactItem
                  icon={<Mail className="size-5" strokeWidth={1.7} />}
                  label="Email"
                  value="hello@dotskills.com"
                />

                {/* Phone */}
                <ContactItem
                  icon={<Phone className="size-5" strokeWidth={1.7} />}
                  label="Phone"
                  value="+880 1XXX-XXXXXX"
                />

                {/* Office */}
                <ContactItem
                  icon={<MapPin className="size-5" strokeWidth={1.7} />}
                  label="Office"
                  value="Dhaka, Bangladesh"
                />

                {/* Hours */}
                <ContactItem
                  icon={<Clock className="size-5" strokeWidth={1.7} />}
                  label="Working Hours"
                  value="Sat – Thu, 9:00 AM – 6:00 PM"
                  last
                />
              </div>

              {/* Response note */}
              <div className="mt-8 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-secondary opacity-50" />
                  <span className="relative inline-flex size-2 rounded-full bg-secondary" />
                </span>

                Usually responds within one business day
              </div>
            </div>
          </div>

          {/* =====================================================
              CONTACT FORM
          ====================================================== */}
          <div className="relative">
            {/* Form Header */}
            <div className="mb-10 border-b border-border pb-8">
              <div className="flex items-center justify-between gap-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
                    Send a Message
                  </p>

                  <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                    Start a conversation.
                  </h2>
                </div>

                <div className="hidden size-14 shrink-0 items-center justify-center rounded-full border border-border sm:flex">
                  <ArrowUpRight className="size-5 text-muted-foreground" />
                </div>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
                Share a few details about your project and we&apos;ll get back
                to you with the next steps.
              </p>
            </div>

            {/* Success State */}
            {submitted ? (
              <div className="border border-border bg-muted/20 p-8 sm:p-12">
                <div className="flex size-14 items-center justify-center rounded-full border border-secondary/30 bg-secondary/10 text-secondary">
                  <Mail className="size-6" strokeWidth={1.7} />
                </div>

                <h3 className="mt-8 text-3xl font-bold tracking-[-0.035em]">
                  Message received.
                </h3>

                <p className="mt-4 max-w-lg text-base leading-7 text-muted-foreground">
                  Thank you for reaching out. We&apos;ve received your message
                  and our team will get back to you as soon as possible.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="group mt-8 inline-flex items-center gap-2 border-b border-foreground pb-2 text-sm font-semibold transition-colors hover:border-secondary hover:text-secondary"
                >
                  Send another message

                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Name + Email */}
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field
                    id="name"
                    label="Full Name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    required
                  />

                  <Field
                    id="email"
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                {/* Phone + Company */}
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field
                    id="phone"
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    placeholder="+880 1XXX-XXXXXX"
                  />

                  <Field
                    id="company"
                    label="Company"
                    name="company"
                    type="text"
                    placeholder="Your company"
                  />
                </div>

                {/* Subject */}
                <Field
                  id="subject"
                  label="Subject"
                  name="subject"
                  type="text"
                  placeholder="How can we help?"
                  required
                />

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="text-sm font-semibold text-foreground"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={7}
                    placeholder="Tell us about your project, requirements, goals, or questions..."
                    required
                    className="mt-3 w-full resize-none border-0 border-b border-border bg-transparent px-0 py-4 text-base text-foreground outline-none transition-all placeholder:text-muted-foreground/60 focus:border-secondary focus:ring-0"
                  />
                </div>

                {/* Submit Area */}
                <div className="flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-sm text-xs leading-5 text-muted-foreground">
                    By submitting this form, you agree to be contacted about
                    your inquiry.
                  </p>

                  <button
                    type="submit"
                    className="group inline-flex h-13 shrink-0 items-center justify-center gap-3 rounded-full bg-secondary px-7 text-sm font-bold text-secondary-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary/20 focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:ring-offset-2"
                  >
                    Send Message

                    <span className="flex size-7 items-center justify-center rounded-full bg-secondary-foreground/10">
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={2}
                      />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================
          BOTTOM CTA
      ========================================================== */}
      <section className="relative overflow-hidden border-t border-border bg-muted/30">
        {/* Decorative Number */}
        <div className="pointer-events-none absolute -bottom-16 -right-4 text-[220px] font-black leading-none tracking-[-0.08em] text-muted-foreground/[0.035]">
          01
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
                Have a project in mind?
              </p>

              <h2 className="mt-5 max-w-4xl text-4xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-7xl">
                Your next idea
                <span className="block text-muted-foreground">
                  starts with a conversation.
                </span>
              </h2>
            </div>

            <a
              href="mailto:hello@dotskills.com"
              className="group flex size-32 shrink-0 flex-col items-center justify-center rounded-full border border-border bg-background text-center transition-all duration-500 hover:-translate-y-2 hover:border-secondary hover:bg-secondary hover:text-secondary-foreground hover:shadow-2xl hover:shadow-secondary/20 sm:size-40"
            >
              <Mail className="size-5" />

              <span className="mt-3 text-sm font-bold">
                Email Us
              </span>

              <ArrowUpRight className="mt-1 size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================
    FIELD
========================================================= */

type FieldProps = {
  id: string;
  label: string;
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
};

function Field({
  id,
  label,
  name,
  type,
  placeholder,
  required,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-sm font-semibold text-foreground"
      >
        {label}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-3 h-12 w-full border-0 border-b border-border bg-transparent px-0 text-base text-foreground outline-none transition-all placeholder:text-muted-foreground/60 focus:border-secondary focus:ring-0"
      />
    </div>
  );
}

/* =========================================================
    CONTACT ITEM
========================================================= */

type ContactItemProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  last?: boolean;
};

function ContactItem({
  icon,
  label,
  value,
  last,
}: ContactItemProps) {
  return (
    <div
      className={`group flex items-center gap-5 py-6 ${
        !last ? "border-b border-border" : ""
      }`}
    >
      <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-secondary group-hover:bg-secondary group-hover:text-secondary-foreground">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </p>

        <p className="mt-1 text-sm font-semibold text-foreground sm:text-base">
          {value}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
    SMALL ARROW ICON
========================================================= */

function ArrowDownIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="size-4"
      aria-hidden="true"
    >
      <path
        d="M8 2v11M4.5 9.5 8 13l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}