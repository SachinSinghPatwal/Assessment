import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { X } from "lucide-react";
import { SEARCHABLE_SECTIONS } from "../../data/clinicData";
import { AnimatedSearchContainer } from "../ui/AnimatedSearchContainer";
import { BackgroundBeams } from "../ui/BackgroundBeams";
import { StreamingText } from "../ui/StreamingText";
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
      ).slice(0, 5)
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
      className="relative flex min-h-[calc(100dvh-4rem)] items-center justify-center overflow-hidden bg-white py-16 text-zinc-900 sm:py-20 dark:bg-zinc-950 dark:text-white"
    >
      <BackgroundBeams />
      <div className="relative mx-auto w-full max-w-3xl px-5 text-center sm:px-6 lg:px-8">
        <h1 className="hero-reveal mb-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl dark:text-white">
          <StreamingText text="Restoring Movement," />{" "}
          <span className="text-zinc-600 dark:text-zinc-400">
            <StreamingText text="Rebuilding Strength" speedMs={85} />
          </span>
        </h1>
        <p className="hero-reveal mx-auto mb-7 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
          14+ years of clinical excellence, 12,000+ patients rehabilitated, and 98% satisfaction
          through dedicated 1-on-1 physiotherapy care.
        </p>

        {/* Wider, taller Hero Search Bar with bottom-right small Search button */}
        <div ref={searchBoxRef} className="relative mx-auto mb-3 w-full max-w-3xl">
          <AnimatedSearchContainer>
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex min-h-[140px] items-start rounded-2xl border border-stone-200 bg-white p-4 transition-[border-color,box-shadow] duration-200 ease-out focus-within:border-zinc-400 focus-within:ring-4 focus-within:ring-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:border-zinc-600"
            >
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
                className="w-full bg-transparent px-2 py-2 pr-24 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none sm:text-base dark:text-zinc-100"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-14 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-zinc-500 transition-colors duration-150 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
              <button
                type="submit"
                aria-label="Search"
                className="group/btn absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-white transition-[background-color,transform] duration-150 ease-out hover:bg-zinc-800 active:scale-[0.96] dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="17"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="transition-transform duration-200 ease-out group-hover/btn:scale-110 group-hover/btn:-rotate-12"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m21 21-3.49-3.49m0 0A8.5 8.5 0 1 0 5.49 5.49a8.5 8.5 0 0 0 12.02 12.02Z"
                    fill="none"
                  />
                </svg>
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

        {/* Clickable Page Links below search bar (left-aligned) */}
        <div className="hero-reveal flex flex-wrap items-center justify-start gap-2">
          <Link
            to="/contact?enquiry=appointment"
            className="rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-medium text-zinc-700 transition-colors duration-150 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:text-white"
          >
            Book Appointment
          </Link>
          <Link
            to="/about"
            className="rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-medium text-zinc-700 transition-colors duration-150 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:text-white"
          >
            About Clinic
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-medium text-zinc-700 transition-colors duration-150 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:text-white"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
