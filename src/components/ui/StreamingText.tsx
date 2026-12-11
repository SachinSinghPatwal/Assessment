import { useEffect, useState } from "react";

interface StreamingTextProps {
  text: string;
  className?: string;
  speedMs?: number;
}

/**
 * Streams text word-by-word on mount for hero headings.
 */
export function StreamingText({ text, className = "", speedMs = 65 }: StreamingTextProps) {
  const words = text.split(" ");
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    setVisibleCount(0);
    let count = 0;
    const timer = setInterval(() => {
      count += 1;
      setVisibleCount(count);
      if (count >= words.length) {
        clearInterval(timer);
      }
    }, speedMs);

    return () => clearInterval(timer);
  }, [text, speedMs, words.length]);

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className={`inline-block transition-all duration-300 ease-out ${
            idx < visibleCount
              ? "translate-y-0 opacity-100 blur-0"
              : "translate-y-1.5 opacity-0 blur-[3px]"
          }`}
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}
