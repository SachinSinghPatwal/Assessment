import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Calendar, CheckCircle2, Search } from "lucide-react";
import { CLINIC_INFO, SEARCHABLE_SECTIONS } from "../../data/clinicData";
import { AsciiMotion } from "../ui/AsciiMotion";
import { BackgroundBeams } from "../ui/BackgroundBeams";

export function HeroSection() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const results = query.trim()
    ? SEARCHABLE_SECTIONS.filter(
        (item) =>
          item.label.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (results.length > 0) {
      void navigate(results[0].to);
      setQuery("");
      setFocused(false);
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-stone-200 bg-white py-20 sm:py-26 dark:border-zinc-800 dark:bg-zinc-950">
      <BackgroundBeams />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-6 lg:px-8">
        <div className="hero-animate">
          <AsciiMotion />
        </div>

        <h1 className="hero-animate mb-5 text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
          Restoring Movement,{" "}
          <span className="text-orange-600 dark:text-orange-500">Rebuilding Strength</span>
        </h1>
        <p className="hero-animate mx-auto mb-8 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          At {CLINIC_INFO.fullName}, our licensed physiotherapists combine hands-on manual therapy,
          modern diagnostics, and 1-on-1 exercise rehabilitation to help you recover faster and move
          pain-free.
        </p>

        {/* Large SaaS-style Hero Search Bar */}
        <div className="hero-animate relative mx-auto mb-8 max-w-2xl">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center rounded-2xl border border-stone-200 bg-white p-1.5 shadow-lg shadow-stone-200/50 transition focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none dark:focus-within:border-orange-500"
          >
            <Search size={19} className="ml-3.5 shrink-0 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 150)}
              placeholder="Search treatments, specialists, facilities, or sections..."
              aria-label="Search treatments or sections"
              className="w-full bg-transparent px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none sm:text-base dark:text-zinc-100"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              Search
            </button>
          </form>

          {focused && results.length > 0 && (
            <ul className="absolute right-0 left-0 z-40 mt-2 max-h-64 overflow-y-auto rounded-xl border border-stone-200 bg-white p-1.5 text-left shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseDown={() => {
                      void navigate(item.to);
                      setQuery("");
                      setFocused(false);
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-sm transition hover:bg-orange-50 dark:hover:bg-zinc-800"
                  >
                    <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-orange-600 dark:text-orange-400">
                      {item.category}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hero-animate mb-10 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/contact?enquiry=appointment"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-orange-600 dark:hover:bg-orange-700"
          >
            <Calendar size={18} />
            Book an Appointment
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 transition hover:border-orange-500 hover:text-orange-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-orange-500"
          >
            Explore Our Clinic
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="hero-animate flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-stone-100 pt-6 text-sm font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 size={16} className="text-orange-600 dark:text-orange-500" />
            60-Min 1-on-1 Sessions
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 size={16} className="text-orange-600 dark:text-orange-500" />
            Evidence-Based Care
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 size={16} className="text-orange-600 dark:text-orange-500" />
            Same-Week Assessments
          </span>
        </div>
      </div>
    </section>
  );
}
