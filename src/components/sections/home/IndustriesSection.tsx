import { Container } from "@/components/shared/container";
import { Eyebrow } from "@/components/shared/ai-ui";
import { industries } from "./home.content";

const pad = (n: number) => String(n).padStart(2, "0");

export default function IndustriesSection() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="relative border-y border-border bg-muted/30 py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-14">
          <div>
            <Eyebrow>Industries</Eyebrow>
            <h2
              id="industries-heading"
              className="mt-5 text-[2rem] font-black leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl"
            >
              Industries <span className="ai-text-gradient">We Serve</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            We have shipped projects for service businesses, transport, engineering and energy
            companies. Each industry gets features matched to how it earns money.
          </p>
        </div>

        <ul className="mt-10 grid border-t border-border sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {industries.map((item, i) => (
            <li
              key={item.industry}
              className="group flex flex-col gap-3 border-b border-border py-7 sm:px-6 sm:odd:border-r lg:border-r lg:odd:border-r lg:[&:nth-child(3n)]:border-r-0"
            >
              <span className="font-mono text-xs font-bold text-secondary">{pad(i + 1)}</span>
              <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {item.industry}
              </h3>
              <p className="text-sm leading-7 text-muted-foreground sm:text-base">{item.built}</p>
              {item.examples && (
                <p className="mt-auto pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/70">
                  {item.examples}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
