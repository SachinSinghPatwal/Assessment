import type { SectionHeaderProps } from "../types";

export function SectionHeader({ eyebrow, title, subtitle, align = "center" }: SectionHeaderProps) {
  return (
    <div className={`mb-12 max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}>
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 font-mono text-xs font-semibold tracking-wide text-orange-700 dark:border-orange-900/60 dark:bg-orange-950/60 dark:text-orange-300">
          {eyebrow}
        </span>
      )}
      <h2 className="mb-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{subtitle}</p>
      )}
    </div>
  );
}
