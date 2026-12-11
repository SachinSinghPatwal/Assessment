import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { SEARCHABLE_SECTIONS } from "../../data/clinicData";
import { AnimatedSearchContainer } from "../ui/AnimatedSearchContainer";
import { BackgroundBeams } from "../ui/BackgroundBeams";
import { StreamingText } from "../ui/StreamingText";
import { generate } from "../../lib/transitions/ui-generation.js";
import { useAppStore } from "../../store/useAppStore";

const PROMPT_SUGGESTIONS = [
  "Search orthopedic & spine rehabilitation...",
  "Find sports injury & ACL specialists...",
  "Explore dry needling & manual therapy...",
  "Book a 60-minute 1-on-1 assessment...",
];

function makeCubicBezierEase(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  const sampleX = (s: number) => ((ax * s + bx) * s + cx) * s;
  const sampleY = (s: number) => ((ay * s + by) * s + cy) * s;
  const derX = (s: number) => (3 * ax * s + 2 * bx) * s + cx;

  return (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let s = t;
    for (let i = 0; i < 8; i++) {
      const dx = sampleX(s) - t;
      if (Math.abs(dx) < 1e-6) break;
      const d = derX(s);
      if (d === 0) break;
      s -= dx / d;
    }
    return sampleY(s);
  };
}

export function HeroSection() {
  const navigate = useNavigate();
  const theme = useAppStore((s) => s.theme);
  const heroRef = useRef<HTMLElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const formWrapRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const mirrorRef = useRef<HTMLDivElement>(null);
  const fakePhRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);
  const isClearingRef = useRef(false);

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
    if (!el || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    void document.fonts.ready.then(async () => {
      if (!searchBoxRef.current) return;
      const instance = generate(searchBoxRef.current, {
        variant: "ui",
        mode: "skeleton",
      });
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

  const handleClearWithDissolve = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isClearingRef.current || !query) return;

    const wrap = formWrapRef.current;
    const mirror = mirrorRef.current;
    const fakePh = fakePhRef.current;
    const glow = glowRef.current;
    const input = inputRef.current;
    if (!wrap || !mirror || !fakePh || !glow || !input) {
      setQuery("");
      return;
    }

    isClearingRef.current = true;
    const keepFocus = document.activeElement === input;
    const text = query;
    mirror.textContent = text.replace(/ /g, "\u00a0");

    // Measure text segments for radial-gradient dissolve glow
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.font = "500 15px Inter, sans-serif";
    const inputW = wrap.clientWidth || 560;
    const padLeft = 24;
    const rgb = theme === "dark" ? [255, 255, 255] : [0, 0, 0];
    const layers: string[] = [];
    let x = 0;

    for (const seg of text.split(/(\s+)/)) {
      const w = ctx ? ctx.measureText(seg).width : seg.length * 8;
      if (seg.trim()) {
        const cxPx = padLeft + x + w / 2;
        const hw = Math.max(w * 0.45, 8) * 1.5;
        const stops = [
          { dx: 0, rw: hw * 0.8, rh: 7, a: 0.22 },
          { dx: hw * 0.45, rw: hw * 0.55, rh: 8, a: 0.18 },
          { dx: -hw * 0.4, rw: hw * 0.65, rh: 6, a: 0.16 },
          { dx: hw * 0.15, rw: hw * 0.9, rh: 5, a: 0.14 },
        ];
        for (const l of stops) {
          const lx = (((cxPx + l.dx) / inputW) * 100).toFixed(2);
          layers.push(
            `radial-gradient(ellipse ${Math.max(l.rw, 2).toFixed(1)}px ${l.rh}px at ${lx}% 100%, rgba(${rgb[0]},${rgb[1]},${rgb[2]},${l.a.toFixed(3)}), transparent)`,
          );
        }
      }
      x += w;
    }

    setQuery("");
    wrap.classList.add("is-clearing");

    const clearDur = 1000;
    const textOutDur = 400;
    const textInDur = 400;
    const outFlyPx = 12;
    const inFlyPx = 12;
    const blurPx = 2;
    const glowDelay = 50;
    const peakAt = 0.15;
    const glowOpacity = 0.42;
    const ease = makeCubicBezierEase(0.22, 1, 0.36, 1);

    fakePh.style.transform = `translateY(-${inFlyPx}px)`;
    fakePh.style.opacity = "0.9";
    fakePh.style.filter = `blur(${blurPx}px)`;
    glow.style.background = layers.join(", ");
    glow.style.opacity = "0";

    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / clearDur);
      const e = ease(Math.min(1, elapsed / textOutDur));

      mirror.style.transform = `translateY(${(e * outFlyPx).toFixed(1)}px)`;
      mirror.style.opacity = (1 - e).toFixed(3);
      mirror.style.filter = `blur(${(e * blurPx).toFixed(1)}px)`;

      const pe = ease(Math.min(1, elapsed / textInDur));
      fakePh.style.transform = `translateY(${(-inFlyPx + pe * inFlyPx).toFixed(1)}px)`;
      fakePh.style.opacity = (0.9 + pe * 0.1).toFixed(3);
      fakePh.style.filter = `blur(${(blurPx - pe * blurPx).toFixed(1)}px)`;

      let g = 0;
      if (elapsed > glowDelay) {
        const gp = Math.min(1, (elapsed - glowDelay) / (clearDur - glowDelay));
        g = gp < peakAt ? gp / peakAt : 1 - (gp - peakAt) / (1 - peakAt);
      }
      glow.style.opacity = (g * glowOpacity).toFixed(3);

      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        wrap.classList.remove("is-clearing");
        mirror.style.transform = "";
        mirror.style.opacity = "";
        mirror.style.filter = "";
        mirror.textContent = "";
        fakePh.style.transform = "";
        fakePh.style.opacity = "";
        fakePh.style.filter = "";
        glow.style.opacity = "0";
        glow.style.background = "";
        isClearingRef.current = false;
        if (keepFocus) input.focus({ preventScroll: true });
      }
    };

    requestAnimationFrame(tick);
    if (keepFocus) input.focus({ preventScroll: true });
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

        {/* Hero Search Bar with Input Clear Dissolve Remix */}
        <div ref={searchBoxRef} className="relative mx-auto mb-3 w-full max-w-3xl">
          <AnimatedSearchContainer>
            <form
              ref={formWrapRef}
              onSubmit={handleSearchSubmit}
              className={`p13-search relative flex min-h-[140px] items-start rounded-2xl border border-stone-200 bg-white p-4 transition-[border-color,box-shadow] duration-200 ease-out focus-within:border-zinc-400 focus-within:ring-4 focus-within:ring-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:border-zinc-600 ${
                query.length > 0 ? "has-value" : ""
              }`}
            >
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 150)}
                placeholder="Search"
                autoComplete="off"
                spellCheck={false}
                aria-label="Search treatments or sections"
                className="p13-search__input relative z-10 w-full bg-transparent px-2 py-2 pr-24 text-sm text-zinc-900 focus:outline-none sm:text-base dark:text-zinc-100"
              />
              <div
                ref={mirrorRef}
                aria-hidden="true"
                className="p13-search__text-mirror text-sm text-zinc-900 sm:text-base dark:text-zinc-100"
              >
                {query.replace(/ /g, "\u00a0")}
              </div>
              <div
                ref={fakePhRef}
                aria-hidden="true"
                className="p13-search__fake-placeholder text-sm text-zinc-400 sm:text-base"
              >
                {focused ? "Type to search sections..." : typedText || "Search treatments..."}
              </div>
              <div ref={glowRef} aria-hidden="true" className="p13-search__clear-glow" />

              {query && (
                <button
                  type="button"
                  onPointerDown={(e) => {
                    if (document.activeElement === inputRef.current) e.preventDefault();
                  }}
                  onClick={handleClearWithDissolve}
                  aria-label="Clear search"
                  className="absolute right-14 bottom-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-zinc-500 transition-colors duration-150 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:text-white"
                >
                  <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10 20C15.5228 20 20 15.5228 20 10C20 4.47715 15.5228 0 10 0C4.47715 0 0 4.47715 0 10C0 15.5228 4.47715 20 10 20ZM13.3701 6.62994C13.7253 6.98512 13.7253 7.56072 13.3701 7.91591L11.2856 10.0004L13.3701 12.0848C13.7253 12.44 13.7253 13.0156 13.3701 13.3708C13.0149 13.726 12.4393 13.726 12.0841 13.3708L9.99962 11.2864L7.91515 13.3708C7.55997 13.726 6.98437 13.726 6.62919 13.3708C6.27401 13.0156 6.27401 12.44 6.62919 12.0848L8.71366 10.0004L6.62919 7.91591C6.27401 7.56072 6.27401 6.98512 6.62919 6.62994C6.98437 6.27476 7.55997 6.27476 7.91515 6.62994L9.99962 8.71441L12.0841 6.62994C12.4393 6.27476 13.0149 6.27476 13.3701 6.62994Z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
              )}

              <button
                type="submit"
                aria-label="Search"
                className="group/btn absolute right-3 bottom-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-white transition-[background-color,transform] duration-150 ease-out hover:bg-zinc-800 active:scale-[0.96] dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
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
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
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
