import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Clock, Globe, Mail, MapPin, Phone, Send, Share2 } from "lucide-react";
import { CLINIC_INFO, SERVICES } from "../data/clinicData";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  enquiryType: "appointment" | "general";
  service: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialEnquiry = searchParams.get("enquiry") === "appointment" ? "appointment" : "general";

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    phone: "",
    enquiryType: initialEnquiry,
    service: SERVICES[0].title,
    preferredDate: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const digitsOnly = data.phone.replace(/\D/g, "");
    if (!data.phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = "Please enter a valid phone number (at least 7 digits).";
    }

    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = "Please enter a message of at least 10 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setValues({
        name: "",
        email: "",
        phone: "",
        enquiryType: "appointment",
        service: SERVICES[0].title,
        preferredDate: "",
        message: "",
      });
    }
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Book an appointment, ask a clinical question, or visit our physiotherapy center in
            Austin.
          </p>
        </div>
      </section>

      <section className="section">
        <div
          className="container"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2.5rem",
            alignItems: "start",
          }}
        >
          {/* Contact Form */}
          <div className="card" style={{ padding: "2rem" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "0.4rem" }}>
              Send Us a Message or Book an Appointment
            </h2>
            <p
              style={{
                color: "var(--color-text-muted)",
                fontSize: "0.95rem",
                marginBottom: "1.5rem",
              }}
            >
              Fill out the form below and our care coordinator will respond within one business day.
            </p>

            {submitted && (
              <div className="alert-success" role="status">
                <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: "2px" }} />
                <div>
                  <strong>Thank you for reaching out!</strong>
                  <p style={{ fontSize: "0.9rem", marginTop: "0.2rem" }}>
                    Your enquiry has been received. Our team will contact you shortly to confirm
                    your appointment or answer your questions.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Enquiry Type */}
              <div className="form-group">
                <span className="form-label">Enquiry Type</span>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <label
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      cursor: "pointer",
                      fontSize: "0.94rem",
                    }}
                  >
                    <input
                      type="radio"
                      name="enquiryType"
                      value="appointment"
                      checked={values.enquiryType === "appointment"}
                      onChange={() => handleChange("enquiryType", "appointment")}
                    />
                    Appointment Enquiry
                  </label>
                  <label
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      cursor: "pointer",
                      fontSize: "0.94rem",
                    }}
                  >
                    <input
                      type="radio"
                      name="enquiryType"
                      value="general"
                      checked={values.enquiryType === "general"}
                      onChange={() => handleChange("enquiryType", "general")}
                    />
                    General Question
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  className={`form-control ${errors.name ? "error" : ""}`}
                  placeholder="e.g. Jordan Taylor"
                  value={values.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="grid grid-2" style={{ gap: "1rem" }}>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={`form-control ${errors.email ? "error" : ""}`}
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className={`form-control ${errors.phone ? "error" : ""}`}
                    placeholder="+1 (555) 000-0000"
                    value={values.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>
              </div>

              {values.enquiryType === "appointment" && (
                <div className="grid grid-2" style={{ gap: "1rem" }}>
                  <div className="form-group">
                    <label htmlFor="service" className="form-label">
                      Treatment / Service
                    </label>
                    <select
                      id="service"
                      className="form-control"
                      value={values.service}
                      onChange={(e) => handleChange("service", e.target.value)}
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="preferredDate" className="form-label">
                      Preferred Date
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      className="form-control"
                      value={values.preferredDate}
                      onChange={(e) => handleChange("preferredDate", e.target.value)}
                    />
                  </div>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className={`form-control ${errors.message ? "error" : ""}`}
                  placeholder="Tell us about your symptoms, injury, or how we can help..."
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="error-text">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                <Send size={17} />
                {values.enquiryType === "appointment" ? "Request Appointment" : "Send Message"}
              </button>
            </form>
          </div>

          {/* Center Contact Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div className="card">
              <h2 style={{ fontSize: "1.35rem", marginBottom: "1.25rem" }}>
                Clinic Contact Details
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
                <div style={{ display: "flex", gap: "0.85rem", alignItems: "flex-start" }}>
                  <span className="icon-box" style={{ marginBottom: 0, flexShrink: 0 }}>
                    <MapPin size={20} />
                  </span>
                  <div>
                    <strong style={{ display: "block", color: "var(--color-secondary)" }}>
                      Center Address
                    </strong>
                    <span style={{ color: "var(--color-text-muted)", fontSize: "0.94rem" }}>
                      {CLINIC_INFO.address}
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.85rem", alignItems: "flex-start" }}>
                  <span className="icon-box" style={{ marginBottom: 0, flexShrink: 0 }}>
                    <Phone size={20} />
                  </span>
                  <div>
                    <strong style={{ display: "block", color: "var(--color-secondary)" }}>
                      Phone Number
                    </strong>
                    <a
                      href={`tel:${CLINIC_INFO.phone}`}
                      style={{ color: "var(--color-primary-dark)", fontWeight: 500 }}
                    >
                      {CLINIC_INFO.phone}
                    </a>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.85rem", alignItems: "flex-start" }}>
                  <span className="icon-box" style={{ marginBottom: 0, flexShrink: 0 }}>
                    <Mail size={20} />
                  </span>
                  <div>
                    <strong style={{ display: "block", color: "var(--color-secondary)" }}>
                      Email Address
                    </strong>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      style={{ color: "var(--color-primary-dark)", fontWeight: 500 }}
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3
                style={{
                  fontSize: "1.15rem",
                  marginBottom: "1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <Clock size={19} color="#0d9488" />
                Opening Hours
              </h3>
              <ul
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.65rem",
                }}
              >
                {CLINIC_INFO.hours.map((item) => (
                  <li
                    key={item.days}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.93rem",
                      paddingBottom: "0.5rem",
                      borderBottom: "1px solid var(--color-border)",
                    }}
                  >
                    <span style={{ fontWeight: 500, color: "var(--color-secondary)" }}>
                      {item.days}
                    </span>
                    <span style={{ color: "var(--color-text-muted)" }}>{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3 style={{ fontSize: "1.15rem", marginBottom: "0.75rem" }}>Connect With Us</h3>
              <p
                style={{
                  fontSize: "0.92rem",
                  color: "var(--color-text-muted)",
                  marginBottom: "1rem",
                }}
              >
                Follow VitaMove for mobility tips, injury prevention guides, and clinic updates.
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="VitaMove on Facebook"
                  className="btn btn-secondary"
                  style={{ padding: "0.65rem 0.9rem" }}
                >
                  <Share2 size={18} />
                  Facebook
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="VitaMove on Instagram"
                  className="btn btn-secondary"
                  style={{ padding: "0.65rem 0.9rem" }}
                >
                  <Globe size={18} />
                  Instagram
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="VitaMove on LinkedIn"
                  className="btn btn-secondary"
                  style={{ padding: "0.65rem 0.9rem" }}
                >
                  <Share2 size={18} />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
