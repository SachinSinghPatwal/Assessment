import { Link } from "react-router-dom";
import { Activity, Clock, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO, SERVICES } from "../data/clinicData";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-white text-zinc-600 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-400">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              to="/"
              className="mb-4 inline-flex items-center gap-2 text-lg font-bold text-zinc-900 dark:text-white"
            >
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-orange-600 text-white"
                aria-hidden="true"
              >
                <Activity size={17} />
              </span>
              <span>{CLINIC_INFO.name}</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {CLINIC_INFO.fullName}. Evidence-based physiotherapy, sports rehabilitation, and
              personalized 1-on-1 recovery care.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold tracking-wider text-zinc-900 uppercase dark:text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="transition hover:text-orange-600 dark:hover:text-orange-400"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="transition hover:text-orange-600 dark:hover:text-orange-400"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition hover:text-orange-600 dark:hover:text-orange-400"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact?enquiry=appointment"
                  className="transition hover:text-orange-600 dark:hover:text-orange-400"
                >
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold tracking-wider text-zinc-900 uppercase dark:text-white">
              Treatments
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link
                    to="/about#services"
                    className="transition hover:text-orange-600 dark:hover:text-orange-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold tracking-wider text-zinc-900 uppercase dark:text-white">
              Contact &amp; Hours
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-orange-600 dark:text-orange-400"
                />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-orange-600 dark:text-orange-400" />
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="transition hover:text-orange-600 dark:hover:text-orange-400"
                >
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-orange-600 dark:text-orange-400" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="transition hover:text-orange-600 dark:hover:text-orange-400"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={16} className="mt-0.5 shrink-0 text-orange-600 dark:text-orange-400" />
                <span>Mon–Fri: 7:30 AM – 7:00 PM · Sat: 8:30 AM – 4:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 pt-6 text-xs text-zinc-500 sm:flex-row">
          <span>
            &copy; {CURRENT_YEAR} {CLINIC_INFO.fullName}. All rights reserved.
          </span>
          <span>Restoring Movement · Rebuilding Strength</span>
        </div>
      </div>
    </footer>
  );
}
