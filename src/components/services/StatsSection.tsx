import { stats } from "@/data/stats";

export function StatsSection() {
  return (
    <section className="bg-primary py-16 text-primary-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-4xl font-semibold tracking-tight text-secondary sm:text-5xl">{stat.value}{stat.suffix}</div>
            <div className="mt-2 text-sm text-white/60">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
