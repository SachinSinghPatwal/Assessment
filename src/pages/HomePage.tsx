import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "../components/CtaBanner";
import { SectionHeader } from "../components/SectionHeader";
import { ServiceCard } from "../components/ServiceCard";
import { TeamCard } from "../components/TeamCard";
import { ApproachesSection } from "../components/sections/ApproachesSection";
import { FacilitiesSection } from "../components/sections/FacilitiesSection";
import { HeroSection } from "../components/sections/HeroSection";
import { TestimonialsSection } from "../components/sections/TestimonialsSection";
import { StatsGrid } from "../components/ui/StatsGrid";
import { CLINIC_INFO, PHYSIOTHERAPISTS, SERVICES } from "../data/clinicData";

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.from(section, {
          y: 28,
          opacity: 0,
          duration: 0.65,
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
      <section className="reveal-section bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Welcome to VitaMove"
            title="Personalized Physiotherapy Built Around Your Recovery"
            subtitle="For over 14 years, VitaMove has been a sanctuary for patients recovering from orthopedic surgery, sports injuries, neurological conditions, and chronic pain."
          />
          <StatsGrid stats={CLINIC_INFO.stats} columns={4} />
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="reveal-section bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Services"
            title="Comprehensive Physiotherapy & Rehabilitation"
            subtitle="From acute sports injuries to post-surgical recovery, every treatment plan is tailored to your body and your goals."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/about#services"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              View Detailed Treatment Programs
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <ApproachesSection
        title="How We Help You Recover Faster"
        subtitle="We don’t just treat symptoms—we identify the biomechanical root cause and guide you through measurable milestones."
      />

      {/* Meet Our Experts */}
      <section id="experts" className="reveal-section bg-white py-16 sm:py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Meet Our Experts"
            title="Licensed Physiotherapists Dedicated to Your Care"
            subtitle="Our multidisciplinary team holds advanced board certifications in orthopedics, sports medicine, neurology, and manual therapy."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PHYSIOTHERAPISTS.map((member) => (
              <TeamCard key={member.id} member={member} showBio={false} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/about#team"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              Meet the Full Clinical Team
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <FacilitiesSection />
      <TestimonialsSection />
      <CtaBanner />
    </div>
  );
}
