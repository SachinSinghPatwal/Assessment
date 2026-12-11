import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Agentation } from "agentation";
import Lenis from "lenis";
import "./lib/transitions/ui-generation.css";
import "./lib/transitions/text-image-generation.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { PageTransition } from "./components/ui/PageTransition";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { useAppStore } from "./store/useAppStore";

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const { pathname, hash } = useLocation();
  const theme = useAppStore((state) => state.theme);

  // Ensure Agentation toolbar is not hidden in localStorage
  useEffect(() => {
    try {
      Object.keys(localStorage).forEach((key) => {
        if (key.toLowerCase().includes("agentation")) {
          localStorage.removeItem(key);
        }
      });
    } catch {
      // ignore storage errors
    }
  }, []);

  // Sync Zustand theme state with <html> class
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Initialize Lenis smooth scroll & sync with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Scroll to top or hash on route change
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <main className="flex-1">
        <PageTransition routeKey={pathname}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </PageTransition>
      </main>
      <Footer />
      {import.meta.env.DEV && <Agentation />}
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
