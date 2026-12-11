import { Link } from "react-router-dom";
import { ArrowRight, Award, Calendar, CheckCircle2 } from "lucide-react";
import { CLINIC_INFO } from "../../data/clinicData";
import { BackgroundBeams } from "../ui/BackgroundBeams";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-white py-20 sm:py-28 dark:border-slate-900 dark:bg-slate-950">
      <BackgroundBeams />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-6 lg:px-8">
        <span className="hero-animate mb-5 inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950/80 dark:text-teal-300">
          <Award size={14} />
          Trusted Rehabilitation &amp; Sports Physio
        </span>
        <h1 className="hero-animate mb-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
          Restoring Movement,{" "}
          <span className="text-teal-600 dark:text-teal-400">Rebuilding Strength</span>
        </h1>
        <p className="hero-animate mx-auto mb-8 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          At {CLINIC_INFO.fullName}, our licensed physiotherapists combine hands-on manual therapy,
          modern diagnostics, and 1-on-1 exercise rehabilitation to help you recover faster and move
          pain-free.
        </p>
        <div className="hero-animate mb-10 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/contact?enquiry=appointment"
            className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-teal-600/20 transition hover:bg-teal-700"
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
        <div className="hero-animate flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-slate-100 pt-6 text-sm font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300">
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
    </section>
  );
}
