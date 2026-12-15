import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, FileText, ArrowRight, ChevronDown, GraduationCap, Code2, Rocket, Award, Terminal, Sparkles } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { pm, bm } from "../portfolioData";
import ankitaProfile from "../assets/ankita-avatar.png";

const FOCUS_PHRASES = [
  "Full-Stack MERN Applications",
  "Responsive React.js Interfaces",
  "RESTful Node & Express APIs",
  "Clean Web & Python Solutions"
];

export default function Hero({ onOpenQuickView }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = FOCUS_PHRASES[phraseIndex];

    const delay = isDeleting
      ? 35
      : typedText === currentPhrase
      ? 1600
      : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentPhrase) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % FOCUS_PHRASES.length);
      } else {
        const nextLen = typedText.length + (isDeleting ? -1 : 1);
        setTypedText(currentPhrase.slice(0, nextLen));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden dot-grid"
    >
      {/* Visual Mesh Backgrounds */}
      <div className="bg-mesh" />
      <div className="noise-overlay" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[320px] rounded-full bg-primary/10 blur-[110px]"
      />

      <div className="max-w-4xl mx-auto px-5 text-center relative z-10">
        {/* Profile Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-28 h-28 sm:w-32 sm:h-32 mx-auto mb-5 rounded-full p-[3px] bg-gradient-to-tr from-primary via-cyan-400 to-violet shadow-xl shadow-primary/20"
        >
          <img
            src={ankitaProfile}
            alt="Ankita Singh"
            className="w-full h-full rounded-full object-cover object-center bg-surface-800"
          />
        </motion.div>

        {/* Active Availability Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-primary/25 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider mb-5"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          Available for Opportunities
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="text-4xl sm:text-5xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.08] text-text-100 mb-5"
        >
          Hi, I am <span className="gradient-text-hero font-black">{pm.name}</span>
        </motion.h1>

        {/* Roles / Subtitles */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="text-base sm:text-xl font-semibold text-text-200 max-w-2xl mx-auto mb-5 min-h-12 leading-relaxed"
        >
          {pm.titles.join("  •  ")}
        </motion.p>

        {/* Live Typing Focus Pill */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass border-surface-500/20 text-xs sm:text-sm font-mono text-text-300 mb-6 max-w-full"
        >
          <Terminal size={14} className="text-primary shrink-0" />
          <span className="text-text-400 shrink-0">Building:</span>
          <span className="text-primary font-semibold truncate">
            {typedText}
            <span className="inline-block w-[2px] h-4 bg-primary align-middle ml-0.5 animate-pulse" />
          </span>
        </motion.div>

        {/* Value Proposition */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className="text-sm sm:text-base text-text-400 max-w-xl mx-auto mb-8 leading-relaxed"
        >
          Engineering responsive React interfaces, clean RESTful APIs, and scalable full-stack web applications with MERN & Python.
        </motion.p>

        {/* Key Metrics Pills */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38 }}
          className="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl mx-auto mb-10"
        >
          <span className="px-3.5 py-2 rounded-xl glass border-primary/20 text-xs font-semibold text-text-200 inline-flex items-center gap-2">
            <GraduationCap size={14} className="text-primary" />
            <span><strong className="text-primary">8.09 / 10</strong> CGPA</span>
          </span>
          <span className="px-3.5 py-2 rounded-xl glass border-violet/20 text-xs font-semibold text-text-200 inline-flex items-center gap-2">
            <Code2 size={14} className="text-violet" />
            <span><strong className="text-violet">MERN & Python</strong> Stack</span>
          </span>
          <span className="px-3.5 py-2 rounded-xl glass border-emerald-400/20 text-xs font-semibold text-text-200 inline-flex items-center gap-2">
            <Rocket size={14} className="text-emerald-400" />
            <span><strong className="text-emerald-400">2+ Full-Stack</strong> Apps</span>
          </span>
          <span className="px-3.5 py-2 rounded-xl glass border-amber/20 text-xs font-semibold text-text-200 inline-flex items-center gap-2">
            <Award size={14} className="text-amber" />
            <span><strong className="text-amber font-mono">Samsung</strong> Certified</span>
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.44 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary-light transition-all duration-200 shadow-lg shadow-primary/25 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
          >
            Explore Projects <ArrowRight size={16} />
          </a>

          <a
            href="#resumes"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#resumes")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl glass border-primary/25 text-primary text-sm font-bold hover:bg-primary/10 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
          >
            View CV <FileText size={16} />
          </a>

          <button
            type="button"
            onClick={onOpenQuickView}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl glass border-violet/30 text-text-100 text-sm font-bold hover:border-violet/60 hover:bg-violet/10 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
          >
            <Sparkles size={15} className="text-violet" /> Quick Summary
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl glass border-surface-500/25 text-text-100 text-sm font-bold hover:bg-surface-600/40 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
          >
            Get In Touch
          </a>
        </motion.div>

        {/* Quick Social Contacts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.5 }}
          className="flex items-center justify-center gap-4 text-text-400"
        >
          <a
            href={bm.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-100 hover:-translate-y-0.5 transition-all p-2.5 rounded-xl glass border border-surface-500/15 hover:border-primary/40"
            aria-label="GitHub"
          >
            <Github size={19} />
          </a>
          <a
            href={bm.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-100 hover:-translate-y-0.5 transition-all p-2.5 rounded-xl glass border border-surface-500/15 hover:border-primary/40"
            aria-label="LinkedIn"
          >
            <Linkedin size={19} />
          </a>
          <a
            href={`mailto:${bm.email}`}
            className="hover:text-text-100 hover:-translate-y-0.5 transition-all p-2.5 rounded-xl glass border border-surface-500/15 hover:border-primary/40"
            aria-label="Email"
          >
            <Mail size={19} />
          </a>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
        aria-label="Scroll to About section"
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 text-text-400 hover:text-primary transition-colors animate-bounce"
      >
        <ChevronDown size={22} />
      </a>
    </section>
  );
}
