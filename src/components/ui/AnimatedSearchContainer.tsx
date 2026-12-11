import type { ReactNode } from "react";

interface AnimatedSearchContainerProps {
  children: ReactNode;
}

/**
 * Aceternity-inspired glowing border container with a subtle rotating conic beam.
 */
export function AnimatedSearchContainer({ children }: AnimatedSearchContainerProps) {
  return (
    <div className="group relative rounded-2xl p-[1.5px] shadow-lg shadow-stone-200/60 dark:shadow-none">
      {/* Animated conic gradient border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-75 blur-[1px] transition-opacity duration-300 group-focus-within:opacity-100"
        style={{
          background:
            "conic-gradient(from var(--angle, 0deg), transparent 65%, #ea580c 85%, #fb923c 95%, transparent 100%)",
          animation: "spin-border 4s linear infinite",
        }}
      />
      <style>{`
        @property --angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes spin-border {
          to {
            --angle: 360deg;
          }
        }
      `}</style>
      <div className="relative rounded-[14px] bg-white dark:bg-zinc-900">{children}</div>
    </div>
  );
}
