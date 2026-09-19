import { CheckCircle2 } from "lucide-react";

const items = ["Experienced Team", "Modern Technology", "Scalable Architecture", "Clean Code", "Security First", "Agile Development", "Transparent Communication", "Long-Term Support"];

export function WhyChooseUs() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">Why us</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Engineering with a long-term mindset</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border bg-card p-4">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
