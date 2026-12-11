import { Clock, Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { CLINIC_INFO } from "../../data/clinicData";

export function ContactInfo() {
  return (
    <div className="space-y-6 lg:col-span-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">
          Clinic Contact Details
        </h2>
        <div className="space-y-4">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-400">
              <MapPin size={19} />
            </span>
            <div>
              <strong className="block text-sm font-bold text-slate-900 dark:text-white">
                Center Address
              </strong>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                {CLINIC_INFO.address}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-400">
              <Phone size={19} />
            </span>
            <div>
              <strong className="block text-sm font-bold text-slate-900 dark:text-white">
                Phone Number
              </strong>
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="text-sm font-medium text-teal-700 hover:underline dark:text-teal-400"
              >
                {CLINIC_INFO.phone}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-400">
              <Mail size={19} />
            </span>
            <div>
              <strong className="block text-sm font-bold text-slate-900 dark:text-white">
                Email Address
              </strong>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="text-sm font-medium text-teal-700 hover:underline dark:text-teal-400"
              >
                {CLINIC_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <Clock size={19} className="text-teal-600 dark:text-teal-400" />
          Opening Hours
        </h3>
        <ul className="space-y-2.5 text-sm">
          {CLINIC_INFO.hours.map((item) => (
            <li
              key={item.days}
              className="flex justify-between border-b border-slate-100 pb-2 last:border-0 last:pb-0 dark:border-slate-800"
            >
              <span className="font-medium text-slate-800 dark:text-slate-200">{item.days}</span>
              <span className="text-slate-500 dark:text-slate-400">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">Connect With Us</h3>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
          Follow VitaMove for mobility tips, injury prevention guides, and clinic updates.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="VitaMove on Facebook"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-teal-400"
          >
            <Share2 size={15} />
            Facebook
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="VitaMove on Instagram"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-teal-400"
          >
            <Globe size={15} />
            Instagram
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="VitaMove on LinkedIn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-teal-400"
          >
            <Share2 size={15} />
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
