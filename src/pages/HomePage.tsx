import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Dumbbell,
  Quote,
  ShieldCheck,
  Star,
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
  TESTIMONIALS,
} from "../data/clinicData";

gsap.registerPlugin(ScrollTrigger);

const FACILITY_ICONS = {
  Dumbbell,
  ShieldCheck,
  Stethoscope,
  Waves,
};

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
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-white py-16 sm:py-22 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
        <BackgroundBeams />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="hero-animate mb-4 inline-flex items-center gap-1.5 rounded-full bg-teal-100/80 px-3.5 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950/80 dark:text-teal-300">
              <Award size={14} />
              Trusted Rehabilitation &amp; Sports Physio
            </span>
            <h1 className="hero-animate mb-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12] dark:text-white">
              Restoring Movement,{" "}
              <span className="text-teal-600 dark:text-teal-400">Rebuilding Strength</span>
            </h1>
            <p className="hero-animate mb-8 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              At {CLINIC_INFO.fullName}, our licensed physiotherapists combine hands-on manual
              therapy, modern diagnostics, and 1-on-1 exercise rehabilitation to help you recover
              faster and move pain-free.
            </p>
            <div className="hero-animate mb-8 flex flex-wrap gap-3.5">
              <Link
                to="/contact?enquiry=appointment"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-teal-600/25 transition hover:bg-teal-700"
              >
                <Calendar size={18} />
                Book an Appointment
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-400"
              >
                Explore Our Clinic
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="hero-animate flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-sm font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-teal-600 dark:text-teal-400" />
                60-Min 1-on-1 Sessions
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-teal-600 dark:text-teal-400" />
                Evidence-Based Care
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-teal-600 dark:text-teal-400" />
                Same-Week Assessments
              </span>
            </div>
          </div>

          <div className="hero-animate relative lg:col-span-5">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
              alt="Physiotherapist guiding a patient through rehabilitation exercises"
              className="h-80 w-full rounded-3xl object-cover shadow-xl sm:h-[420px]"
            />
            <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0 dark:border-slate-800 dark:bg-slate-900">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950/50">
                <Star size={20} fill="#f59e0b" color="#f59e0b" />
              </span>
              <div>
                <strong className="block text-sm font-bold text-slate-900 dark:text-white">
                  4.9 / 5 Patient Rating
                </strong>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  12,000+ successful recoveries
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brief Introduction & Stats */}
      <section className="reveal-section py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Welcome to VitaMove"
            title="Personalized Physiotherapy Built Around Your Recovery"
            subtitle="For over 14 years, VitaMove has been a sanctuary for patients recovering from orthopedic surgery, sports injuries, neurological conditions, and chronic pain."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLINIC_INFO.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-1 text-3xl font-extrabold text-teal-600 dark:text-teal-400">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="reveal-section bg-slate-50 py-16 sm:py-20 dark:bg-slate-900/50">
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

      {/* Treatment Approaches */}
      <section className="reveal-section py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Approach"
            title="How We Help You Recover Faster"
            subtitle="We don’t just treat symptoms—we identify the biomechanical root cause and guide you through measurable milestones."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACHES.map((item) => (
              <CardSpotlight key={item.id}>
                <span className="text-xs font-bold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                  {item.tag}
                </span>
                <h3 className="mt-2.5 mb-2 text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </CardSpotlight>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Experts */}
      <section className="reveal-section bg-slate-50 py-16 sm:py-20 dark:bg-slate-900/50">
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

      {/* Facilities Highlights */}
      <section className="reveal-section py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Facilities & Infrastructure"
            title="Modern Clinical Spaces Designed for Healing"
            subtitle="Our center pairs private, calming treatment suites with a full-scale biomechanical movement studio."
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
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="reveal-section bg-teal-50/60 py-16 sm:py-20 dark:bg-slate-900/70">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Patient Stories"
            title="Real Recoveries, Real Results"
            subtitle="Hear from patients who trusted VitaMove with their rehabilitation journey."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <Quote size={24} className="text-teal-600 dark:text-teal-400" />
                    <div className="flex gap-1" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} size={15} fill="#f59e0b" color="#f59e0b" />
                      ))}
                    </div>
                  </div>
                  <p className="mb-6 text-sm leading-relaxed italic text-slate-700 dark:text-slate-300">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                  <strong className="block text-sm font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </strong>
                  <span className="text-xs font-medium text-teal-700 dark:text-teal-400">
                    {item.condition}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
