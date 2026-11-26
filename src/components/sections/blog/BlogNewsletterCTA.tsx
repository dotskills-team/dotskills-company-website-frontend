import { Container } from "@/components/shared/container";

export default function BlogNewsletterCTA() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-14 lap:py-18 desk:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-105 w-105 -translate-x-1/2 rounded-full bg-secondary/5 blur-[120px]" />
      </div>

      <Container>
        <div className="relative overflow-hidden rounded-[30px] bg-primary px-8 py-14 text-center md:px-16">
          <h2 className="mx-auto max-w-xl text-3xl font-black tracking-tight text-primary-foreground md:text-4xl">
            Get our best engineering notes,
            <span className="bg-linear-to-r from-secondary to-white bg-clip-text text-transparent">
              {" "}monthly
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-primary-foreground/60">
            One email a month. No sales pitches — just what we&apos;re learning
            while building ERP, SaaS, and AI products.
          </p>

          <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@company.com"
              className="w-full flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/40 outline-none transition-colors focus:border-secondary"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-lg shadow-secondary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary/90"
            >
              Subscribe
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
