import { useRef, useState, type MouseEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Activity, Menu, Moon, Search, Sun, X } from "lucide-react";
import { CLINIC_INFO, SEARCHABLE_SECTIONS } from "../data/clinicData";
import { useAppStore } from "../store/useAppStore";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

export function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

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
    setSearchOpen(false);
    closeMenu();
    void navigate(to);
  };

  const handleThemeToggle = (e: MouseEvent<HTMLButtonElement>) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition) {
      toggleTheme();
      return;
    }

    const x = e.clientX;
    const y = e.clientY;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      toggleTheme();
    });

    void transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`],
        },
        {
          duration: 450,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  };

  const openSearch = () => {
    setSearchOpen(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-colors duration-300 dark:bg-zinc-950/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="inline-flex shrink-0 items-center gap-2 text-base font-bold tracking-tight text-zinc-900 dark:text-white"
        >
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-orange-600 text-white"
            aria-hidden="true"
          >
            <Activity size={15} />
          </span>
          <span>{CLINIC_INFO.name}</span>
        </Link>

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
                        ? "text-orange-600 dark:text-orange-400"
                        : "text-zinc-600 hover:text-orange-600 dark:text-zinc-300 dark:hover:text-orange-400"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-orange-600 dark:bg-orange-400" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          {/* On-click expanding search icon (visible on About & Contact, hidden on Home) */}
          {!isHome && (
            <div className="relative flex h-9 w-9 items-center justify-end">
              <div
                className={`absolute right-0 flex h-9 items-center overflow-hidden rounded-lg border transition-all duration-250 ease-out ${
                  searchOpen
                    ? "w-64 border-stone-200 bg-white px-2.5 dark:border-zinc-800 dark:bg-zinc-900"
                    : "w-9 border-transparent bg-transparent"
                }`}
              >
                <button
                  type="button"
                  onClick={openSearch}
                  aria-label="Open section search"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-zinc-600 transition hover:text-orange-600 dark:text-zinc-300 dark:hover:text-orange-400"
                >
                  <Search size={17} />
                </button>
                {searchOpen && (
                  <>
                    <input
                      ref={inputRef}
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search sections..."
                      aria-label="Search website sections"
                      className="w-full bg-transparent px-2 text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setSearchOpen(false);
                      }}
                      aria-label="Close search"
                      className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                    >
                      <X size={14} />
                    </button>
                  </>
                )}
              </div>

              {searchOpen && filteredSections.length > 0 && (
                <ul className="absolute top-full right-0 z-50 mt-2 max-h-64 w-72 overflow-y-auto rounded-xl border border-stone-200 bg-white p-1.5 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
                  {filteredSections.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseDown={() => handleSelectSection(item.to)}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition hover:bg-orange-50 dark:hover:bg-zinc-800"
                      >
                        <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                          {item.label}
                        </span>
                        <span className="text-[11px] text-orange-600 dark:text-orange-400">
                          {item.category}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-zinc-700 transition hover:border-orange-500 hover:text-orange-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-orange-400 dark:hover:text-orange-400"
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-full right-5 z-50 mt-2 w-56 rounded-xl border border-stone-200 bg-white p-2 shadow-xl sm:right-6 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? "bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-400"
                        : "text-zinc-700 hover:bg-stone-50 dark:text-zinc-200 dark:hover:bg-zinc-900"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
