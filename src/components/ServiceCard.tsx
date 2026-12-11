import type { ServiceCardProps } from "../types";
import { CardSpotlight } from "./ui/CardSpotlight";

export function ServiceCard({ service, detailed = false }: ServiceCardProps) {
  return (
    <CardSpotlight className="flex h-full flex-col">
      <h3 className="mb-2.5 text-lg font-bold text-zinc-900 dark:text-white">{service.title}</h3>
      <p className="flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {detailed ? service.fullDescription : service.shortDescription}
      </p>

      {detailed && service.highlights.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-stone-200 pt-4 dark:border-zinc-800">
          {service.highlights.map((item) => (
            <li key={item} className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
              &bull; {item}
            </li>
          ))}
        </ul>
      )}
    </CardSpotlight>
  );
}
