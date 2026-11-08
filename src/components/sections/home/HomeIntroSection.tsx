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
    <section aria-labelledby="intro-heading" className="relative py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow>Who We Are</Eyebrow>
            <h2
              id="intro-heading"
              className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl"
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

          <div className="space-y-5 text-base leading-8 text-muted-foreground lg:pt-12 lg:text-lg lg:leading-8">
            <p>
              <strong className="font-semibold text-foreground">DotSkills (DotSkillsBD)</strong> is a
              software development company in Bangladesh, based in Dhaka. We build custom software,
              WordPress websites, Laravel and MERN stack web applications, and e-commerce platforms
              for startups, SMEs and enterprises.
            </p>
            <p>
              Our developers, designers and digital strategists have completed 100 projects for
              clients in Bangladesh, the UAE and New Zealand. Because we also run SEO and ad
              campaigns, we build software that is ready to attract customers from day one.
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
