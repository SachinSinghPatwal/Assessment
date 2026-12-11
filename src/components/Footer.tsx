import { Link } from "react-router-dom";
import { Activity, Clock, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO, SERVICES } from "../data/clinicData";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link
              to="/"
              className="brand"
              style={{ color: "#ffffff", marginBottom: "1rem", display: "inline-flex" }}
            >
              <span className="brand-mark" aria-hidden="true">
                <Activity size={20} />
              </span>
              <span>{CLINIC_INFO.name}</span>
            </Link>
            <p style={{ fontSize: "0.92rem", lineHeight: 1.7, maxWidth: "300px" }}>
              {CLINIC_INFO.fullName}. Evidence-based physiotherapy, sports rehabilitation, and
              personalized 1-on-1 recovery care.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/contact?enquiry=appointment">Book Appointment</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Treatments</h4>
            <ul className="footer-links">
              {SERVICES.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link to="/about#services">{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact &amp; Hours</h4>
            <ul className="footer-links" style={{ fontSize: "0.9rem" }}>
              <li style={{ display: "flex", gap: "0.55rem", alignItems: "flex-start" }}>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: "3px", color: "#5eead4" }} />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li style={{ display: "flex", gap: "0.55rem", alignItems: "center" }}>
                <Phone size={16} style={{ flexShrink: 0, color: "#5eead4" }} />
                <a href={`tel:${CLINIC_INFO.phone}`}>{CLINIC_INFO.phone}</a>
              </li>
              <li style={{ display: "flex", gap: "0.55rem", alignItems: "center" }}>
                <Mail size={16} style={{ flexShrink: 0, color: "#5eead4" }} />
                <a href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</a>
              </li>
              <li style={{ display: "flex", gap: "0.55rem", alignItems: "flex-start" }}>
                <Clock size={16} style={{ flexShrink: 0, marginTop: "3px", color: "#5eead4" }} />
                <span>Mon–Fri: 7:30 AM – 7:00 PM · Sat: 8:30 AM – 4:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {CURRENT_YEAR} {CLINIC_INFO.fullName}. All rights reserved.
          </span>
          <span>Restoring Movement · Rebuilding Strength</span>
        </div>
      </div>
    </footer>
  );
}
