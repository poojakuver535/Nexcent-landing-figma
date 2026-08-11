import StatCard from "@/components/ui/StatCard";
import { stats } from "@/lib/content";

export default function Stats() {
  return (
    <section className="bg-surface-50">
      <div className="container py-16 md:py-20 grid gap-10 md:grid-cols-2 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight tracking-tight">
            {stats.titleLeading} <br />
            <span className="text-brand">{stats.titleAccent}</span>
          </h2>
          <p className="mt-4 text-ink-500">{stats.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {stats.stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
