import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TeamCard } from "../components/TeamCard";
import { CardSpotlight } from "../components/ui/CardSpotlight";
import { CLINIC_INFO, PHYSIOTHERAPISTS, SERVICES, WHY_CHOOSE_US } from "../data/clinicData";

gsap.registerPlugin(ScrollTrigger);

export function AboutPage() {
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
      {/* Concise Bento Overview */}
      <section className="reveal-section flex min-h-[calc(100dvh-4rem)] items-center bg-white py-10 sm:py-12 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {/* Who We Are - Wide */}
            <CardSpotlight className="lg:col-span-2">
              <h2 className="mb-3 text-xl font-bold text-zinc-900 dark:text-white">Who We Are</h2>
              <p className="mb-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Founded in 2012, {CLINIC_INFO.fullName} replaces rushed clinic visits with
                unhurried, 1-on-1 rehabilitation. Our team has guided over 12,000 patients back to
                pain-free movement using objective progress tracking and hands-on manual therapy.
              </p>
              <div className="flex flex-wrap gap-6 pt-2 text-sm">
                {CLINIC_INFO.stats.slice(0, 3).map((stat) => (
                  <div key={stat.label}>
                    <strong className="block text-xl font-extrabold text-zinc-900 dark:text-white">
                      {stat.value}
                    </strong>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">{stat.label}</span>
                  </div>
                ))}
              </div>
            </CardSpotlight>

            {/* Mission & Vision */}
            <CardSpotlight>
              <h2 className="mb-3 text-xl font-bold text-zinc-900 dark:text-white">
                Mission &amp; Vision
              </h2>
              <p className="mb-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                <strong className="text-zinc-900 dark:text-white">Mission:</strong> Science-backed
                physiotherapy that empowers patients to overcome pain and restore functional
                movement.
              </p>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                <strong className="text-zinc-900 dark:text-white">Vision:</strong> Outcome-driven
                rehabilitation where clinical expertise and human empathy work hand in hand.
              </p>
            </CardSpotlight>

            {/* Why Choose Us */}
            <CardSpotlight>
              <h2 className="mb-3 text-xl font-bold text-zinc-900 dark:text-white">
                Why Choose Us
              </h2>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                {WHY_CHOOSE_US.map((item) => (
                  <li key={item.id}>&bull; {item.title}</li>
                ))}
              </ul>
            </CardSpotlight>

            {/* Specializations & Facilities - Wide */}
            <CardSpotlight className="lg:col-span-2">
              <h2 className="mb-3 text-xl font-bold text-zinc-900 dark:text-white">
                Specializations &amp; Facilities
              </h2>
              <p className="mb-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Our 3,200 sq. ft. movement studio, private treatment suites, and 2D/3D gait lab
                support full-spectrum recovery across:
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {SERVICES.map((s) => (
                  <div key={s.id} className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    &bull; {s.title}
                  </div>
                ))}
              </div>
            </CardSpotlight>
          </div>
        </div>
      </section>

      {/* Clinical Team */}
      <section id="team" className="reveal-section bg-white pb-16 sm:pb-20 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            Clinical Team
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PHYSIOTHERAPISTS.map((member) => (
              <TeamCard key={member.id} member={member} showBio />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
