import React, { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, ArrowUpRight, FileText, Search } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ym, pm } from "../portfolioData";

export default function Navbar({ theme, setTheme, onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  useEffect(() => {
    const allSections = [
      "home",
      "about",
      "services",
      "skills",
      "resumes",
      "experience",
      "projects",
      "certifications",
      "education",
      "achievements",
      "contact"
    ];

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      for (let i = allSections.length - 1; i >= 0; i--) {
        const el = document.getElementById(allSections[i]);
        if (el && el.getBoundingClientRect().top <= 130) {
          setActiveSection(allSections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const isHomeTop = activeSection === "home" && !scrolled && theme === "light";

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-nav shadow-sm" : "bg-transparent"
        } ${isHomeTop ? "text-gray-900" : "text-text-100"}`}
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-cyan-500 text-white font-extrabold text-xs flex items-center justify-center shadow-sm shadow-primary/30 group-hover:scale-105 transition-transform">
              AS
            </span>
            <span className="font-bold text-sm sm:text-base tracking-tight text-text-100 whitespace-nowrap">
              {pm.name}
            </span>
          </a>

          {/* Desktop Nav Items */}
          <ul className="hidden lg:flex items-center gap-1">
            {ym.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-200 uppercase tracking-wider block whitespace-nowrap ${
                      isActive
                        ? theme === "light"
                          ? "text-primary"
                          : "text-primary-light"
                        : theme === "light"
                        ? "text-gray-600 hover:text-gray-900"
                        : "text-text-400 hover:text-text-100"
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full ${
                          theme === "light" ? "bg-primary" : "bg-primary-light"
                        }`}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenPalette}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all duration-200 cursor-pointer ${
                theme === "light"
                  ? "border-primary/20 text-gray-600 hover:text-primary hover:bg-primary/10"
                  : "border-surface-600/50 text-text-300 hover:text-text-100 hover:bg-surface-700/50"
              }`}
              aria-label="Quick search (Ctrl+K)"
              title="Quick search (Ctrl+K)"
            >
              <Search size={15} />
              <span className="hidden xl:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-surface-700/40 text-text-400">
                Ctrl K
              </span>
            </button>

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={`p-2 rounded-lg border transition-all duration-200 cursor-pointer ${
                theme === "light"
                  ? "border-primary/20 text-primary hover:bg-primary/10"
                  : "border-surface-600/50 text-text-300 hover:text-text-100 hover:bg-surface-700/50"
              }`}
              aria-label="Toggle theme"
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href="#resumes"
              onClick={(e) => handleNavClick(e, "#resumes")}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                theme === "light"
                  ? "border-primary/20 text-primary hover:bg-primary/10"
                  : "border-surface-600/50 text-text-300 hover:text-text-100 hover:bg-surface-700/50"
              }`}
            >
              Resume <FileText size={14} />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-primary rounded-lg shadow-md shadow-primary/20 hover:bg-primary-light transition-all duration-200 whitespace-nowrap"
            >
              Hire Me <ArrowUpRight size={14} />
            </a>

            {/* Mobile Menu Btn */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-surface-500/20 text-text-300 hover:bg-surface-500/10 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>

        {/* Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] bg-gradient-to-r from-primary via-cyan-400 to-violet origin-left"
        />
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 p-5 glass border-b lg:hidden flex flex-col gap-3 shadow-xl"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {[...ym, { name: "Resume", href: "#resumes" }, { name: "Certifications", href: "#certifications" }].map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`block px-3.5 py-2 text-xs font-semibold rounded-lg uppercase tracking-wider ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-text-300 hover:bg-surface-700/40"
                      }`}
                    >
                      {item.name}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="w-full text-center py-2.5 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary-light transition-all duration-200 mt-1 block"
            >
              Hire Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
