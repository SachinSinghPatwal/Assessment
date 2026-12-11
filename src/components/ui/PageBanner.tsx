import type { PageBannerProps } from "../../types";
import { BackgroundBeams } from "./BackgroundBeams";
import { StreamingText } from "./StreamingText";

export function PageBanner({ title, description }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-zinc-950 py-16 text-center text-white sm:py-20">
      <BackgroundBeams />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-6">
        <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          <StreamingText text={title} />
        </h1>
        <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">{description}</p>
      </div>
    </section>
  );
}
