import Image from "next/image";
import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow } from "@/components/shared/ai-ui";
import { Quote, Star, Globe2, Handshake, Rocket, Repeat2 } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  DATA — only edit this part                                                */
/*  logo: put the file in /public/clients/ (svg/png). If omitted, a monogram  */
/*  badge is generated from the client name automatically.                    */
/*  Tip: use logos with a transparent background, ideally wide (landscape).   */
/*  bg: "dark" (default) for white/light logos, "light" for dark logos.       */
/* -------------------------------------------------------------------------- */

type Client = {
  name: string;
  industry: string;
  country?: string;
  logo?: string;
  /** Card background behind the logo. "dark" (default) suits white/light
   *  logos, "light" suits dark/colored logos. */
  bg?: "dark" | "light";
};
const clients: Client[] = [
  {
    name: "Client One",
    industry: "E-commerce",
    country: "Bangladesh",
    logo: "/clients/1.png",
  },
  {
    name: "Client Two",
    industry: "Fintech",
    country: "UAE",
    logo: "/clients/2.webp",
  },
  {
    name: "Client Three",
    industry: "Healthcare",
    country: "UK",
    logo: "/clients/3.png",
  },
  {
    name: "Client Four",
    industry: "Education",
    country: "Bangladesh",
    logo: "/clients/4.png",
  },
  {
    name: "Client Five",
    industry: "Logistics",
    country: "Singapore",
    logo: "/clients/5.png",
  },
];

const stats = [
  { icon: Handshake, value: "50+", label: "Clients served" },
  { icon: Rocket, value: "80+", label: "Projects delivered" },
  { icon: Globe2, value: "12", label: "Countries reached" },
  { icon: Repeat2, value: "92%", label: "Clients who return" },
];

const testimonial = {
  quote:
    "They understood our product from day one and shipped a fast, stable platform without the usual back and forth. Communication was clear at every step.",
  name: "Full Name",
  role: "CEO, Company Name",
  rating: 5,
};

/* -------------------------------------------------------------------------- */

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/**
 * Logo-only card.
 * - Fixed card size so every logo sits in the same visual "slot".
 * - Logo fills the slot with object-contain, so wide and square logos both
 *   keep their proportions and never get cropped or stretched.
 * - Solid background (dark brand color by default) so the logo is always
 *   clearly visible. Set `bg: "light"` on a client for dark logos.
 */
const cardTheme = {
  dark: "border-white/10 bg-[oklch(25.7%_0.09_281.288)] hover:border-white/30 hover:shadow-lg hover:shadow-black/20",
  light:
    "border-border/70 bg-white hover:border-secondary/40 hover:shadow-lg hover:shadow-secondary/10",
} as const;

function ClientCard({ client }: { client: Client }) {
  const theme = client.bg ?? "dark";
  const isDark = theme === "dark";

  return (
    <div
      className={`group/client flex h-24 w-52 shrink-0 items-center justify-center rounded-2xl border px-7 py-5 shadow-sm transition-all duration-300 hover:-translate-y-1 sm:h-28 sm:w-64 sm:px-9 sm:py-6 ${cardTheme[theme]}`}
      title={client.name}
    >
      {client.logo ? (
        <div className="relative h-full w-full">
          <Image
            src={client.logo}
            alt={`${client.name} logo`}
            fill
            sizes="(min-width: 640px) 200px, 160px"
            unoptimized={client.logo.endsWith(".svg")}
            className="object-contain transition-transform duration-300 group-hover/client:scale-105"
          />
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <span
            className={`flex size-11 items-center justify-center rounded-xl border text-sm font-black tracking-tight ${
              isDark
                ? "border-white/15 bg-white/10 text-white"
                : "border-border/70 bg-muted/60 text-foreground/70"
            }`}
          >
            {initials(client.name)}
          </span>
          <span
            className={`truncate text-base font-bold tracking-tight ${
              isDark ? "text-white" : "text-foreground/80"
            }`}
          >
            {client.name}
          </span>
        </div>
      )}
    </div>
  );
}

function MarqueeRow({ items, reverse = false }: { items: Client[]; reverse?: boolean }) {
  return (
    <div className="ai-marquee-wrap relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className={`ai-marquee ${reverse ? "ai-marquee-rev" : ""}`}>
        {[0, 1].map((g) => (
          <div
            key={g}
            aria-hidden={g === 1}
            className="flex shrink-0 gap-4 pr-4 sm:gap-6 sm:pr-6"
          >
            {items.map((client) => (
              <ClientCard key={`${g}-${client.name}`} client={client} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OurClientsSection() {
  return (
    <section
      aria-labelledby="clients-heading"
      className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <AiBackground />

      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl px-4 text-center">
          <Eyebrow>Our Clients</Eyebrow>

          <h2
            id="clients-heading"
            className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl"
          >
            Trusted by teams that{" "}
            <span className="ai-text-gradient">build to last</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            From early-stage startups to established companies, we partner with
            businesses across industries to design, build, and scale reliable
            digital products.
          </p>
        </div>

        {/* Client marquee */}
        <div className="mt-10 space-y-2 sm:mt-12 sm:space-y-3">
          <MarqueeRow items={clients} />
          <MarqueeRow items={[...clients].reverse()} reverse />
        </div>

        {/* Stats + testimonial */}
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 px-4 sm:mt-16 lg:grid-cols-5 lg:gap-5">
          {/* Stats */}
          <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-3">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="group/stat relative overflow-hidden rounded-3xl border border-border/70 bg-background p-5 shadow-sm transition-all duration-300 hover:border-secondary/40 hover:shadow-lg hover:shadow-secondary/10 sm:p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-xl border border-secondary/20 bg-secondary/10 text-secondary transition-transform duration-300 group-hover/stat:scale-110">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <dd className="mt-5 text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                  {value}
                </dd>
                <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
              </div>
            ))}
          </dl>

          {/* Testimonial */}
          <figure className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/70 bg-background p-6 shadow-sm sm:p-8 lg:col-span-2">
            <Quote
              className="absolute right-5 top-5 size-14 text-secondary/10"
              aria-hidden="true"
            />

            <div
              className="flex gap-1 text-amber-500"
              role="img"
              aria-label={`${testimonial.rating} out of 5 stars`}
            >
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" aria-hidden="true" />
              ))}
            </div>

            <blockquote className="mt-5 text-base leading-7 text-foreground sm:text-lg">
              “{testimonial.quote}”
            </blockquote>

            <figcaption className="mt-6 flex items-center gap-3 border-t border-border/70 pt-5">
              <span className="flex size-11 items-center justify-center rounded-full bg-secondary/10 text-sm font-black text-secondary">
                {initials(testimonial.name)}
              </span>
              <span>
                <span className="block text-sm font-bold text-foreground">
                  {testimonial.name}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {testimonial.role}
                </span>
              </span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
