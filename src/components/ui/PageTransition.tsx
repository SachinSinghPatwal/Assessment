import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { PageTransitionProps } from "../../types";

/**
 * Smooth GSAP page transition wrapper triggered on route changes
 * between Home, About Us, and Contact Us.
 */
export function PageTransition({ children, routeKey }: PageTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 14, filter: "blur(4px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.4,
          ease: "power3.out",
          clearProps: "transform,filter",
        },
      );
    });

    return () => mm.revert();
  }, [routeKey]);

  return (
    <div ref={containerRef} className="w-full">
      {children}
    </div>
  );
}
