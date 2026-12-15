import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, CornerDownLeft, Sun, Moon, Copy, Compass, ExternalLink, FolderGit2, Sparkles } from "lucide-react";
import { pm, bm, gm } from "../portfolioData";

export default function CommandPalette({ isOpen, onClose, theme, setTheme, onNotify, onOpenQuickView }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const scrollTo = (id) => {
      onClose();
      setTimeout(() => {
        document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    };

    const sectionItems = [
      { id: "home", group: "Navigate", label: "Home", hint: "Top hero & overview", icon: Compass, run: () => scrollTo("#home") },
      { id: "about", group: "Navigate", label: "About Me", hint: "Bio & quick facts", icon: Compass, run: () => scrollTo("#about") },
      { id: "services", group: "Navigate", label: "What I Build", hint: "Core capabilities", icon: Compass, run: () => scrollTo("#services") },
      { id: "skills", group: "Navigate", label: "Technical Skills", hint: "MERN, Python & tools", icon: Compass, run: () => scrollTo("#skills") },
      { id: "resumes", group: "Navigate", label: "Official Resume", hint: "Inspect & zoom CV", icon: Compass, run: () => scrollTo("#resumes") },
      { id: "experience", group: "Navigate", label: "Experience", hint: "MERN Stack Internship", icon: Compass, run: () => scrollTo("#experience") },
      { id: "projects", group: "Navigate", label: "Projects", hint: "Quirex & NewsTrack", icon: Compass, run: () => scrollTo("#projects") },
      { id: "certifications", group: "Navigate", label: "Certifications", hint: "Samsung, Techpile & more", icon: Compass, run: () => scrollTo("#certifications") },
      { id: "education", group: "Navigate", label: "Education", hint: "B.Tech CSE (8.09 CGPA)", icon: Compass, run: () => scrollTo("#education") },
      { id: "achievements", group: "Navigate", label: "Achievements", hint: "Workshops & hackathons", icon: Compass, run: () => scrollTo("#achievements") },
      { id: "contact", group: "Navigate", label: "Contact", hint: "Send inquiry or copy info", icon: Compass, run: () => scrollTo("#contact") }
    ];

    const projectItems = gm.map((proj) => ({
      id: `project-${proj.id}`,
      group: "Projects",
      label: proj.title,
      hint: proj.subtitle || proj.category || "Live Demo",
      icon: FolderGit2,
      run: () => {
        onClose();
        if (proj.liveLink) {
          window.open(proj.liveLink, "_blank", "noopener,noreferrer");
        } else {
          scrollTo("#projects");
        }
      }
    }));

    const utilityItems = [
      {
        id: "quick-view",
        group: "Actions",
        label: "Open 30-Sec Recruiter Quick View",
        hint: "Executive summary & links",
        icon: Sparkles,
        run: () => {
          onClose();
          onOpenQuickView?.();
        }
      },
      {
        id: "toggle-theme",
        group: "Actions",
        label: theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Appearance",
        icon: theme === "dark" ? Sun : Moon,
        run: () => {
          const next = theme === "dark" ? "light" : "dark";
          setTheme(next);
          onNotify?.(`Switched to ${next} mode`);
          onClose();
        }
      },
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy Email Address",
        hint: pm.email,
        icon: Copy,
        run: () => {
          navigator.clipboard.writeText(pm.email);
          onNotify?.("Email copied to clipboard!");
          onClose();
        }
      },
      {
        id: "copy-phone",
        group: "Actions",
        label: "Copy Phone Number",
        hint: pm.phone,
        icon: Copy,
        run: () => {
          navigator.clipboard.writeText(pm.phone);
          onNotify?.("Phone number copied to clipboard!");
          onClose();
        }
      },
      {
        id: "open-github",
        group: "Links",
        label: "Open GitHub Profile",
        hint: "ankitasingh0612",
        icon: ExternalLink,
        run: () => {
          window.open(bm.github, "_blank", "noopener,noreferrer");
          onClose();
        }
      },
      {
        id: "open-linkedin",
        group: "Links",
        label: "Open LinkedIn Profile",
        hint: "Ankita Singh",
        icon: ExternalLink,
        run: () => {
          window.open(bm.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        }
      }
    ];

    return [...sectionItems, ...projectItems, ...utilityItems];
  }, [theme, setTheme, onClose, onNotify, onOpenQuickView]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-24 px-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-surface-800 border border-surface-600/40 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-surface-600/25">
              <Search size={18} className="text-primary shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, or action..."
                className="w-full bg-transparent text-sm text-text-100 placeholder-text-500 focus:outline-none"
              />
              <button
                onClick={onClose}
                aria-label="Close quick command menu"
                className="p-1.5 rounded-lg text-text-400 hover:text-text-100 hover:bg-surface-700/50 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-80 overflow-y-auto custom-scrollbar p-2">
              {filtered.length === 0 ? (
                <p className="text-center text-xs text-text-400 py-8">
                  No matching sections or actions found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-primary/12 text-text-100"
                          : "text-text-300 hover:bg-surface-700/35"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          size={15}
                          className={active ? "text-primary shrink-0" : "text-text-400 shrink-0"}
                        />
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold truncate">{item.label}</p>
                          <p className="text-[11px] text-text-400 truncate">{item.hint}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-surface-700/50 text-text-400 shrink-0">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-surface-600/20 flex items-center justify-between text-[11px] text-text-400 bg-surface-900/40">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft size={11} /> Select
                </span>
              </div>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
