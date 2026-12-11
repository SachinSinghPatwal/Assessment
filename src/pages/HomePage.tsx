import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Dumbbell,
  Quote,
  ShieldCheck,
  Star,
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
  TESTIMONIALS,
} from "../data/clinicData";

const FACILITY_ICONS = {
  Dumbbell,
  ShieldCheck,
  Stethoscope,
  Waves,
};

export function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="section-eyebrow">
              <Award size={15} />
              Trusted Rehabilitation &amp; Sports Physio
            </span>
            <h1 className="hero-title">
              Restoring Movement, <span>Rebuilding Strength</span>
            </h1>
            <p className="hero-description">
              At {CLINIC_INFO.fullName}, our licensed physiotherapists combine hands-on manual
              therapy, modern diagnostics, and 1-on-1 exercise rehabilitation to help you recover
              faster and move pain-free.
            </p>
            <div className="hero-actions">
              <Link to="/contact?enquiry=appointment" className="btn btn-primary">
                <Calendar size={18} />
                Book an Appointment
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Explore Our Clinic
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="hero-trust">
              <span className="hero-trust-item">
                <CheckCircle2 size={17} color="#0d9488" />
                60-Min 1-on-1 Sessions
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={17} color="#0d9488" />
                Evidence-Based Care
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={17} color="#0d9488" />
                Same-Week Assessments
              </span>
            </div>
          </div>

          <div className="hero-media">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
              alt="Physiotherapist guiding a patient through rehabilitation exercises"
              className="hero-image"
            />
            <div className="hero-floating-card">
              <span className="icon-box" style={{ marginBottom: 0 }}>
                <Star size={20} fill="#f59e0b" color="#f59e0b" />
              </span>
              <div>
                <strong style={{ display: "block", color: "var(--color-secondary)" }}>
                  4.9 / 5 Patient Rating
                </strong>
                <span style={{ fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                  12,000+ successful recoveries
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brief Introduction & Stats */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Welcome to VitaMove"
            title="Personalized Physiotherapy Built Around Your Recovery"
            subtitle="For over 14 years, VitaMove has been a sanctuary for patients recovering from orthopedic surgery, sports injuries, neurological conditions, and chronic pain."
          />
          <div className="stats-grid">
            {CLINIC_INFO.stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="Our Services"
            title="Comprehensive Physiotherapy &amp; Rehabilitation"
            subtitle="From acute sports injuries to post-surgical recovery, every treatment plan is tailored to your body and your goals."
          />
          <div className="grid grid-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link to="/about#services" className="btn btn-secondary">
              View Detailed Treatment Programs
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Treatment Approaches */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Our Approach"
            title="How We Help You Recover Faster"
            subtitle="We don’t just treat symptoms—we identify the biomechanical root cause and guide you through measurable milestones."
          />
          <div className="grid grid-4">
            {APPROACHES.map((item) => (
              <article key={item.id} className="card">
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "var(--color-primary-dark)",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                >
                  {item.tag}
                </span>
                <h3 style={{ fontSize: "1.1rem", margin: "0.6rem 0 0.5rem" }}>{item.title}</h3>
                <p style={{ fontSize: "0.92rem", color: "var(--color-text-muted)" }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Experts */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="Meet Our Experts"
            title="Licensed Physiotherapists Dedicated to Your Care"
            subtitle="Our multidisciplinary team holds advanced board certifications in orthopedics, sports medicine, neurology, and manual therapy."
          />
          <div className="grid grid-4">
            {PHYSIOTHERAPISTS.map((member) => (
              <TeamCard key={member.id} member={member} showBio={false} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link to="/about#team" className="btn btn-secondary">
              Meet the Full Clinical Team
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Facilities Highlights */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Facilities &amp; Infrastructure"
            title="Modern Clinical Spaces Designed for Healing"
            subtitle="Our center pairs private, calming treatment suites with a full-scale biomechanical movement studio."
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
                    <h3 style={{ fontSize: "1.15rem", marginBottom: "0.4rem" }}>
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
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Patient Stories"
            title="Real Recoveries, Real Results"
            subtitle="Hear from patients who trusted VitaMove with their rehabilitation journey."
          />
          <div className="grid grid-3">
            {TESTIMONIALS.map((item) => (
              <article key={item.id} className="card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <Quote size={24} color="#0d9488" />
                  <div
                    style={{ display: "flex", gap: "0.2rem" }}
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} size={15} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                </div>
                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--color-text)",
                    marginBottom: "1.25rem",
                    fontStyle: "italic",
                  }}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "0.85rem" }}>
                  <strong style={{ display: "block", color: "var(--color-secondary)" }}>
                    {item.name}
                  </strong>
                  <span style={{ fontSize: "0.85rem", color: "var(--color-primary-dark)" }}>
                    {item.condition}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <CtaBanner />
    </>
  );
}
