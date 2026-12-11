import {
  Activity,
  Bone,
  Brain,
  CheckCircle2,
  Clock,
  HeartPulse,
  Sparkles,
  Zap,
} from "lucide-react";
import type { ServiceItem } from "../data/clinicData";
import { CardSpotlight } from "./ui/CardSpotlight";

const ICON_MAP = {
  Activity,
  Bone,
  Brain,
  HeartPulse,
  Sparkles,
  Zap,
};

interface ServiceCardProps {
  service: ServiceItem;
  detailed?: boolean;
}

export function ServiceCard({ service, detailed = false }: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName];

  return (
    <CardSpotlight className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-400">
          <Icon size={22} />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          <Clock size={13} />
          {service.duration}
        </span>
      </div>

      <h3 className="mt-5 mb-2 text-lg font-bold text-slate-900 dark:text-white">
        {service.title}
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {detailed ? service.fullDescription : service.shortDescription}
      </p>

      {detailed && service.highlights.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          {service.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
            >
              <CheckCircle2
                size={15}
                className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </CardSpotlight>
  );
}
