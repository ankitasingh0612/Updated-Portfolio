import React, { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ym, bm } from "../portfolioData";

export default function Navbar({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const sections = ym.map((item) => item.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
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
        <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="text-lg font-bold tracking-tight hover:opacity-80 transition-opacity flex items-center gap-1.5"
          >
            <span className="text-primary font-extrabold">AS</span>
            <span className="font-semibold text-text-100">ANKITA SINGH</span>
          </a>

          {/* Desktop Nav Items */}
          <ul className="hidden md:flex items-center gap-1">
            {ym.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative px-3.5 py-1.5 text-[13px] font-medium rounded-lg transition-all duration-200 uppercase tracking-wider block ${
                      isActive
                        ? theme === "light"
                          ? "text-primary"
                          : "text-primary-light font-bold"
                        : theme === "light"
                        ? "text-gray-500 hover:text-gray-900"
                        : "text-text-400 hover:text-text-200"
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className={`absolute bottom-0 left-3.5 right-3.5 h-[2px] rounded-full ${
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
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={`p-2 rounded-lg border transition-all duration-200 cursor-pointer ${
                theme === "light"
                  ? "border-primary/20 text-primary hover:bg-primary/10"
                  : "border-surface-600/50 text-text-300 hover:text-text-100 hover:bg-surface-700/50"
              }`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <a
              href="/Ankita_Singh_Resume.pdf?v=1"
              target="_blank"
              rel="noopener noreferrer"
              download="Ankita_Singh_Resume.pdf"
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 text-[13px] font-semibold rounded-lg border transition-all duration-200 ${
                theme === "light"
                  ? "border-primary/20 text-primary hover:bg-primary/10"
                  : "border-surface-600/50 text-text-300 hover:text-text-100 hover:bg-surface-700/50"
              }`}
            >
              Resume <FileText size={14} />
            </a>

            <a
              href={`mailto:${bm.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 text-[13px] font-semibold text-white bg-primary rounded-lg shadow-md hover:bg-primary-light transition-all duration-200"
            >
              Hire Me <ArrowUpRight size={14} />
            </a>

            {/* Mobile Menu Btn */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg border border-surface-500/20 text-text-300 hover:bg-surface-500/10 cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 p-5 glass border-b md:hidden flex flex-col gap-3 shadow-xl"
          >
            <ul className="flex flex-col gap-1.5">
              {ym.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`block px-4 py-2 text-sm font-medium rounded-lg uppercase tracking-wider ${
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
              href={`mailto:${bm.email}`}
              className="w-full text-center py-2.5 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary-light transition-all duration-200 mt-2 block"
            >
              Email Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
