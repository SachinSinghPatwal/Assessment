import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ServiceCard } from "../components/ServiceCard";
import { HeroSection } from "../components/sections/HeroSection";
import { TestimonialsSection } from "../components/sections/TestimonialsSection";
import { SERVICES } from "../data/clinicData";

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.from(section, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      <HeroSection />

      {/* Services Overview - 4-Block Bento Grid */}
      <section id="services" className="reveal-section bg-white py-16 sm:py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl dark:text-white">
            Physiotherapy &amp; Rehabilitation Services
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 4).map((service, index) => {
              const isWide = index === 0 || index === 3;
              return (
                <div
                  key={service.id}
                  className={`min-w-0 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1.5 ${
                    isWide ? "lg:col-span-2" : ""
                  }`}
                >
                  <ServiceCard service={service} detailed={isWide} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TestimonialsSection />
    </div>
  );
}
