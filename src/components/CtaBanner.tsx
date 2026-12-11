import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({
  title = "Ready to Move Without Pain?",
  description = "Book a 60-minute one-on-one assessment with our licensed physiotherapists and receive a personalized recovery plan.",
}: CtaBannerProps) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 p-8 text-white shadow-xl sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">{title}</h2>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">{description}</p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <Link
              to="/contact?enquiry=appointment"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-teal-800 shadow-sm transition hover:bg-teal-50"
            >
              <Calendar size={17} />
              Book an Appointment
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-lg border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Learn About Us
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
