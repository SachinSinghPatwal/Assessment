/**
 * Aceternity-inspired ambient background beams for hero and banner sections.
 */
export function BackgroundBeams() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-teal-400/15 blur-3xl dark:bg-teal-500/10" />
      <div className="absolute -bottom-32 -left-24 h-[380px] w-[380px] rounded-full bg-emerald-300/15 blur-3xl dark:bg-emerald-500/10" />
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
}
