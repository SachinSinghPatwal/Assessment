import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Activity, Calendar, Menu, X } from "lucide-react";
import { CLINIC_INFO } from "../data/clinicData";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <Activity size={20} />
          </span>
          <span>{CLINIC_INFO.name}</span>
        </Link>

        <nav aria-label="Main navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <Link to="/contact?enquiry=appointment" className="btn btn-primary">
            <Calendar size={16} />
            Book Appointment
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? "open" : ""}`}>
        <ul className="mobile-nav-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                onClick={closeMenu}
                className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link
          to="/contact?enquiry=appointment"
          className="btn btn-primary"
          style={{ width: "100%" }}
          onClick={closeMenu}
        >
          <Calendar size={16} />
          Book Appointment
        </Link>
      </div>
    </header>
  );
}
