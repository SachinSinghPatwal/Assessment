import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "../../data/clinicData";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="reveal-section bg-white py-16 sm:py-20 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-7 shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <Quote size={24} className="text-orange-600 dark:text-orange-400" />
                  <div className="flex gap-1" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} size={15} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                </div>
                <p className="mb-6 text-sm leading-relaxed italic text-zinc-700 dark:text-zinc-300">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-stone-200 pt-4 dark:border-zinc-800">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-11 w-11 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <strong className="block text-sm font-bold text-zinc-900 dark:text-white">
                    {item.name}
                  </strong>
                  <span className="text-xs font-medium text-orange-600 dark:text-orange-400">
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
