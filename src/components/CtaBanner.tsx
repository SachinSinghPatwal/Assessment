import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export function CtaBanner({
  title = "Ready to Move Without Pain?",
  description = "Book a 60-minute one-on-one assessment with our licensed physiotherapists and receive a personalized recovery plan.",
}: CtaBannerProps) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-banner">
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
            <Link to="/contact?enquiry=appointment" className="btn btn-primary">
              <Calendar size={17} />
              Book an Appointment
            </Link>
            <Link to="/about" className="btn btn-outline-light">
              Learn About Us
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
