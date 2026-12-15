import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, CheckCircle2 } from "lucide-react";
import Navbar from "./components/Navbar";
import SpotlightBackground from "./components/SpotlightBackground";
import CommandPalette from "./components/CommandPalette";
import RecruiterModal from "./components/RecruiterModal";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Resumes from "./components/Resumes";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [toastMessage, setToastMessage] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 450);
    };
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2800);
  };

  return (
    <div className="min-h-screen bg-surface-900 text-text-200 selection:bg-primary/20 selection:text-primary transition-colors duration-300 relative">
      <SpotlightBackground />

      <Navbar
        theme={theme}
        setTheme={setTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        setTheme={setTheme}
        onNotify={showToast}
        onOpenQuickView={() => setQuickViewOpen(true)}
      />

      <RecruiterModal
        isOpen={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
        onNotify={showToast}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Hero onOpenQuickView={() => setQuickViewOpen(true)} />
        <TechMarquee />
        <About onNotify={showToast} />
        <Services />
        <Skills />
        <Resumes />
        <Experience />
        <Projects onNotify={showToast} />
        <Certifications />
        <Education />
        <Achievements />
        <Contact onNotify={showToast} />
      </main>

      <Footer />

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass border border-primary/30 shadow-xl text-xs sm:text-sm font-semibold text-text-100 whitespace-nowrap"
          >
            <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            title="Back to top"
            className="fixed bottom-6 right-5 sm:right-7 z-40 p-3 rounded-xl bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary-light hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
