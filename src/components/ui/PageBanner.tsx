import type { PageBannerProps } from "../../types";
import { BackgroundBeams } from "./BackgroundBeams";
import { StreamingText } from "./StreamingText";

export function PageBanner({ title, description }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-white py-16 text-center text-zinc-900 sm:py-20 dark:bg-zinc-950 dark:text-white">
      <BackgroundBeams />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-6">
        <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
          <StreamingText text={title} />
        </h1>
        <p className="text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
          {description}
        </p>
      </div>
    </section>
  );
}
