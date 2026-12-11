import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CheckCircle2,
  Compass,
  Dumbbell,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  Waves,
} from "lucide-react";
import { CtaBanner } from "../components/CtaBanner";
import { SectionHeader } from "../components/SectionHeader";
import { ServiceCard } from "../components/ServiceCard";
import { TeamCard } from "../components/TeamCard";
import { BackgroundBeams } from "../components/ui/BackgroundBeams";
import { CardSpotlight } from "../components/ui/CardSpotlight";
import {
  APPROACHES,
  CLINIC_INFO,
  FACILITIES,
  PHYSIOTHERAPISTS,
  SERVICES,
  WHY_CHOOSE_US,
} from "../data/clinicData";

gsap.registerPlugin(ScrollTrigger);

const FACILITY_ICONS = {
  Dumbbell,
  ShieldCheck,
  Stethoscope,
  Waves,
};

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.from(section, {
          y: 26,
          opacity: 0,
          duration: 0.6,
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
      {/* Page Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 py-16 text-center text-white sm:py-20">
        <BackgroundBeams />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-6">
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            About {CLINIC_INFO.name}
          </h1>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            Over 14 years of clinical excellence in orthopedic, sports, and neurological
            rehabilitation—built on 1-on-1 patient-centered care.
          </p>
        </div>
      </section>

      {/* Detailed Introduction & Experience */}
      <section className="reveal-section py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeader
              eyebrow="Who We Are"
              title="A Multidisciplinary Center Dedicated to Lasting Recovery"
              align="left"
            />
            <p className="mb-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Founded in 2012, {CLINIC_INFO.fullName} was created to replace rushed, high-volume
              clinic visits with thoughtful, evidence-based rehabilitation. We believe every patient
              deserves unhurried time with a senior clinician who listens, measures progress
              objectively, and adapts care at every stage.
            </p>
            <p className="mb-8 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Our team has guided more than 12,000 patients—from weekend runners and post-operative
              orthopedic patients to individuals rebuilding balance and independence after
              neurological events.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {CLINIC_INFO.stats.slice(0, 2).map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="text-2xl font-extrabold text-teal-600 sm:text-3xl dark:text-teal-400">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80"
              alt="Modern physiotherapy clinic interior and rehabilitation equipment"
              className="h-80 w-full rounded-3xl object-cover shadow-xl sm:h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="reveal-section bg-teal-50/60 py-16 sm:py-20 dark:bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Purpose"
            title="Mission & Vision"
            subtitle="The principles that guide every assessment, treatment session, and patient relationship."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <CardSpotlight>
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-400">
                <Compass size={22} />
              </span>
              <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">Our Mission</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                To deliver accessible, science-backed physiotherapy in a warm, supportive
                environment—empowering patients to overcome pain, restore functional movement, and
                return to the activities they love.
              </p>
            </CardSpotlight>

            <CardSpotlight>
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-400">
                <Eye size={22} />
              </span>
              <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">Our Vision</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                To set the regional benchmark for outcome-driven rehabilitation where clinical
                expertise, modern biomechanics, and genuine human empathy work hand in hand.
              </p>
            </CardSpotlight>
          </div>
        </div>
      </section>

      {/* Detailed Services & Specializations */}
      <section id="services" className="reveal-section py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Services & Specializations"
            title="Detailed Treatment Programs"
            subtitle="Explore our specialized physiotherapy services, session durations, and clinical focus areas."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} detailed />
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Methods & Rehabilitation Approaches */}
      <section className="reveal-section bg-slate-50 py-16 sm:py-20 dark:bg-slate-900/50">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Clinical Methodology"
            title="Treatment Methods & Rehabilitation Approaches"
            subtitle="Our structured four-phase framework ensures safe progression from pain relief to full functional resilience."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {APPROACHES.map((approach) => (
              <CardSpotlight key={approach.id}>
                <span className="text-xs font-bold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                  {approach.tag}
                </span>
                <h3 className="mt-2 mb-2 text-lg font-bold text-slate-900 dark:text-white">
                  {approach.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {approach.description}
                </p>
              </CardSpotlight>
            ))}
          </div>
        </div>
      </section>

      {/* Physiotherapist Profiles & Qualifications */}
      <section id="team" className="reveal-section py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Clinical Team"
            title="Physiotherapist Profiles & Qualifications"
            subtitle="Meet the specialists leading your rehabilitation."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PHYSIOTHERAPISTS.map((member) => (
              <TeamCard key={member.id} member={member} showBio />
            ))}
          </div>
        </div>
      </section>

      {/* Why Patients Choose Us */}
      <section className="reveal-section bg-slate-50 py-16 sm:py-20 dark:bg-slate-900/50">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The VitaMove Difference"
            title="Why Patients Choose Our Center"
            subtitle="We design every detail of your visit around clarity, comfort, and measurable outcomes."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => (
              <CardSpotlight key={item.id}>
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    size={22}
                    className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400"
                  />
                  <div>
                    <h3 className="mb-1.5 text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </CardSpotlight>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities & Patient Care Approach */}
      <section className="reveal-section py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Facilities & Care"
            title="Equipment, Suites & Patient-First Environment"
            subtitle="Purpose-built spaces that support both quiet manual therapy and active strength conditioning."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {FACILITIES.map((facility) => {
              const Icon = FACILITY_ICONS[facility.iconName];
              return (
                <CardSpotlight key={facility.id}>
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-400">
                      <Icon size={22} />
                    </span>
                    <div>
                      <h3 className="mb-1.5 text-lg font-bold text-slate-900 dark:text-white">
                        {facility.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {facility.description}
                      </p>
                    </div>
                  </div>
                </CardSpotlight>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-teal-200 bg-teal-50/70 p-6 sm:flex-row sm:items-center dark:border-teal-900/60 dark:bg-teal-950/40">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-900/70 dark:text-teal-300">
              <HeartHandshake size={24} />
            </span>
            <div>
              <h3 className="mb-1 text-lg font-bold text-slate-900 dark:text-white">
                Our Patient Care Promise
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                You will always be treated with dignity, clear communication, and transparent
                pricing—with zero surprise fees and a clear timeline for your recovery goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Have Questions About Your Recovery?"
        description="Speak with our care coordinator or schedule your initial 60-minute physiotherapy assessment today."
      />
    </div>
  );
}
