import { useEffect, useState } from "react";

const FRAMES = [
  "  [ + ]  MOVEMENT  ·  RECOVERY  ·  STRENGTH  ·  BALANCE  ",
  "  [ * ]  MOVEMENT  ·  RECOVERY  ·  STRENGTH  ·  BALANCE  ",
  "  [ ~ ]  MOVEMENT  ·  RECOVERY  ·  STRENGTH  ·  BALANCE  ",
  "  [ = ]  MOVEMENT  ·  RECOVERY  ·  STRENGTH  ·  BALANCE  ",
];

const WAVE_CHARS = ["·", ":", "-", "=", "+", "*", "=", "-", ":", "·"];

export function AsciiMotion() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((prev) => (prev + 1) % 40);
    }, 140);
    return () => clearInterval(interval);
  }, []);

  const frame = FRAMES[tick % FRAMES.length];
  const wave = Array.from({ length: 28 }, (_, i) => {
    const idx = (i + tick) % WAVE_CHARS.length;
    return WAVE_CHARS[idx];
  }).join(" ");

  return (
    <div
      aria-hidden="true"
      className="mx-auto mb-6 inline-flex flex-col items-center gap-1 rounded-xl border border-stone-200 bg-stone-50/80 px-4 py-2 font-mono text-[11px] tracking-widest text-stone-500 select-none dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400"
    >
      <span className="text-orange-600 dark:text-orange-400">{frame}</span>
      <span className="text-[10px] opacity-60">{wave}</span>
    </div>
  );
}
