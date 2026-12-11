import type { ReactNode } from "react";

interface AnimatedSearchContainerProps {
  children: ReactNode;
}

/**
 * Clean elevated container for the hero search bar without outer ring borders.
 */
export function AnimatedSearchContainer({ children }: AnimatedSearchContainerProps) {
  return (
    <div className="relative rounded-2xl shadow-[0_12px_40px_-12px_rgba(0,0,0,0.08)] dark:shadow-none">
      {children}
    </div>
  );
}
