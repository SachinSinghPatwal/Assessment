import { APPROACHES } from "../../data/clinicData";
import type { ApproachesSectionProps } from "../../types";
import { SectionHeader } from "../SectionHeader";
import { CardSpotlight } from "../ui/CardSpotlight";

export function ApproachesSection({
  id = "approaches",
  eyebrow = "Our Approach",
  title,
  subtitle,
  columns = 4,
}: ApproachesSectionProps) {
  const gridClass =
    columns === 2 ? "grid gap-6 md:grid-cols-2" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section id={id} className="reveal-section bg-white py-16 sm:py-20 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className={gridClass}>
          {APPROACHES.map((item) => (
            <CardSpotlight key={item.id}>
              <span className="text-xs font-bold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                {item.tag}
              </span>
              <h3 className="mt-2.5 mb-2 text-lg font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </CardSpotlight>
          ))}
        </div>
      </div>
    </section>
  );
}
