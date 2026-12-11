import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Activity, Calendar, Menu, Moon, Search, Sun, X } from "lucide-react";
import { CLINIC_INFO, SEARCHABLE_SECTIONS } from "../data/clinicData";
import { useAppStore } from "../store/useAppStore";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

export function Navbar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const { theme, toggleTheme, mobileMenuOpen, toggleMobileMenu, setMobileMenuOpen } = useAppStore();

  const closeMenu = () => setMobileMenuOpen(false);

  const filteredSections = query.trim()
    ? SEARCHABLE_SECTIONS.filter(
        (item) =>
          item.label.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  const handleSelectSection = (to: string) => {
    setQuery("");
    setSearchFocused(false);
    closeMenu();
    void navigate(to);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="inline-flex shrink-0 items-center gap-2.5 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-sm"
            aria-hidden="true"
          >
            <Activity size={20} />
          </span>
          <span>{CLINIC_INFO.name}</span>
        </Link>

        {/* Top Search Bar for Sections */}
        <div className="relative hidden max-w-xs flex-1 lg:block">
          <div className="relative">
            <Search
              size={15}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
              placeholder="Search sections..."
              aria-label="Search website sections"
              className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pr-3 pl-9 text-xs text-slate-800 transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          {searchFocused && filteredSections.length > 0 && (
            <ul className="absolute right-0 left-0 z-50 mt-1.5 max-h-64 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900">
              {filteredSections.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseDown={() => handleSelectSection(item.to)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition hover:bg-teal-50 dark:hover:bg-slate-800"
                  >
                    <span className="font-semibold text-slate-800 dark:text-slate-100">
                      {item.label}
                    </span>
                    <span className="text-[11px] text-teal-600 dark:text-teal-400">
                      {item.category}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative py-1 text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-teal-700 dark:text-teal-400"
                        : "text-slate-600 hover:text-teal-700 dark:text-slate-300 dark:hover:text-teal-400"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-teal-600 dark:bg-teal-400" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:border-teal-500 hover:text-teal-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-400 dark:hover:text-teal-400"
          >
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <Link
            to="/contact?enquiry=appointment"
            className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-teal-600/20 transition hover:bg-teal-700"
          >
            <Calendar size={15} />
            Book Appointment
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 pt-3 pb-5 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="relative mb-3">
            <Search
              size={15}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sections..."
              aria-label="Search website sections"
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-800 focus:border-teal-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
            {filteredSections.length > 0 && (
              <ul className="mt-1.5 max-h-48 overflow-y-auto rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
                {filteredSections.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectSection(item.to)}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs hover:bg-teal-50 dark:hover:bg-slate-800"
                    >
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        {item.label}
                      </span>
                      <span className="text-[11px] text-teal-600 dark:text-teal-400">
                        {item.category}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <ul className="mb-4 flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? "bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-400"
                        : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/contact?enquiry=appointment"
            onClick={closeMenu}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Calendar size={16} />
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  );
}
