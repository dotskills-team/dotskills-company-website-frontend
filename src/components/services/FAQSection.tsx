import type { FAQItem } from "@/data/types";
import { faqs as defaultFaqs } from "@/data/faqs";

export function FAQSection({ items = defaultFaqs }: { items?: FAQItem[] }) {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Frequently Asked Questions</h2>
        </div>
        <div className="mt-10 divide-y rounded-2xl border bg-card px-6">
          {items.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="cursor-pointer list-none pr-8 font-medium outline-none marker:hidden focus-visible:ring-2 focus-visible:ring-ring">
                {item.question}
              </summary>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
