import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "../../data/clinicData";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const renderCard = (item: (typeof TESTIMONIALS)[number]) => (
    <article
      key={item.id}
      className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md sm:p-7 dark:border-zinc-800 dark:bg-zinc-900"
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
  );

  return (
    <section id="testimonials" className="reveal-section bg-white py-16 sm:py-20 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Desktop & Tablet static grid */}
        <div className="hidden gap-6 md:grid md:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((item) => renderCard(item))}
        </div>

        {/* Mobile-only single card with Prev/Next buttons */}
        <div className="md:hidden">
          {renderCard(TESTIMONIALS[activeIndex])}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-zinc-700 transition hover:border-zinc-400 active:scale-[0.96] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {activeIndex + 1} / {TESTIMONIALS.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-zinc-700 transition hover:border-zinc-400 active:scale-[0.96] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
