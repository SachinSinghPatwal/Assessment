import { Link } from "react-router-dom";
import { Activity, Clock, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO, SERVICES } from "../data/clinicData";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300 dark:border-slate-800">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              to="/"
              className="mb-4 inline-flex items-center gap-2.5 text-xl font-extrabold text-white"
            >
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 text-white"
                aria-hidden="true"
              >
                <Activity size={20} />
              </span>
              <span>{CLINIC_INFO.name}</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              {CLINIC_INFO.fullName}. Evidence-based physiotherapy, sports rehabilitation, and
              personalized 1-on-1 recovery care.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold tracking-wide text-white uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition hover:text-teal-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-teal-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-teal-400">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/contact?enquiry=appointment" className="transition hover:text-teal-400">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold tracking-wide text-white uppercase">
              Treatments
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link to="/about#services" className="transition hover:text-teal-400">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold tracking-wide text-white uppercase">
              Contact &amp; Hours
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-teal-400" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-teal-400" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="transition hover:text-teal-400">
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-teal-400" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="transition hover:text-teal-400">
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={16} className="mt-0.5 shrink-0 text-teal-400" />
                <span>Mon–Fri: 7:30 AM – 7:00 PM · Sat: 8:30 AM – 4:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <span>
            &copy; {CURRENT_YEAR} {CLINIC_INFO.fullName}. All rights reserved.
          </span>
          <span>Restoring Movement · Rebuilding Strength</span>
        </div>
      </div>
    </footer>
  );
}
