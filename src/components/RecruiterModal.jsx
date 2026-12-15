import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, GraduationCap, Briefcase, Code2, Award, ExternalLink, Copy, FileText, Mail } from "lucide-react";
import { pm, bm, gm } from "../portfolioData";
import ankitaAvatar from "../assets/ankita-avatar.png";

export default function RecruiterModal({ isOpen, onClose, onNotify }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const jumpTo = (selector) => {
    onClose();
    setTimeout(() => {
      document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  const copySummary = () => {
    const pitch = [
      `Candidate: ${pm.name} — MERN Stack, Frontend & Web Developer`,
      `Education: B.Tech CSE (2022–2026) | CGPA: 8.09 / 10`,
      `Experience: MERN Stack Developer Intern @ Techpile Technology, Lucknow`,
      `Core Stack: React.js, Node.js, Express.js, MongoDB, MySQL, Python`,
      `Projects: Quirex (Real Estate) & NewsTrack (News Portal)`,
      `Contact: ${pm.email} | ${pm.phone}`,
      `GitHub: ${bm.github} | LinkedIn: ${bm.linkedin}`
    ].join("\n");
    navigator.clipboard.writeText(pitch);
    onNotify?.("Recruiter summary copied to clipboard!");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-800 border border-surface-600/40 max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar rounded-3xl p-6 sm:p-8 shadow-2xl relative text-left"
          >
            <button
              onClick={onClose}
              aria-label="Close recruiter quick view"
              className="absolute top-5 right-5 p-2 rounded-xl bg-surface-700/60 hover:bg-surface-600 text-text-300 hover:text-text-100 border border-surface-500/20 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Profile Header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-6 mb-6 border-b border-surface-600/20 pr-10">
              <div className="w-16 h-16 rounded-2xl p-[2px] bg-gradient-to-tr from-primary to-cyan-400 shrink-0">
                <img
                  src={ankitaAvatar}
                  alt={pm.name}
                  className="w-full h-full rounded-[14px] object-cover bg-surface-900"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-xl font-extrabold text-text-100">{pm.name}</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                    30-Sec Quick View
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-primary">
                  MERN Stack Developer • Frontend Developer • Web Developer
                </p>
              </div>
            </div>

            {/* 4 Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              <div className="p-4 rounded-2xl bg-surface-900/50 border border-surface-600/20">
                <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1.5">
                  <GraduationCap size={14} /> Education
                </div>
                <p className="text-sm font-bold text-text-100">B.Tech in CSE (2022–2026)</p>
                <p className="text-xs text-text-400 mt-0.5">AKTU Lucknow • CGPA: 8.09 / 10</p>
              </div>

              <div className="p-4 rounded-2xl bg-surface-900/50 border border-surface-600/20">
                <div className="flex items-center gap-2 text-violet text-xs font-bold uppercase tracking-wider mb-1.5">
                  <Briefcase size={14} /> Experience
                </div>
                <p className="text-sm font-bold text-text-100">MERN Stack Developer Intern</p>
                <p className="text-xs text-text-400 mt-0.5">Techpile Technology Pvt. Ltd. (2025)</p>
              </div>

              <div className="p-4 rounded-2xl bg-surface-900/50 border border-surface-600/20">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1.5">
                  <Code2 size={14} /> Core Stack
                </div>
                <p className="text-sm font-bold text-text-100">React, Node, Express, MongoDB</p>
                <p className="text-xs text-text-400 mt-0.5">MySQL, Python, JavaScript, Bootstrap</p>
              </div>

              <div className="p-4 rounded-2xl bg-surface-900/50 border border-surface-600/20">
                <div className="flex items-center gap-2 text-amber text-xs font-bold uppercase tracking-wider mb-1.5">
                  <Award size={14} /> Certification
                </div>
                <p className="text-sm font-bold text-text-100">Samsung Innovation Campus</p>
                <p className="text-xs text-text-400 mt-0.5">Coding & Programming Course (2025)</p>
              </div>
            </div>

            {/* Live Deployed Projects */}
            <div className="mb-6">
              <p className="text-xs font-bold text-text-400 uppercase tracking-wider mb-2.5">
                Deployed MERN Projects
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {gm.map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-surface-900/50 border border-surface-600/20 hover:border-primary/45 transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-text-100 truncate group-hover:text-primary transition-colors">
                        {proj.title}
                      </p>
                      <p className="text-[11px] text-text-400 truncate">{proj.previewLabel}</p>
                    </div>
                    <ExternalLink size={14} className="text-text-400 group-hover:text-primary shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-5 border-t border-surface-600/20">
              <button
                onClick={copySummary}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-light text-white text-xs font-bold shadow-md shadow-primary/20 transition-colors cursor-pointer"
              >
                <Copy size={14} /> Copy Summary
              </button>
              <button
                onClick={() => jumpTo("#resumes")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass border-surface-500/25 text-text-100 hover:border-primary/40 text-xs font-bold transition-colors cursor-pointer"
              >
                <FileText size={14} /> View Resume
              </button>
              <button
                onClick={() => jumpTo("#contact")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass border-primary/25 text-primary hover:bg-primary/10 text-xs font-bold transition-colors cursor-pointer"
              >
                <Mail size={14} /> Contact Ankita
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
