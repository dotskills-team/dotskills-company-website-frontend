"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  User,
} from "lucide-react";
import { useState } from "react";

/* =========================================================
   DATA
========================================================= */

// hue = oklch hue used to give every project type its own colour
const PROJECT_TYPES = [
  { label: "Web application", hue: 250 },
  { label: "Mobile app", hue: 350 },
  { label: "SaaS product", hue: 165 },
  { label: "UI/UX design", hue: 60 },
  { label: "E-commerce", hue: 90 },
  { label: "Something else", hue: 300 },
];

const BUDGETS = ["Under $5K", "$5K – $15K", "$15K – $50K", "$50K+", "Not sure yet"];

const NEXT_STEPS = [
  { title: "We read your brief", text: "Our team reviews the details you share." },
  { title: "Intro call", text: "A short call to understand goals and scope." },
  { title: "Proposal", text: "You get a clear plan, timeline, and estimate." },
];

const FAQS = [
  {
    q: "How soon will I hear back?",
    a: "We reply within one business day (Saturday to Thursday). For urgent projects, call or email us directly.",
  },
  {
    q: "I don't have a fixed scope yet. Is that okay?",
    a: "Yes. Many projects start as a rough idea. We help shape the scope during the first call.",
  },
  {
    q: "Can we sign an NDA first?",
    a: "Of course. Tell us in your message and we will share an NDA before you send sensitive details.",
  },
  {
    q: "How does pricing work?",
    a: "After the intro call we send a proposal with a clear scope, timeline, and cost. No hidden charges.",
  },
];

const tone = (hue: number, l = 0.72, a = 0.16, alpha = 1) =>
  `oklch(${l} ${a} ${hue} / ${alpha})`;

const inputClass =
  "w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 hover:border-secondary/40 focus:border-secondary focus:ring-4 focus:ring-secondary/15";

const DARK = "oklch(0.21 0.03 275)";

/* =========================================================
   PAGE
========================================================= */

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [types, setTypes] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [error, setError] = useState("");

  const toggleType = (t: string) => {
    setError("");
    setTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t],
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (types.length === 0) {
      setError("Please choose at least one project type.");
      return;
    }

    const data = Object.fromEntries(new FormData(event.currentTarget));
    const payload = { ...data, projectTypes: types, budget };

    // TODO: send `payload` to your API route / email service here.
    console.log(payload);

    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setTypes([]);
    setBudget("");
    setError("");
  };

  return (
    <main className="min-h-screen overflow-x-clip bg-background">
      <style>{`
        .ct-scene { perspective: 1300px; }
        .ct-3d {
          transform-style: preserve-3d;
          transform: rotateY(-20deg) rotateX(10deg);
          animation: ct-float 8s ease-in-out infinite;
        }
        .ct-bob { animation: ct-bob 5s ease-in-out infinite; animation-delay: var(--d, 0s); }
        .ct-aurora-1 { animation: ct-drift-1 18s ease-in-out infinite; }
        .ct-aurora-2 { animation: ct-drift-2 22s ease-in-out infinite; }
        .ct-aurora-3 { animation: ct-drift-1 26s ease-in-out infinite reverse; }
        .ct-spin  { animation: ct-spin 45s linear infinite; }
        .ct-shine { background-size: 200% 100%; animation: ct-shine 6s linear infinite; }

        @keyframes ct-float {
          0%,100% { transform: rotateY(-20deg) rotateX(10deg) translateY(0); }
          50%     { transform: rotateY(-13deg) rotateX(6deg) translateY(-14px); }
        }
        @keyframes ct-bob   { 0%,100% { translate: 0 0; } 50% { translate: 0 -10px; } }
        @keyframes ct-drift-1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(50px,30px) scale(1.15); } }
        @keyframes ct-drift-2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-60px,-20px) scale(1.2); } }
        @keyframes ct-spin  { to { transform: rotate(360deg); } }
        @keyframes ct-shine { to { background-position: 200% 0; } }

        @media (prefers-reduced-motion: reduce) {
          .ct-3d, .ct-bob, .ct-aurora-1, .ct-aurora-2, .ct-aurora-3, .ct-spin, .ct-shine { animation: none; }
        }
      `}</style>

      {/* =========================================================
          HERO
      ========================================================== */}
      <section className="relative overflow-hidden" style={{ backgroundColor: DARK }}>
        {/* Aurora + grid */}
        <div className="pointer-events-none absolute inset-0">
          <div className="ct-aurora-1 absolute -left-24 -top-24 size-[26rem] rounded-full bg-secondary/25 blur-3xl" />
          <div className="ct-aurora-2 absolute right-[-6rem] top-10 size-[30rem] rounded-full bg-primary/25 blur-3xl" />
          <div
            className="ct-aurora-3 absolute bottom-[-8rem] left-1/3 size-[24rem] rounded-full blur-3xl"
            style={{ backgroundColor: tone(320, 0.6, 0.2, 0.2) }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-44 pt-20 sm:px-6 sm:pb-48 sm:pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:px-8 lg:pb-56 lg:pt-32">
          {/* Text */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/80">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Now booking new projects
            </p>

            <h1 className="mt-7 text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Tell us what you want to build.
              <span className="ct-shine mt-1 block bg-gradient-to-r from-secondary via-primary to-secondary bg-clip-text pb-1 text-transparent">
                We&apos;ll take it from there.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
              Share a few details about your idea or challenge. Our team will
              reply within one business day with clear next steps.
            </p>

            <ul className="mt-8 flex flex-wrap gap-x-3 gap-y-3 text-sm text-white/80">
              {[
                ["Free consultation", 165],
                ["NDA on request", 250],
                ["Reply in 1 business day", 350],
              ].map(([t, h]) => (
                <li
                  key={t}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] py-1.5 pl-2 pr-3.5"
                >
                  <span
                    className="flex size-5 items-center justify-center rounded-full"
                    style={{ backgroundColor: tone(Number(h), 0.72, 0.16, 0.2), color: tone(Number(h), 0.85, 0.15) }}
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* 3D brief card (desktop) */}
          <div className="ct-scene relative mx-auto hidden h-[440px] w-full max-w-[460px] lg:block" aria-hidden="true">
            {/* Orbit ring */}
            <div className="ct-spin absolute inset-2 rounded-full border border-dashed border-white/15">
              <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-secondary shadow-[0_0_18px] shadow-secondary" />
            </div>

            <div className="ct-3d absolute inset-x-6 inset-y-8">
              {/* Back panel */}
              <div
                className="absolute inset-x-6 top-10 bottom-0 rounded-3xl border border-white/15 bg-gradient-to-br from-secondary/30 to-primary/30"
                style={{ transform: "translateZ(-80px)" }}
              />

              {/* Main card */}
              <div
                className="absolute inset-x-0 top-6 rounded-2xl border border-white/20 bg-[#2a2b47]/95 p-6 shadow-2xl"
                style={{ transform: "translateZ(0)" }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-secondary to-primary text-white">
                      <MessageSquare className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">New project brief</p>
                      <p className="text-xs text-white/50">Just now</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                    Received
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {PROJECT_TYPES.slice(0, 3).map((t) => (
                    <span
                      key={t.label}
                      className="rounded-full px-3 py-1 text-xs font-medium"
                      style={{ backgroundColor: tone(t.hue, 0.72, 0.16, 0.18), color: tone(t.hue, 0.88, 0.12) }}
                    >
                      {t.label}
                    </span>
                  ))}
                </div>

                <div className="mt-5 space-y-2.5">
                  <div className="h-2.5 w-full rounded-full bg-white/10" />
                  <div className="h-2.5 w-4/5 rounded-full bg-white/10" />
                  <div className="h-2.5 w-3/5 rounded-full bg-white/10" />
                </div>

                <div className="mt-6">
                  <div className="flex justify-between text-[11px] text-white/50">
                    <span>Brief completeness</span>
                    <span>85%</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-secondary to-primary" />
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div
                className="ct-bob absolute -left-8 bottom-16 flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#33345a] px-4 py-3 shadow-xl"
                style={{ transform: "translateZ(90px)", ["--d" as string]: "0.5s" }}
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                  <Clock className="size-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Reply in 24h</p>
                  <p className="text-[11px] text-white/50">Guaranteed</p>
                </div>
              </div>

              <div
                className="ct-bob absolute -right-6 -top-2 flex items-center gap-2 rounded-full border border-white/15 bg-[#33345a] py-2 pl-2 pr-4 shadow-xl"
                style={{ transform: "translateZ(120px)", ["--d" as string]: "1.2s" }}
              >
                <span className="flex -space-x-2">
                  {[250, 350, 165].map((h) => (
                    <span
                      key={h}
                      className="size-6 rounded-full border-2 border-[#33345a]"
                      style={{ backgroundColor: tone(h, 0.72, 0.16) }}
                    />
                  ))}
                </span>
                <span className="text-xs font-medium text-white">Team online</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FORM + INFO
      ========================================================== */}
      <section className="relative z-10 -mt-32 pb-20 sm:-mt-36 sm:pb-28 lg:-mt-44">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.45fr_0.75fr] lg:items-start lg:gap-8 lg:px-8">
          {/* ---------------- FORM CARD ---------------- */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-2xl shadow-secondary/10 sm:p-10">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-secondary via-primary to-secondary" />
            <div className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-secondary/10 blur-3xl" />

            {submitted ? (
              <div className="relative py-10 text-center sm:py-16" role="status">
                <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-primary text-white shadow-xl shadow-secondary/30">
                  <CheckCircle2 className="size-10" strokeWidth={1.8} />
                </div>

                <h2 className="mt-8 text-3xl font-bold tracking-tight">
                  Brief received. Thank you!
                </h2>

                <p className="mx-auto mt-4 max-w-md text-base leading-7 text-muted-foreground">
                  We&apos;ve got your message and will reply within one business
                  day to schedule a short intro call.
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
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Start your project
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    It takes about two minutes. Fields marked * are required.
                  </p>
                </div>

                {/* Project type */}
                <fieldset>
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
                          <span className={active ? "text-foreground" : "text-muted-foreground"}>
                            {t.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {error && (
                    <p className="mt-3 text-sm text-destructive" role="alert">
                      {error}
                    </p>
                  )}
                </fieldset>

                {/* Budget */}
                <fieldset>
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
                    <input id="name" name="name" type="text" required autoComplete="name" placeholder="John Doe" className={`h-12 ${inputClass}`} />
                  </Field>

                  <Field id="email" label="Email address *" icon={<Mail className="size-4" />}>
                    <input id="email" name="email" type="email" required autoComplete="email" placeholder="john@company.com" className={`h-12 ${inputClass}`} />
                  </Field>

                  <Field id="phone" label="Phone number" icon={<Phone className="size-4" />}>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+880 1XXX-XXXXXX" className={`h-12 ${inputClass}`} />
                  </Field>

                  <Field id="company" label="Company" icon={<Building2 className="size-4" />}>
                    <input id="company" name="company" type="text" autoComplete="organization" placeholder="Your company" className={`h-12 ${inputClass}`} />
                  </Field>
                </div>

                <Field id="message" label="Tell us about your project *" icon={<MessageSquare className="size-4" />} top>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    placeholder="What are you building? What problem should it solve? Any deadline or links we should see?"
                    className={`resize-y py-3 ${inputClass}`}
                  />
                </Field>

                <div className="flex flex-col gap-5 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-5 text-muted-foreground">
                    By sending this, you agree to be contacted about your
                    inquiry. We never share your details.
                  </p>

                  <button
                    type="submit"
                    className="group inline-flex h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-secondary to-primary px-8 text-sm font-semibold text-white shadow-lg shadow-secondary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary/30 sm:w-auto"
                  >
                    Send project brief
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* ---------------- INFO PANEL ---------------- */}
          <aside className="relative overflow-hidden rounded-3xl border border-white/10 p-6 text-white shadow-2xl shadow-black/10 sm:p-8 lg:sticky lg:top-24" style={{ backgroundColor: DARK }}>
            <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 size-48 rounded-full bg-secondary/25 blur-3xl" />

            <div className="relative">
              <h2 className="text-xl font-bold tracking-tight">Reach us directly</h2>

              <div className="mt-5 divide-y divide-white/10">
                <InfoRow hue={250} icon={<Mail className="size-4" />} label="Email" value="hello@dotskills.com" href="mailto:hello@dotskills.com" />
                <InfoRow hue={165} icon={<Phone className="size-4" />} label="Phone" value="+880 1XXX-XXXXXX" href="tel:+8801000000000" />
                <InfoRow hue={350} icon={<MapPin className="size-4" />} label="Office" value="Dhaka, Bangladesh" />
                <InfoRow hue={60} icon={<Clock className="size-4" />} label="Working hours" value="Sat – Thu, 9:00 AM – 6:00 PM" />
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <h3 className="text-sm font-semibold">What happens next</h3>

                <ol className="mt-5 space-y-5">
                  {NEXT_STEPS.map((s, i) => (
                    <li key={s.title} className="relative flex gap-4">
                      {i < NEXT_STEPS.length - 1 && (
                        <span className="absolute left-3 top-7 h-[calc(100%-0.25rem)] w-px bg-white/15" />
                      )}
                      <span className="relative flex size-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-primary text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold leading-6">{s.title}</p>
                        <p className="text-sm leading-6 text-white/55">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* =========================================================
          FAQ
      ========================================================== */}
      <section className="border-t border-border bg-muted/30 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:px-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Common questions</h2>
            <p className="mt-4 max-w-sm text-base leading-7 text-muted-foreground">
              Quick answers before you get in touch. Can&apos;t find yours? Just
              send us a message.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-all group-open:border-transparent group-open:bg-gradient-to-br group-open:from-secondary group-open:to-primary group-open:text-white">
                    <Plus className="size-4 transition-transform duration-300 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl pr-12 text-sm leading-7 text-muted-foreground sm:text-base">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          CTA BAND
      ========================================================== */}
      <section className="pb-20 pt-4 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary to-primary p-8 text-white sm:p-14">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
            <div className="pointer-events-none absolute -right-10 -top-10 size-64 rounded-full bg-white/15 blur-3xl" />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  Prefer to talk it through?
                </h2>
                <p className="mt-3 max-w-xl text-base text-white/80 sm:text-lg">
                  Drop us a line and we&apos;ll set up a quick call at a time that suits you.
                </p>
              </div>

              <a
                href="mailto:hello@dotskills.com"
                className="group inline-flex h-13 shrink-0 items-center justify-center gap-2.5 self-start rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-neutral-900 shadow-xl transition-all hover:-translate-y-0.5 lg:self-auto"
              >
                hello@dotskills.com
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================
   SMALL COMPONENTS
========================================================= */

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

function InfoRow({
  icon,
  label,
  value,
  href,
  hue,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  hue: number;
}) {
  const content = (
    <>
      <span
        className="flex size-10 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-110"
        style={{ backgroundColor: tone(hue, 0.72, 0.16, 0.18), color: tone(hue, 0.85, 0.14) }}
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-white/50">{label}</span>
        <span className="block break-words text-sm font-semibold">{value}</span>
      </span>
    </>
  );

  const cls = "group flex items-center gap-4 py-4";

  return href ? (
    <a href={href} className={cls}>
      {content}
    </a>
  ) : (
    <div className={cls}>{content}</div>
  );
}
