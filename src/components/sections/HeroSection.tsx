import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ArrowRight, Calendar, CheckCircle2, Search } from "lucide-react";
import { SEARCHABLE_SECTIONS } from "../../data/clinicData";
import { AnimatedSearchContainer } from "../ui/AnimatedSearchContainer";
import { BackgroundBeams } from "../ui/BackgroundBeams";
import { generate } from "../../lib/transitions/ui-generation.js";

const PROMPT_SUGGESTIONS = [
  "Search orthopedic & spine rehabilitation...",
  "Find sports injury & ACL specialists...",
  "Explore dry needling & manual therapy...",
  "Book a 60-minute 1-on-1 assessment...",
];

export function HeroSection() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const el = searchBoxRef.current;
    if (!el) return;

    let cancelled = false;
    let run: { cancel?: () => void } | undefined;

    void document.fonts.ready.then(() => {
      if (cancelled || !searchBoxRef.current) return;
      run = generate(searchBoxRef.current, {
        variant: "ui",
        mode: "skeleton",
      });
    });

    return () => {
      cancelled = true;
      run?.cancel?.();
    };
  }, []);
  const [promptIndex, setPromptIndex] = useState(0);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (query || focused) return;
    const target = PROMPT_SUGGESTIONS[promptIndex];
    let charIdx = 0;

    const typeTimer = setInterval(() => {
      charIdx += 1;
      setTypedText(target.slice(0, charIdx));
      if (charIdx >= target.length) {
        clearInterval(typeTimer);
        setTimeout(() => {
          setPromptIndex((prev) => (prev + 1) % PROMPT_SUGGESTIONS.length);
        }, 1800);
      }
    }, 38);

    return () => clearInterval(typeTimer);
  }, [promptIndex, query, focused]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-reveal", {
        opacity: 0,
        y: 12,
        filter: "blur(4px)",
        duration: 0.3,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,filter",
      });
    });
    return () => mm.revert();
  }, []);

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
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100vh-4.5rem)] items-center justify-center overflow-hidden border-b border-stone-200 bg-white py-16 sm:py-20 dark:border-zinc-800 dark:bg-zinc-950"
    >
      <BackgroundBeams />
      <div className="relative mx-auto w-full max-w-4xl px-5 text-center sm:px-6 lg:px-8">
        <h1 className="hero-reveal mb-8 text-5xl font-extrabold tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl lg:leading-[1.08] dark:text-white">
          Restoring Movement,{" "}
          <span className="text-orange-600 dark:text-orange-500">Rebuilding Strength</span>
        </h1>

        {/* Large Lovable-style Hero Search Bar with Agent Generation Reveal */}
        <div ref={searchBoxRef} className="hero-reveal relative mx-auto mb-10 w-full max-w-3xl">
          <AnimatedSearchContainer>
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center rounded-[14px] border border-stone-200/80 bg-white p-2 transition-[border-color,box-shadow] duration-200 ease-out focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:border-orange-500"
            >
              <Search size={20} className="ml-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 150)}
                placeholder={
                  focused ? "Type to search sections..." : typedText || "Search treatments..."
                }
                aria-label="Search treatments or sections"
                className="w-full bg-transparent px-3.5 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none sm:py-3.5 sm:text-base dark:text-zinc-100"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-orange-700 active:scale-[0.96] sm:px-6"
              >
                Search
              </button>
            </form>
          </AnimatedSearchContainer>

          <ul
            aria-hidden={!(focused && results.length > 0)}
            className={`absolute right-0 left-0 z-40 mt-2 max-h-64 origin-top overflow-y-auto rounded-xl border border-stone-200 bg-white p-1.5 text-left shadow-xl transition-[opacity,transform] ease-out dark:border-zinc-800 dark:bg-zinc-900 ${
              focused && results.length > 0
                ? "pointer-events-auto translate-y-0 scale-100 opacity-100 duration-[250ms]"
                : "pointer-events-none -translate-y-2 scale-[0.97] opacity-0 duration-150"
            }`}
          >
            {results.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onMouseDown={() => {
                    void navigate(item.to);
                    setQuery("");
                    setFocused(false);
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-sm transition-colors duration-150 hover:bg-orange-50 dark:hover:bg-zinc-800"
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
        </div>

        <div className="hero-reveal mb-10 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/contact?enquiry=appointment"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-zinc-800 active:scale-[0.96] dark:bg-orange-600 dark:hover:bg-orange-700"
          >
            <Calendar size={18} />
            Book an Appointment
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-800 transition-[border-color,color,transform] duration-150 ease-out hover:border-orange-500 hover:text-orange-600 active:scale-[0.96] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-orange-500"
          >
            Explore Our Clinic
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="hero-reveal flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-stone-100 pt-6 text-sm font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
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
