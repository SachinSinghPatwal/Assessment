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
    const el = searchBoxRef.current;
    if (!el) return;

    let cancelled = false;
    let run: { cancel?: () => void } | undefined;

    void document.fonts.ready.then(async () => {
      if (cancelled || !searchBoxRef.current) return;
      const instance = generate(searchBoxRef.current, {
        variant: "ui",
        mode: "skeleton",
      });
      run = instance;
      try {
        await instance.finished;
      } finally {
        if (searchBoxRef.current) {
          searchBoxRef.current.style.opacity = "1";
          searchBoxRef.current.style.clipPath = "";
          searchBoxRef.current.style.filter = "";
        }
      }
    });

    return () => {
      cancelled = true;
      run?.cancel?.();
    };
  }, []);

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
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-white py-16 sm:py-20 dark:bg-zinc-950"
    >
      <BackgroundBeams />
      <div className="relative mx-auto w-full max-w-3xl px-5 text-center sm:px-6 lg:px-8">
        <h1 className="hero-reveal mb-8 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl dark:text-white">
          Restoring Movement,{" "}
          <span className="text-orange-600 dark:text-orange-500">Rebuilding Strength</span>
        </h1>

        {/* Taller, narrower Hero Search Bar with Agent Generation Reveal */}
        <div ref={searchBoxRef} className="relative mx-auto mb-6 w-full max-w-xl">
          <AnimatedSearchContainer>
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center rounded-2xl border border-stone-200 bg-white p-2.5 transition-[border-color,box-shadow] duration-200 ease-out focus-within:border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/10 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:border-orange-500"
            >
              <Search size={20} className="ml-3 shrink-0 text-orange-600 dark:text-orange-400" />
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
                className="w-full bg-transparent px-3.5 py-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none sm:py-4 sm:text-base dark:text-zinc-100"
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

        {/* Action & Trust Badges below search bar */}
        <div className="hero-reveal flex flex-wrap items-center justify-center gap-2.5">
          <Link
            to="/contact?enquiry=appointment"
            className="inline-flex items-center gap-1.5 rounded-full bg-orange-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-orange-700 active:scale-[0.96]"
          >
            <Calendar size={13} />
            Book an Appointment
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-orange-500 hover:text-orange-600 active:scale-[0.96] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            Explore Our Clinic
            <ArrowRight size={13} />
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <CheckCircle2 size={13} className="text-orange-600 dark:text-orange-400" />
            60-Min 1-on-1 Sessions
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <CheckCircle2 size={13} className="text-orange-600 dark:text-orange-400" />
            Same-Week Assessments
          </span>
        </div>
      </div>
    </section>
  );
}
