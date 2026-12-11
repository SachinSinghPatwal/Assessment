import type { StatsGridProps } from "../../types";

export function StatsGrid({ stats, columns = 4 }: StatsGridProps) {
  const gridClass =
    columns === 2
      ? "mx-auto grid max-w-lg grid-cols-2 gap-4"
      : "grid gap-5 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={gridClass}>
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-1 text-3xl font-extrabold text-orange-600 dark:text-orange-400">
            {stat.value}
          </div>
          <div className="text-sm font-medium text-slate-600 dark:text-slate-400">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
