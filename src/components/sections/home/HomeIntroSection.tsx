import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Eyebrow } from "@/components/shared/ai-ui";

const offerings = [
  "Custom software",
  "WordPress websites",
  "Laravel web applications",
  "MERN stack web applications",
  "E-commerce platforms",
];

export default function HomeIntroSection() {
  return (
    <section aria-labelledby="intro-heading" className="relative py-16 sm:py-20 lg:py-14 lap:py-18 desk:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lap:gap-12 desk:gap-16">
          <div>
            <Eyebrow>Who We Are</Eyebrow>
            <h2
              id="intro-heading"
              className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl"
            >
              A Software Company in Dhaka{" "}
              <span className="ai-text-gradient">Focused on Results</span>
            </h2>

            <ul className="mt-8 flex flex-wrap gap-2">
              {offerings.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground sm:text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 text-justify text-base leading-8 text-muted-foreground [hyphens:auto] lg:pt-8 lap:pt-10 desk:pt-12 lg:text-[15px] lap:text-base desk:text-lg lg:leading-8">
            <p>
              <strong className="font-semibold text-foreground">DotSkills (DotSkillsBD)</strong> is a{" "}
              <strong className="font-semibold text-foreground">software development company in Bangladesh</strong>, based in Dhaka. We build{" "}
              <strong className="font-semibold text-foreground">custom software</strong>, <strong className="font-semibold text-foreground">WordPress websites</strong>,{" "}
              <strong className="font-semibold text-foreground">Laravel and MERN stack web applications</strong>, and{" "}
              <strong className="font-semibold text-foreground">e-commerce platforms</strong> for startups, SMEs and enterprises.
            </p>
            <p>
              Our developers, designers and digital strategists have completed{" "}
              <strong className="font-semibold text-foreground">100 projects</strong> for clients in{" "}
              <strong className="font-semibold text-foreground">Bangladesh, the UAE and New Zealand</strong>. Because we also run{" "}
              <strong className="font-semibold text-foreground">SEO and ad campaigns</strong>, we build software that is{" "}
              <strong className="font-semibold text-foreground">ready to attract customers from day one</strong>.
            </p>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-semibold text-foreground transition-colors hover:border-secondary hover:text-secondary sm:text-base"
            >
              Learn more about DotSkills
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
