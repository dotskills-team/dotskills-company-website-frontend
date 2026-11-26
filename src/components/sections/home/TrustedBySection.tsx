import { Container } from "@/components/shared/container";
import { AiBackground, Eyebrow } from "@/components/shared/ai-ui";
import { techLayers } from "./home.content";
import {
  SiReact, SiNextdotjs, SiJavascript, SiHtml5, SiCss, SiNodedotjs, SiExpress, SiLaravel,
  SiPhp, SiMongodb, SiMysql, SiWordpress, SiElementor, SiWoocommerce, SiFlutter,
  SiGoogleanalytics, SiGoogletagmanager, SiMeta, SiGithub,
} from "react-icons/si";

const logos = [
  { name: "React", icon: SiReact, color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-slate-900", bg: "bg-slate-900/5", border: "border-slate-900/10" },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-500", bg: "bg-yellow-500/10", border: "border-yellow-500/20" },
  { name: "HTML5", icon: SiHtml5, color: "text-orange-600", bg: "bg-orange-600/10", border: "border-orange-600/20" },
  { name: "CSS3", icon: SiCss, color: "text-blue-600", bg: "bg-blue-600/10", border: "border-blue-600/20" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-600", bg: "bg-green-600/10", border: "border-green-600/20" },
  { name: "Express", icon: SiExpress, color: "text-slate-700", bg: "bg-slate-700/5", border: "border-slate-700/10" },
  { name: "Laravel", icon: SiLaravel, color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20" },
  { name: "PHP", icon: SiPhp, color: "text-indigo-500", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-500", bg: "bg-green-500/10", border: "border-green-500/20" },
  { name: "MySQL", icon: SiMysql, color: "text-sky-600", bg: "bg-sky-600/10", border: "border-sky-600/20" },
  { name: "WordPress", icon: SiWordpress, color: "text-blue-700", bg: "bg-blue-700/10", border: "border-blue-700/20" },
  { name: "Elementor", icon: SiElementor, color: "text-pink-600", bg: "bg-pink-600/10", border: "border-pink-600/20" },
  { name: "WooCommerce", icon: SiWoocommerce, color: "text-purple-600", bg: "bg-purple-600/10", border: "border-purple-600/20" },
  { name: "Flutter", icon: SiFlutter, color: "text-sky-500", bg: "bg-sky-500/10", border: "border-sky-500/20" },
  { name: "Google Analytics 4", icon: SiGoogleanalytics, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  { name: "Google Tag Manager", icon: SiGoogletagmanager, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { name: "Meta Pixel", icon: SiMeta, color: "text-blue-600", bg: "bg-blue-600/10", border: "border-blue-600/20" },
  { name: "GitHub", icon: SiGithub, color: "text-slate-800", bg: "bg-slate-800/5", border: "border-slate-800/10" },
];

type Logo = (typeof logos)[number];

function LogoCard({ logo }: { logo: Logo }) {
  const Icon = logo.icon;
  return (
    <div className="group/logo flex h-16 min-w-[10.5rem] shrink-0 items-center gap-3 rounded-2xl border border-border/70 bg-background px-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-lg hover:shadow-secondary/10 sm:h-[4.5rem] sm:min-w-[12rem] sm:px-5">
      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover/logo:scale-110 ${logo.bg} ${logo.border}`}
      >
        <Icon className={`size-5 ${logo.color}`} />
      </span>
      <span className="text-sm font-bold tracking-tight text-foreground sm:text-base">
        {logo.name}
      </span>
    </div>
  );
}

function MarqueeRow({ items, reverse = false }: { items: Logo[]; reverse?: boolean }) {
  return (
    <div className="ai-marquee-wrap relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className={`ai-marquee ${reverse ? "ai-marquee-rev" : ""}`}>
        {[0, 1].map((g) => (
          <div
            key={g}
            aria-hidden={g === 1}
            className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4"
          >
            {items.map((logo) => (
              <LogoCard key={`${g}-${logo.name}`} logo={logo} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TrustedBySection() {
  return (
    <section className="relative isolate overflow-hidden py-16 sm:py-20 lg:py-14 lap:py-18 desk:py-24">
      <AiBackground />

      <Container>
        <div className="mx-auto max-w-3xl px-4 text-center">
          <Eyebrow>Our Technology Stack</Eyebrow>

          <h2 className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl">
            Technologies and{" "}
            <span className="ai-text-gradient">Tech Stack</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            We choose proven, well-supported technologies so your software
            stays secure and easy to maintain.
          </p>
        </div>

        <div className="mt-10 space-y-3 sm:mt-12 sm:space-y-4">
          <MarqueeRow items={logos} />
          <MarqueeRow items={[...logos].reverse()} reverse />
        </div>

        <dl className="mx-auto mt-12 grid max-w-6xl gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:mt-10 lap:mt-12 desk:mt-16 lg:grid-cols-3">
          {techLayers.map((t, i) => (
            <div
              key={t.layer}
              className={`bg-background p-5 transition-colors hover:bg-secondary/[0.03] sm:p-6 ${
                // last item fills the leftover cells so the grid never shows an empty gap
                i === techLayers.length - 1 && techLayers.length % 3 === 1 ? "lg:col-span-3" : ""
              } ${i === techLayers.length - 1 && techLayers.length % 2 === 1 ? "sm:col-span-2" : ""}`}
            >
              <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-secondary">{t.layer}</dt>
              <dd className="mt-2 text-sm font-medium leading-7 text-foreground sm:text-base">{t.items.join(", ")}</dd>
            </div>
          ))}
        </dl>

        <div className="mx-auto mt-10 flex max-w-4xl items-center gap-4 sm:mt-12">
          <div className="ai-hairline flex-1" />
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Stack / {String(logos.length).padStart(2, "0")} technologies
          </p>
          <div className="ai-hairline flex-1" />
        </div>
      </Container>
    </section>
  );
}
