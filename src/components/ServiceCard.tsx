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
    <article className="card" style={{ display: "flex", flexDirection: "column" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "0.5rem",
        }}
      >
        <span className="icon-box" style={{ marginBottom: 0 }}>
          <Icon size={22} />
        </span>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.35rem",
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "var(--color-text-muted)",
            backgroundColor: "var(--color-bg-alt)",
            padding: "0.3rem 0.65rem",
            borderRadius: "var(--radius-full)",
          }}
        >
          <Clock size={13} />
          {service.duration}
        </span>
      </div>

      <h3 style={{ fontSize: "1.2rem", margin: "0.85rem 0 0.5rem" }}>{service.title}</h3>
      <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem", flex: 1 }}>
        {detailed ? service.fullDescription : service.shortDescription}
      </p>

      {detailed && service.highlights.length > 0 && (
        <ul
          style={{
            listStyle: "none",
            marginTop: "1.15rem",
            paddingTop: "1rem",
            borderTop: "1px solid var(--color-border)",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          {service.highlights.map((item) => (
            <li
              key={item}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.5rem",
                fontSize: "0.88rem",
                color: "var(--color-text)",
              }}
            >
              <CheckCircle2
                size={16}
                style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
