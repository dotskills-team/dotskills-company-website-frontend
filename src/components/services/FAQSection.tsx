
import type { FAQItem } from "@/data/types";
import { faqs as defaultFaqs } from "@/data/faqs";

interface FAQSectionProps {
  items?: FAQItem[];
}

export function FAQSection({
  items = defaultFaqs,
}: FAQSectionProps) {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-14 lap:py-18 desk:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
            FAQ
          </p>

          <h2
            className="
              mt-3
              text-3xl font-bold tracking-tight
              text-foreground
              sm:text-4xl
              lg:text-[2.25rem] lap:text-[2.6rem] desk:text-5xl
          "
          >
            Frequently Asked Questions
          </h2>

          <p
            className="
              mx-auto mt-5
              max-w-2xl
              text-base font-medium leading-7
              text-muted-foreground
              sm:text-lg sm:leading-8
              lg:text-xl lg:leading-8
          "
          >
            Find clear answers to common questions about our services,
            development process, technology, pricing, and how we work with
            businesses to build reliable digital products.
          </p>
        </div>

        {/* FAQ List */}
        <div className="mx-auto mt-12 overflow-hidden rounded-2xl border border-border bg-card sm:mt-14">
          {items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-border last:border-b-0"
            >
              <summary
                className="
                  cursor-pointer
                  list-none
                  px-5 py-5
                  pr-12
                  text-base font-semibold
                  leading-6
                  text-card-foreground
                  outline-none
                  transition-colors
                  hover:text-secondary
                  focus-visible:ring-2
                  focus-visible:ring-inset
                  focus-visible:ring-ring
                  sm:px-6 sm:py-6
                  sm:text-lg
                  sm:leading-7
                  [&::-webkit-details-marker]:hidden
                "
              >
                {item.question}
              </summary>

              <div className="px-5 pb-6 sm:px-6">
                <p
                  className="
                    max-w-3xl
                    text-sm font-medium
                    leading-7
                    text-muted-foreground
                    sm:text-base sm:leading-7
                  "
                >
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

