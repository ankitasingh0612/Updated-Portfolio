import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Copy, Check, Terminal } from "lucide-react";

const TABS = [
  {
    id: "profile",
    filename: "ankita.config.js",
    runLabel: "Run Readiness",
    command: "$ node ankita.config.js --verify-candidate",
    raw: `export const developer = {
  name: "Ankita Singh",
  roles: ["MERN Stack Developer", "Frontend Developer", "Web Developer"],
  education: "B.Tech CSE (2022–2026) • CGPA: 8.09 / 10",
  location: "Gorakhpur, India",
  availableForWork: true
};`,
    lines: [
      { tokens: [{ t: "export const ", c: "text-violet-400" }, { t: "developer", c: "text-sky-300" }, { t: " = {", c: "text-slate-300" }] },
      { tokens: [{ t: "  name: ", c: "text-slate-400" }, { t: '"Ankita Singh"', c: "text-emerald-400" }, { t: ",", c: "text-slate-400" }] },
      { tokens: [{ t: "  roles: ", c: "text-slate-400" }, { t: '["MERN Stack", "Frontend", "Web Developer"]', c: "text-emerald-400" }, { t: ",", c: "text-slate-400" }] },
      { tokens: [{ t: "  education: ", c: "text-slate-400" }, { t: '"B.Tech CSE (2022–2026) • CGPA 8.09"', c: "text-emerald-400" }, { t: ",", c: "text-slate-400" }] },
      { tokens: [{ t: "  location: ", c: "text-slate-400" }, { t: '"Gorakhpur, India"', c: "text-emerald-400" }, { t: ",", c: "text-slate-400" }] },
      { tokens: [{ t: "  availableForWork: ", c: "text-slate-400" }, { t: "true", c: "text-amber-300" }] },
      { tokens: [{ t: "};", c: "text-slate-300" }] }
    ],
    output: [
      { badge: "PASS", badgeClass: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30", text: "Role Match: MERN Stack • Frontend • Full-Stack Web Development" },
      { badge: "PASS", badgeClass: "bg-sky-500/15 text-sky-300 border-sky-500/30", text: "Degree Verified: B.Tech CSE Graduate (8.09 / 10.0 CGPA, AKTU)" },
      { badge: "OPEN", badgeClass: "bg-violet-500/15 text-violet-300 border-violet-500/30", text: "Availability: Immediate Joining • Remote & Relocation Ready" }
    ]
  },
  {
    id: "stack",
    filename: "stack.json",
    runLabel: "Audit Stack",
    command: "$ npm run audit:tech-stack",
    raw: `{
  "frontend": ["React.js", "JavaScript ES6+", "HTML5", "CSS3", "Bootstrap"],
  "backend": ["Node.js", "Express.js", "REST APIs"],
  "databases": ["MongoDB", "MySQL"],
  "languages": ["Python", "JavaScript"],
  "tools": ["Git", "GitHub", "Postman"]
}`,
    lines: [
      { tokens: [{ t: "{", c: "text-slate-300" }] },
      { tokens: [{ t: '  "frontend"', c: "text-sky-300" }, { t: ": ", c: "text-slate-400" }, { t: '["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap"]', c: "text-emerald-400" }, { t: ",", c: "text-slate-400" }] },
      { tokens: [{ t: '  "backend"', c: "text-sky-300" }, { t: ": ", c: "text-slate-400" }, { t: '["Node.js", "Express.js", "REST APIs"]', c: "text-emerald-400" }, { t: ",", c: "text-slate-400" }] },
      { tokens: [{ t: '  "databases"', c: "text-sky-300" }, { t: ": ", c: "text-slate-400" }, { t: '["MongoDB", "MySQL"]', c: "text-emerald-400" }, { t: ",", c: "text-slate-400" }] },
      { tokens: [{ t: '  "languages"', c: "text-sky-300" }, { t: ": ", c: "text-slate-400" }, { t: '["Python", "JavaScript"]', c: "text-emerald-400" }, { t: ",", c: "text-slate-400" }] },
      { tokens: [{ t: '  "tools"', c: "text-sky-300" }, { t: ": ", c: "text-slate-400" }, { t: '["Git", "GitHub", "Postman"]', c: "text-emerald-400" }] },
      { tokens: [{ t: "}", c: "text-slate-300" }] }
    ],
    output: [
      { badge: "UI", badgeClass: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30", text: "Frontend Strength: React.js (88%) • HTML/CSS (92%) • Responsive UI" },
      { badge: "API", badgeClass: "bg-violet-500/15 text-violet-300 border-violet-500/30", text: "Backend & Auth: Node.js + Express REST APIs, JWT & Role Routing" },
      { badge: "DATA", badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30", text: "Data & Core: MongoDB (80%), MySQL (78%), Python (82%) • 15 Tools Active" }
    ]
  },
  {
    id: "experience",
    filename: "experience.log",
    runLabel: "Replay Log",
    command: "$ git log --career --highlights",
    raw: `[2025] Techpile Technology Pvt. Ltd., Lucknow — MERN Stack Intern
  • Built responsive React & Node web apps
  • Optimized Express REST APIs + MongoDB & MySQL
[2025] Samsung Innovation Campus — Coding & Programming Certified
[2025] Live Projects — Quirex (Real Estate) & NewsTrack (News Portal)`,
    lines: [
      { tokens: [{ t: "[2025] ", c: "text-cyan-400" }, { t: "Techpile Technology, Lucknow — MERN Stack Intern", c: "text-slate-200" }] },
      { tokens: [{ t: "  ✓ ", c: "text-emerald-400" }, { t: "Built responsive React.js & Node.js applications", c: "text-slate-400" }] },
      { tokens: [{ t: "  ✓ ", c: "text-emerald-400" }, { t: "Designed Express REST APIs with MongoDB & MySQL", c: "text-slate-400" }] },
      { tokens: [{ t: "[2025] ", c: "text-cyan-400" }, { t: "Samsung Innovation Campus — Coding Certified", c: "text-slate-200" }] },
      { tokens: [{ t: "[2025] ", c: "text-cyan-400" }, { t: "Deployed Quirex & NewsTrack MERN Platforms", c: "text-slate-200" }] }
    ],
    output: [
      { badge: "a2025c1", badgeClass: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 font-mono", text: "HEAD -> Shipped Quirex (Real Estate) & NewsTrack (News Portal) live on Vercel" },
      { badge: "b2025f4", badgeClass: "bg-sky-500/15 text-sky-300 border-sky-500/30 font-mono", text: "Internship: Built full-stack features & optimized REST APIs @ Techpile" },
      { badge: "c2025s9", badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30 font-mono", text: "Credential: Samsung Innovation Campus Coding & Programming Certification" }
    ]
  }
];

export default function DeveloperConsole({ onNotify }) {
  const [activeId, setActiveId] = useState("profile");
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(true);

  const currentTab = TABS.find((t) => t.id === activeId) || TABS[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentTab.raw);
    setCopied(true);
    onNotify?.(`Copied ${currentTab.filename}!`);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mt-10 rounded-2xl overflow-hidden border border-slate-700/60 bg-[#0b1220] shadow-2xl text-left"
    >
      {/* IDE Window Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#111a2e] border-b border-slate-700/60">
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-3 h-3 rounded-full bg-rose-500/85" />
            <span className="w-3 h-3 rounded-full bg-amber-400/85" />
            <span className="w-3 h-3 rounded-full bg-emerald-400/85" />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto">
            {TABS.map((tab) => {
              const active = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveId(tab.id)}
                  className={`px-3 py-1 rounded-lg font-mono text-[11px] sm:text-xs transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-primary/20 text-sky-300 border border-primary/40 font-semibold"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 border border-transparent"
                  }`}
                >
                  {tab.filename}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-medium border border-slate-700 transition-colors cursor-pointer"
          >
            {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>

          <button
            onClick={() => setShowOutput((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary hover:bg-primary-light text-white text-[11px] font-semibold shadow-sm shadow-primary/25 transition-colors cursor-pointer"
          >
            <Play size={11} className="fill-current" />
            <span>{showOutput ? "Hide Output" : currentTab.runLabel}</span>
          </button>
        </div>
      </div>

      {/* Code Lines */}
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto">
        {currentTab.lines.map((line, idx) => (
          <div key={`${currentTab.id}-${idx}`} className="flex items-start gap-4">
            <span className="select-none text-slate-600 w-5 text-right shrink-0">
              {idx + 1}
            </span>
            <span className="whitespace-pre">
              {line.tokens.map((tok, tIdx) => (
                <span key={tIdx} className={tok.c}>
                  {tok.t}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>

      {/* Dynamic Per-Tab Terminal Output */}
      <AnimatePresence mode="wait">
        {showOutput && (
          <motion.div
            key={currentTab.id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-slate-700/60 bg-[#070c17]"
          >
            <div className="p-4 sm:p-5 font-mono text-xs space-y-2.5 text-slate-300">
              <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                <Terminal size={13} />
                <span>{currentTab.command}</span>
              </div>

              <div className="space-y-2 pt-1">
                {currentTab.output.map((row, idx) => (
                  <motion.div
                    key={`${currentTab.id}-out-${idx}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.08 }}
                    className="flex flex-col sm:flex-row sm:items-center gap-2"
                  >
                    <span
                      className={`inline-flex items-center justify-center px-2 py-0.5 rounded border text-[10px] font-bold tracking-wider w-fit shrink-0 ${row.badgeClass}`}
                    >
                      {row.badge}
                    </span>
                    <span className="text-slate-300 leading-relaxed">{row.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
