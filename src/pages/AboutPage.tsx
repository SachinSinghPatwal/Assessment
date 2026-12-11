import {
  CheckCircle2,
  Compass,
  Dumbbell,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  Waves,
} from "lucide-react";
import { CtaBanner } from "../components/CtaBanner";
import { SectionHeader } from "../components/SectionHeader";
import { ServiceCard } from "../components/ServiceCard";
import { TeamCard } from "../components/TeamCard";
import {
  APPROACHES,
  CLINIC_INFO,
  FACILITIES,
  PHYSIOTHERAPISTS,
  SERVICES,
  WHY_CHOOSE_US,
} from "../data/clinicData";

const FACILITY_ICONS = {
  Dumbbell,
  ShieldCheck,
  Stethoscope,
  Waves,
};

export function AboutPage() {
  return (
    <>
      {/* Page Banner */}
      <section className="page-banner">
        <div className="container">
          <h1>About {CLINIC_INFO.name}</h1>
          <p>
            Over 14 years of clinical excellence in orthopedic, sports, and neurological
            rehabilitation—built on 1-on-1 patient-centered care.
          </p>
        </div>
      </section>

      {/* Detailed Introduction & Experience */}
      <section className="section">
        <div className="container hero-grid">
          <div>
            <SectionHeader
              eyebrow="Who We Are"
              title="A Multidisciplinary Center Dedicated to Lasting Recovery"
              align="left"
            />
            <p style={{ marginBottom: "1rem", color: "var(--color-text)" }}>
              Founded in 2012, {CLINIC_INFO.fullName} was created to replace rushed, high-volume
              clinic visits with thoughtful, evidence-based rehabilitation. We believe every patient
              deserves unhurried time with a senior clinician who listens, measures progress
              objectively, and adapts care at every stage.
            </p>
            <p style={{ marginBottom: "1.5rem", color: "var(--color-text)" }}>
              Our team has guided more than 12,000 patients—from weekend runners and post-operative
              orthopedic patients to individuals rebuilding balance and independence after
              neurological events.
            </p>
            <div className="grid grid-2">
              {CLINIC_INFO.stats.slice(0, 2).map((stat) => (
                <div key={stat.label} className="stat-card">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80"
              alt="Modern physiotherapy clinic interior and rehabilitation equipment"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Our Purpose"
            title="Mission &amp; Vision"
            subtitle="The principles that guide every assessment, treatment session, and patient relationship."
          />
          <div className="grid grid-2">
            <article className="card">
              <span className="icon-box">
                <Compass size={22} />
              </span>
              <h3 style={{ fontSize: "1.3rem", marginBottom: "0.6rem" }}>Our Mission</h3>
              <p style={{ color: "var(--color-text-muted)" }}>
                To deliver accessible, science-backed physiotherapy in a warm, supportive
                environment—empowering patients to overcome pain, restore functional movement, and
                return to the activities they love.
              </p>
            </article>
            <article className="card">
              <span className="icon-box">
                <Eye size={22} />
              </span>
              <h3 style={{ fontSize: "1.3rem", marginBottom: "0.6rem" }}>Our Vision</h3>
              <p style={{ color: "var(--color-text-muted)" }}>
                To set the regional benchmark for outcome-driven rehabilitation where clinical
                expertise, modern biomechanics, and genuine human empathy work hand in hand.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Detailed Services & Specializations */}
      <section id="services" className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Services &amp; Specializations"
            title="Detailed Treatment Programs"
            subtitle="Explore our specialized physiotherapy services, session durations, and clinical focus areas."
          />
          <div className="grid grid-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} detailed />
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Methods & Rehabilitation Approaches */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="Clinical Methodology"
            title="Treatment Methods &amp; Rehabilitation Approaches"
            subtitle="Our structured four-phase framework ensures safe progression from pain relief to full functional resilience."
          />
          <div className="grid grid-2">
            {APPROACHES.map((approach) => (
              <article key={approach.id} className="card">
                <span
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color: "var(--color-primary-dark)",
                    textTransform: "uppercase",
                  }}
                >
                  {approach.tag}
                </span>
                <h3 style={{ fontSize: "1.2rem", margin: "0.5rem 0" }}>{approach.title}</h3>
                <p style={{ color: "var(--color-text-muted)" }}>{approach.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Physiotherapist Profiles & Qualifications */}
      <section id="team" className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Clinical Team"
            title="Physiotherapist Profiles &amp; Qualifications"
            subtitle="Meet the specialists leading your rehabilitation."
          />
          <div className="grid grid-4">
            {PHYSIOTHERAPISTS.map((member) => (
              <TeamCard key={member.id} member={member} showBio />
            ))}
          </div>
        </div>
      </section>

      {/* Why Patients Choose Us */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="The VitaMove Difference"
            title="Why Patients Choose Our Center"
            subtitle="We design every detail of your visit around clarity, comfort, and measurable outcomes."
          />
          <div className="grid grid-2">
            {WHY_CHOOSE_US.map((item) => (
              <article
                key={item.id}
                className="card"
                style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}
              >
                <CheckCircle2
                  size={22}
                  color="#0d9488"
                  style={{ flexShrink: 0, marginTop: "2px" }}
                />
                <div>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.35rem" }}>{item.title}</h3>
                  <p style={{ fontSize: "0.94rem", color: "var(--color-text-muted)" }}>
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities & Patient Care Approach */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Facilities &amp; Care"
            title="Equipment, Suites &amp; Patient-First Environment"
            subtitle="Purpose-built spaces that support both quiet manual therapy and active strength conditioning."
          />
          <div className="grid grid-2">
            {FACILITIES.map((facility) => {
              const Icon = FACILITY_ICONS[facility.iconName];
              return (
                <article
                  key={facility.id}
                  className="card"
                  style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}
                >
                  <span className="icon-box" style={{ flexShrink: 0, marginBottom: 0 }}>
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 style={{ fontSize: "1.15rem", marginBottom: "0.35rem" }}>
                      {facility.title}
                    </h3>
                    <p style={{ fontSize: "0.94rem", color: "var(--color-text-muted)" }}>
                      {facility.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div
            className="card"
            style={{
              marginTop: "2rem",
              backgroundColor: "var(--color-primary-soft)",
              borderColor: "var(--color-primary-light)",
              display: "flex",
              gap: "1.25rem",
              alignItems: "center",
            }}
          >
            <span className="icon-box" style={{ marginBottom: 0, flexShrink: 0 }}>
              <HeartHandshake size={24} />
            </span>
            <div>
              <h3 style={{ fontSize: "1.15rem", marginBottom: "0.25rem" }}>
                Our Patient Care Promise
              </h3>
              <p style={{ fontSize: "0.95rem", color: "var(--color-text)" }}>
                You will always be treated with dignity, clear communication, and transparent
                pricing—with zero surprise fees and a clear timeline for your recovery goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Have Questions About Your Recovery?"
        description="Speak with our care coordinator or schedule your initial 60-minute physiotherapy assessment today."
      />
    </>
  );
}
