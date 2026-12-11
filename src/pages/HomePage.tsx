import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "../components/SectionHeader";
import { ServiceCard } from "../components/ServiceCard";
import { FacilitiesSection } from "../components/sections/FacilitiesSection";
import { HeroSection } from "../components/sections/HeroSection";
import { TestimonialsSection } from "../components/sections/TestimonialsSection";
import { StatsGrid } from "../components/ui/StatsGrid";
import { CLINIC_INFO, SERVICES } from "../data/clinicData";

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

      {/* Brief Introduction & Stats */}
      <section className="reveal-section bg-white py-16 sm:py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Welcome to VitaMove"
            title="Personalized Physiotherapy Built Around Your Recovery"
            subtitle="For over 14 years, VitaMove has been a sanctuary for patients recovering from orthopedic surgery, sports injuries, neurological conditions, and chronic pain."
          />
          <StatsGrid stats={CLINIC_INFO.stats} columns={4} />
        </div>
      </section>

      {/* Services Overview - Bento Grid */}
      <section id="services" className="reveal-section bg-white py-16 sm:py-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Services"
            title="Comprehensive Physiotherapy & Rehabilitation"
            subtitle="From acute sports injuries to post-surgical recovery, every treatment plan is tailored to your body and your goals."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => {
              const isWide = index === 0 || index === 3;
              return (
                <div
                  key={service.id}
                  className={`transition-transform duration-300 ease-out hover:-translate-y-1.5 ${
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

      <FacilitiesSection eyebrow="" />
      <TestimonialsSection />
    </div>
  );
}
