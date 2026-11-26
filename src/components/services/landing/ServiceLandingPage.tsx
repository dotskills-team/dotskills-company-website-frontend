import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";

import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow } from "@/components/shared/ai-ui";
import type { LandingBlock, LandingContent, LandingLink } from "./types";

const DARK = "oklch(0.21 0.03 275)";
const H2 =
  "text-[1.9rem] font-black leading-[1.1] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.2rem] lap:text-[2.5rem] desk:text-5xl";
const BODY = "text-sm leading-7 text-muted-foreground sm:text-[15px] desk:text-base desk:leading-8";
const SECTION = "relative isolate overflow-hidden py-16 sm:py-20 lg:py-16 lap:py-20 desk:py-24";

function MoreLink({ link, dark = false }: { link: LandingLink; dark?: boolean }) {
  return (
    <Link
      href={link.href}
      className={`group inline-flex items-center gap-1.5 text-sm font-semibold ${dark ? "text-white" : "text-secondary"}`}
    >
      {link.label}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

function Extras({ block }: { block: LandingBlock }) {
  return (
    <>
      {block.outro && <p className={`mt-8 max-w-3xl ${BODY}`}>{block.outro}</p>}
      {block.quote && (
        <blockquote className="mt-8 max-w-3xl rounded-2xl border border-secondary/20 bg-secondary/[0.05] p-6 text-base italic leading-8 text-foreground">
          {block.quote}
        </blockquote>
      )}
      {block.links && block.links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          {block.links.map((link) => (
            <MoreLink key={link.label} link={link} />
          ))}
        </div>
      )}
    </>
  );
}

function Heading({ block, center = false }: { block: LandingBlock; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <h2 className={H2}>{block.heading}</h2>
      {block.intro && <p className={`mt-4 ${BODY}`}>{block.intro}</p>}
    </div>
  );
}

/* Plain list: heading left, checklist right */
function ListBlock({ block }: { block: Extract<LandingBlock, { kind: "list" }> }) {
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 desk:gap-16">
      <Heading block={block} />
      <div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3 rounded-2xl border border-border/70 bg-background/80 p-4 backdrop-blur transition-colors hover:border-secondary/30"
            >
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span className="text-sm leading-6 text-foreground/80">
                {item.title && <strong className="font-semibold text-foreground">{item.title} </strong>}
                {item.body}
              </span>
            </li>
          ))}
        </ul>
        <Extras block={block} />
      </div>
    </div>
  );
}

/* Ordered list: numbered step cards */
function StepsBlock({ block }: { block: Extract<LandingBlock, { kind: "list" }> }) {
  return (
    <>
      <Heading block={block} />
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 desk:mt-12">
        {block.items.map((item, i) => (
          <li
            key={i}
            className="group relative overflow-hidden rounded-3xl border border-border/70 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/30 hover:shadow-[0_24px_60px_-36px] hover:shadow-secondary/50 lg:p-5 desk:p-6"
          >
            <span aria-hidden className="absolute -right-2 -top-4 font-mono text-7xl font-black text-foreground/[0.05] transition-colors group-hover:text-secondary/[0.12]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="relative inline-flex rounded-full bg-secondary/10 px-2.5 py-1 font-mono text-[11px] font-bold text-secondary">
              Step {String(i + 1).padStart(2, "0")}
            </span>
            {item.title && (
              <h3 className="relative mt-4 text-lg font-bold tracking-tight text-foreground">
                {item.title.replace(/\.$/, "")}
              </h3>
            )}
            <p className="relative mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p>
          </li>
        ))}
      </ol>
      <Extras block={block} />
    </>
  );
}

function CardsBlock({ block }: { block: Extract<LandingBlock, { kind: "cards" }> }) {
  return (
    <>
      <Heading block={block} />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 desk:mt-12 desk:gap-5">
        {block.items.map((item, i) => (
          <li
            key={item.title}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/30 hover:shadow-[0_24px_60px_-36px] hover:shadow-secondary/50 lg:p-5 desk:p-7"
          >
            <span
              aria-hidden
              className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
            />
            <span className="font-mono text-xs font-bold text-secondary">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-lg font-bold tracking-tight text-foreground lg:text-[17px] desk:text-xl">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p>
            {item.note && (
              <p className="mt-3 text-sm leading-6 text-foreground">
                <span className="font-semibold">What you get:</span> {item.note}
              </p>
            )}
            {item.link && (
              <div className="mt-auto pt-5">
                <MoreLink link={item.link} />
              </div>
            )}
          </li>
        ))}
      </ul>
      <Extras block={block} />
    </>
  );
}

function TableBlock({ block }: { block: Extract<LandingBlock, { kind: "table" }> }) {
  return (
    <>
      <Heading block={block} />
      <div className="mt-10 overflow-x-auto rounded-3xl border border-border bg-background lg:mt-8 desk:mt-12">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-white" style={{ backgroundColor: DARK }}>
            <tr>
              {block.columns.map((c) => (
                <th key={c} className="px-5 py-4 font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row[0]} className="border-t border-border transition-colors hover:bg-muted/40">
                {row.map((cell, i) => (
                  <td key={i} className={`px-5 py-4 ${i === 0 ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Extras block={block} />
    </>
  );
}

function Block({ block, index }: { block: LandingBlock; index: number }) {
  const shaded = index % 2 === 0;
  return (
    <section className={`${SECTION} ${shaded ? "border-y border-border bg-muted/30" : ""}`}>
      {shaded && <AiBackground />}
      <Container>
        {block.kind === "cards" && <CardsBlock block={block} />}
        {block.kind === "table" && <TableBlock block={block} />}
        {block.kind === "list" && (block.ordered ? <StepsBlock block={block} /> : <ListBlock block={block} />)}
      </Container>
    </section>
  );
}

export function ServiceLandingPage({ content }: { content: LandingContent }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  const [primary, ...secondaryCtas] = content.ctas;
  const title = content.title.replace(/\s*—\s*$/, "");

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden text-white" style={{ backgroundColor: DARK }}>
        <AiBackground dark />
        <div aria-hidden className="absolute -right-32 top-10 -z-10 size-[30rem] rounded-full bg-[color:var(--ai-blue)]/20 blur-3xl" />
        <div aria-hidden className="absolute -bottom-40 left-10 -z-10 size-[26rem] rounded-full bg-[color:var(--ai-violet)]/15 blur-3xl" />
        <Container className="py-16 sm:py-20 lg:py-16 lap:py-20 desk:py-28">
          <div className="max-w-4xl">
            <Eyebrow dark>Services</Eyebrow>
            <h1 className="mt-6 text-[2.2rem] font-black leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[2.75rem] lap:text-[3.25rem] desk:text-6xl">
              {title}
              <span className="ai-text-gradient-dark mt-2 block text-[0.62em] leading-[1.15] tracking-[-0.03em]">
                {content.h2}
              </span>
            </h1>
            <div className="mt-6 max-w-3xl space-y-4 text-base leading-8 text-white/70 lg:text-[15px] lap:text-base desk:text-lg">
              {content.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {content.stats && <p className="mt-6 text-sm font-semibold text-white sm:text-base">{content.stats}</p>}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {primary && (
                <Link
                  href={primary.href}
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-secondary pl-6 pr-1.5 text-sm font-semibold text-secondary-foreground shadow-lg shadow-secondary/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary/90 lg:h-11 lg:pl-5 desk:h-12 desk:pl-6"
                >
                  {primary.label}
                  <span className="flex size-9 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-0.5 lg:size-8 desk:size-9">
                    <ArrowRight className="size-4" />
                  </span>
                </Link>
              )}
              {secondaryCtas.map((cta) => (
                <Link
                  key={cta.label}
                  href={cta.href}
                  className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.08] lg:h-11 lg:px-5 desk:h-12 desk:px-6"
                >
                  {cta.label}
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {content.blocks.map((block, i) => (
        <Block key={block.heading} block={block} index={i} />
      ))}

      {/* FAQ */}
      <section className={SECTION}>
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 desk:gap-16">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className={`mt-5 ${H2}`}>{content.faqHeading}</h2>
            </div>
            <div className="space-y-3">
              {content.faqs.map(({ q, a }, i) => (
                <details
                  key={q}
                  name="service-faq"
                  open={i === 0}
                  className="group rounded-2xl border border-border bg-background/70 px-5 transition-all duration-300 hover:border-secondary/30 open:border-secondary/30 open:bg-background open:shadow-[0_20px_50px_-30px] open:shadow-secondary/30"
                >
                  <summary className="flex cursor-pointer list-none items-start gap-4 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="mt-0.5 font-mono text-xs font-bold text-muted-foreground group-open:text-secondary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="flex-1 text-[15px] font-semibold leading-snug text-foreground sm:text-base">{q}</h3>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-300 group-open:rotate-45 group-open:border-secondary group-open:bg-secondary group-open:text-secondary-foreground">
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </summary>
                  <p className={`pb-5 pl-8 pr-2 sm:pr-12 ${BODY}`}>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CLOSING CTA */}
      <section className="pb-16 sm:pb-20 lg:pb-16 desk:pb-24">
        <Container>
          <div className="relative isolate overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 lg:p-10 desk:p-14" style={{ backgroundColor: DARK }}>
            <div aria-hidden className="absolute -right-20 -top-24 -z-10 size-80 rounded-full bg-[color:var(--ai-blue)]/35 blur-3xl" />
            <div aria-hidden className="absolute -bottom-28 left-10 -z-10 size-72 rounded-full bg-[color:var(--ai-violet)]/25 blur-3xl" />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <div className="max-w-3xl">
                <h2 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-[2.1rem] desk:text-[2.75rem]">
                  {content.closing.heading}
                </h2>
                <p className="mt-3 text-base leading-7 text-white/70">{content.closing.body}</p>
                {content.closing.note && <p className="mt-3 text-sm text-white/55">{content.closing.note}</p>}
              </div>
              <Link
                href={content.closing.cta.href}
                className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[oklch(0.21_0.03_275)] transition-all hover:-translate-y-0.5"
              >
                {content.closing.cta.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
