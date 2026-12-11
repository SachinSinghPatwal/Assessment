import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

interface PageTransitionProps {
  children: ReactNode;
  routeKey: string;
}

/**
 * Smooth GSAP page transition wrapper triggered on route changes.
 */
export function PageTransition({ children, routeKey }: PageTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", clearProps: "transform" },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [routeKey]);

  return (
    <div ref={containerRef} className="w-full">
      {children}
    </div>
  );
}
