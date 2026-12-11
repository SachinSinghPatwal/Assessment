import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "../../data/clinicData";
import { SectionHeader } from "../SectionHeader";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="reveal-section bg-white py-16 sm:py-20 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Patient Stories"
          title="Real Recoveries, Real Results"
          subtitle="Hear from patients who trusted VitaMove with their rehabilitation journey."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <Quote size={24} className="text-teal-600 dark:text-teal-400" />
                  <div className="flex gap-1" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} size={15} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                </div>
                <p className="mb-6 text-sm leading-relaxed italic text-slate-700 dark:text-slate-300">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-11 w-11 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <strong className="block text-sm font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </strong>
                  <span className="text-xs font-medium text-teal-700 dark:text-teal-400">
                    {item.condition}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
