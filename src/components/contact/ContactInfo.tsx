import { Clock, Globe, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { CLINIC_INFO } from "../../data/clinicData";

export function ContactInfo() {
  return (
    <div className="min-w-0 space-y-5 lg:col-span-5">
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-4 text-lg font-bold text-zinc-900 dark:text-white">Clinic Details</h2>
        <div className="space-y-3.5 text-sm">
          <div className="flex items-start gap-3">
            <MapPin size={17} className="mt-0.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
            <span className="text-zinc-600 dark:text-zinc-400">{CLINIC_INFO.address}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone size={17} className="shrink-0 text-zinc-500 dark:text-zinc-400" />
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="font-medium text-zinc-900 hover:underline dark:text-zinc-100"
            >
              {CLINIC_INFO.phone}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail size={17} className="shrink-0 text-zinc-500 dark:text-zinc-400" />
            <a
              href={`mailto:${CLINIC_INFO.email}`}
              className="font-medium text-zinc-900 hover:underline dark:text-zinc-100"
            >
              {CLINIC_INFO.email}
            </a>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-zinc-900 dark:text-white">
          <Clock size={17} className="text-zinc-500 dark:text-zinc-400" />
          Hours
        </h3>
        <ul className="space-y-2 text-xs">
          {CLINIC_INFO.hours.map((item) => (
            <li key={item.days} className="flex justify-between">
              <span className="font-medium text-zinc-800 dark:text-zinc-200">{item.days}</span>
              <span className="text-zinc-500 dark:text-zinc-400">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap gap-2">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300"
          >
            <Share2 size={14} />
            Facebook
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300"
          >
            <Globe size={14} />
            Instagram
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-700 dark:text-zinc-300"
          >
            <Share2 size={14} />
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
