import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "../../data/clinicData";

export function TestimonialsSection() {
  const items = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="reveal-section bg-white py-16 sm:py-20 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-6 hover:[animation-play-state:paused]">
            {items.map((item, idx) => (
              <article
                key={`${item.id}-${idx}`}
                className="flex w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-stone-200 bg-white p-7 shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md sm:w-[360px] dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <Quote size={22} className="text-zinc-500 dark:text-zinc-400" />
                    <div className="flex gap-1" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star key={starIdx} size={14} fill="#f59e0b" color="#f59e0b" />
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
                    <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      {item.condition}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
