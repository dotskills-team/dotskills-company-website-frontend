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
  /** "mask" (default): transparent logo drawn as one-colour silhouette.
   *  "image": logo with its own background, shown as-is (blended). */
  mode?: "mask" | "image";
};
const clients: Client[] = [
  {
    name: "ARA",
    industry: "E-commerce",
    country: "Bangladesh",
    logo: "/clients/1.png",
  },
  {
    name: "Fujitsu",
    industry: "Fintech",
    country: "UAE",
    logo: "/clients/2.webp",
  },
  {
    name: "Three Dot",
    industry: "Healthcare",
    country: "UK",
    logo: "/clients/3.png",
  },
  {
    name: "galad",
    industry: "Education",
    country: "Bangladesh",
    logo: "/clients/4.png",
  },
  {
    name: "Grace Beauty",
    industry: "Logistics",
    country: "Singapore",
    logo: "/clients/5.png",
  },
  {
    name: "ACFE Bangladesh Chapter",
    industry: "Professional association",
    country: "Bangladesh",
    logo: "/clients/6.png",
    mode: "image",
  },
];

const stats = [
  { icon: Handshake, value: "50+", label: "Clients served" },
  { icon: Rocket, value: "80+", label: "Projects delivered" },
  { icon: Globe2, value: "12", label: "Countries reached" },
  { icon: Repeat2, value: "92%", label: "Clients who return" },
];

const testimonial = {
  // Real client review (from testimonials data)
  quote:
    "They understood my requirements perfectly, communicated professionally, and delivered the work on time with great attention to detail.",
  name: "Mohammad Fahim",
  role: "Client, Dhaka",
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

function ClientCard({ client }: { client: Client }) {
  const mode = client.mode ?? "mask";

  return (
    <div
      className="group/client relative flex h-24 w-52 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border/70 bg-background/90 px-8 py-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-secondary/30 hover:shadow-[0_24px_50px_-28px] hover:shadow-secondary/40 sm:h-28 sm:w-60 sm:px-10"
      title={client.name}
    >
      {/* hover sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[color:var(--ai-blue)]/[0.06] via-transparent to-[color:var(--ai-violet)]/[0.08] opacity-0 transition-opacity duration-500 group-hover/client:opacity-100"
      />
      {client.logo ? (
        mode === "mask" ? (
          /* one-colour silhouette: slate by default, brand gradient on hover */
          <span
            role="img"
            aria-label={`${client.name} logo`}
            className="relative block h-full w-full bg-foreground/55 transition-all duration-500 group-hover/client:scale-105 group-hover/client:bg-gradient-to-r group-hover/client:from-[color:var(--ai-blue)] group-hover/client:to-[color:var(--ai-violet)]"
            style={{
              WebkitMaskImage: `url(${client.logo})`,
              maskImage: `url(${client.logo})`,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          />
        ) : (
          <div className="relative h-full w-full">
            <Image
              src={client.logo}
              alt={`${client.name} logo`}
              fill
              sizes="(min-width: 640px) 200px, 160px"
              className="object-contain opacity-60 mix-blend-multiply grayscale transition-all duration-500 group-hover/client:scale-105 group-hover/client:opacity-100 group-hover/client:grayscale-0"
            />
          </div>
        )
      ) : (
        <span className="relative truncate text-base font-bold tracking-tight text-foreground/70">
          {initials(client.name)} · {client.name}
        </span>
      )}
    </div>
  );
}

function MarqueeRow({ items, reverse = false }: { items: Client[]; reverse?: boolean }) {
  return (
    <div className="ai-marquee-wrap relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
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
      className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-14 lap:py-18 desk:py-24"
    >
      <AiBackground />

      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-3xl px-4 text-center">
          <Eyebrow>Our Clients</Eyebrow>

          <h2
            id="clients-heading"
            className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl"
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
