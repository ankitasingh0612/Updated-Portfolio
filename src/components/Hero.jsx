import { motion } from "framer-motion";
import { Mail, FileText, ArrowRight } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { pm, bm } from "../portfolioData";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden dot-grid"
    >
      {/* Visual Mesh Backgrounds */}
      <div className="bg-mesh" />
      <div className="noise-overlay" />

      <div className="max-w-4xl mx-auto px-5 text-center relative z-10">
        {/* Active Availability Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          Available for Opportunities
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight leading-none text-text-100 mb-6"
        >
          Hi, I am <span className="gradient-text-hero font-black">{pm.name}</span>
        </motion.h1>

        {/* Rotating Roles / Subtitles */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg sm:text-xl font-medium text-text-300 max-w-2xl mx-auto mb-8 min-h-12"
        >
          {pm.titles.join("  •  ")}
        </motion.p>

        {/* Key Metrics Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl mx-auto mb-10"
        >
          <span className="px-3.5 py-1.5 rounded-xl glass border-primary/20 text-xs font-semibold text-text-200 flex items-center gap-1.5">
            🎓 <strong className="text-primary">8.09 / 10</strong> CGPA
          </span>
          <span className="px-3.5 py-1.5 rounded-xl glass border-violet/20 text-xs font-semibold text-text-200 flex items-center gap-1.5">
            💻 <strong className="text-violet">MERN & Python</strong> Stack
          </span>
          <span className="px-3.5 py-1.5 rounded-xl glass border-emerald-400/20 text-xs font-semibold text-text-200 flex items-center gap-1.5">
            🚀 <strong className="text-emerald-400">2+ Full-Stack</strong> Apps
          </span>
          <span className="px-3.5 py-1.5 rounded-xl glass border-amber/20 text-xs font-semibold text-text-200 flex items-center gap-1.5">
            📜 <strong className="text-amber font-mono">Samsung</strong> Certified
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary-light transition-all duration-200 shadow-lg shadow-primary/20 active:scale-[0.98] cursor-pointer"
          >
            Explore Projects <ArrowRight size={16} />
          </a>

          <a
            href="#resumes"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#resumes")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl glass border-primary/20 text-primary font-bold hover:bg-primary/5 transition-all duration-200 active:scale-[0.98] cursor-pointer"
          >
            View CV <FileText size={16} />
          </a>
          
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl glass border-surface-500/20 text-text-100 font-bold hover:bg-surface-600/50 transition-all duration-200 active:scale-[0.98] cursor-pointer"
          >
            Get In Touch
          </a>
        </motion.div>

        {/* Quick Social Contacts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-5 text-text-400"
        >
          <a
            href={bm.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-100 transition-colors p-2.5 rounded-lg border border-surface-500/10 hover:border-primary/40 hover:bg-primary/5"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href={bm.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-100 transition-colors p-2.5 rounded-lg border border-surface-500/10 hover:border-primary/40 hover:bg-primary/5"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={`mailto:${bm.email}`}
            className="hover:text-text-100 transition-colors p-2.5 rounded-lg border border-surface-500/10 hover:border-primary/40 hover:bg-primary/5"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
