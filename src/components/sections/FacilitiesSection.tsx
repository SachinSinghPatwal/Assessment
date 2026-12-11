import { Dumbbell, ShieldCheck, Stethoscope, Waves } from "lucide-react";
import { FACILITIES } from "../../data/clinicData";
import { SectionHeader } from "../SectionHeader";
import { CardSpotlight } from "../ui/CardSpotlight";

const FACILITY_ICONS = {
  Dumbbell,
  ShieldCheck,
  Stethoscope,
  Waves,
};

interface FacilitiesSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

export function FacilitiesSection({
  id = "facilities",
  eyebrow = "Facilities & Infrastructure",
  title = "Modern Clinical Spaces Designed for Healing",
  subtitle = "Our center pairs private, calming treatment suites with a full-scale biomechanical movement studio.",
}: FacilitiesSectionProps) {
  return (
    <section id={id} className="reveal-section bg-white py-16 sm:py-20 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />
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
  );
}
