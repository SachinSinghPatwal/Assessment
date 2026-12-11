interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

export function SectionHeader({ eyebrow, title, subtitle, align = "center" }: SectionHeaderProps) {
  return (
    <div className={`mb-12 max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}>
      <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
        {eyebrow}
      </span>
      <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">{subtitle}</p>
      )}
    </div>
  );
}
