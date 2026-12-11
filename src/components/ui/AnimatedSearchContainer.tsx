import type { ReactNode } from "react";

interface AnimatedSearchContainerProps {
  children: ReactNode;
}

/**
 * Clean elevated container for the hero search bar (no rotating border).
 */
export function AnimatedSearchContainer({ children }: AnimatedSearchContainerProps) {
  return (
    <div className="relative rounded-2xl shadow-lg shadow-stone-200/60 dark:shadow-none">
      {children}
    </div>
  );
}
