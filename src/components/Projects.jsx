import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Star, X, Check, Globe, Copy } from "lucide-react";
import { Github } from "./Icons";
import { gm } from "../portfolioData";

// Inline Tech Brand SVGs for the top-left badges
function MongoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-600 fill-current">
      <path d="M12 .002C11.666.002 8 4.254 8 9c0 4.195 2.5 7.195 4 9v4.5a.5.5 0 0 0 .8.4l3-2.5a.5.5 0 0 0 .2-.4v-2c1.5-1.805 4-4.805 4-9 0-4.746-3.666-8.998-4-8.998z" />
    </svg>
  );
}

// Inline Express Badge
function ExpressIcon() {
  return (
    <span className="text-[10px] font-black text-gray-500 uppercase tracking-tighter">ex</span>
  );
}

// Inline React Badge
function ReactIcon() {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-5 h-5 text-cyan-400 fill-none stroke-current" strokeWidth="1">
      <circle r="2.05" fill="currentColor"/>
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
  );
}

// Inline Node Badge
function NodeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-600 fill-current">
      <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2zm6.3 14.2l-6.3 3.6-6.3-3.6V8.8l6.3-3.6 6.3 3.6v7.4z" />
    </svg>
  );
}

export default function Projects({ onNotify }) {
  const [activeProject, setActiveProject] = useState(null);
  const [selectedTech, setSelectedTech] = useState("All");

  const techFilters = useMemo(() => {
    const allTech = new Set();
    gm.forEach((p) => p.tech.forEach((t) => allTech.add(t)));
    return ["All", ...Array.from(allTech)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedTech === "All") return gm;
    return gm.filter((p) => p.tech.includes(selectedTech));
  }, [selectedTech]);

  const copyLiveLink = (link, title) => {
    navigator.clipboard.writeText(link);
    onNotify?.(`Copied ${title} live link!`);
  };

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="projects" className="py-20 border-t border-surface-600/10">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="section-eyebrow mb-3">Featured Projects</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-100 tracking-tight mb-3">
            Real-world websites I've designed and built
          </h2>
          <p className="text-text-400 text-sm">
            Production-ready full-stack web applications featuring authentication, role-based access, and responsive UI.
          </p>
        </div>

        {/* Interactive Tech Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {techFilters.map((tech) => {
            const active = selectedTech === tech;
            return (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                    : "glass border-surface-500/20 text-text-300 hover:text-primary hover:border-primary/40"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-10"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-surface-500/10 flex flex-col justify-between"
            >
              {/* Card Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                {/* Tech Icons badges */}
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20" title="MongoDB">
                    <MongoIcon />
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-gray-500/10 flex items-center justify-center border border-gray-500/20" title="Express.js">
                    <ExpressIcon />
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20" title="React.js">
                    <ReactIcon />
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-green-500/10 flex items-center justify-center border border-green-500/20" title="Node.js">
                    <NodeIcon />
                  </div>
                </div>

                {/* Metadata Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  {project.category && (
                    <span className="px-3 py-1 rounded-full border border-primary/25 bg-primary/5 text-primary text-xs font-semibold">
                      {project.category}
                    </span>
                  )}
                  {project.year && (
                    <span className="px-3 py-1 rounded-full border border-surface-500/20 bg-surface-700/40 text-text-300 text-xs font-mono font-semibold">
                      {project.year}
                    </span>
                  )}
                  {project.featured && (
                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-amber/25 bg-amber/5 text-amber text-xs font-semibold">
                      <Star size={12} className="fill-current" />
                      <span>Featured</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Stylized Browser Mockup Bar */}
              {project.previewLabel && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-6 rounded-2xl border border-surface-500/20 bg-surface-800/60 overflow-hidden block group hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center justify-between px-4 py-2.5 border-b border-surface-500/15 bg-surface-700/30">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface-900/60 border border-surface-500/15 text-[11px] font-mono text-text-400 group-hover:text-primary transition-colors max-w-[75%] truncate">
                      <Globe size={11} className="text-emerald-400 shrink-0" />
                      <span className="truncate">{project.previewLabel}</span>
                    </div>
                    <ExternalLink size={13} className="text-text-400 group-hover:text-primary transition-colors shrink-0" />
                  </div>
                  {project.subtitle && (
                    <div className="px-4 py-3 flex items-center justify-between gap-3 bg-gradient-to-r from-primary/5 via-transparent to-cyan-500/5">
                      <span className="text-xs font-semibold text-text-200">{project.subtitle}</span>
                      <span className="text-[11px] font-semibold text-primary shrink-0">Open Live Site ↗</span>
                    </div>
                  )}
                </a>
              )}

              {/* Title & Description */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-text-100 mb-2.5">
                  {project.title}
                </h3>
                <p className="text-text-400 text-sm leading-relaxed max-w-4xl mb-4">
                  {project.description}
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2">
                  {project.features.slice(0, 4).map((feature, idx) => {
                    const [heading, detail] = feature.split(": ");
                    return (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-text-300 bg-surface-700/25 border border-surface-500/10 rounded-xl px-3 py-2.5"
                      >
                        <Check size={14} className="text-primary mt-0.5 flex-shrink-0" />
                        <span>
                          {detail ? (
                            <>
                              <strong className="text-text-100">{heading}:</strong> {detail}
                            </>
                          ) : (
                            feature
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Actions & Tech tags row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-surface-600/10">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20 text-primary text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold shadow-md shadow-primary/20 hover:bg-primary-light transition-all duration-200"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-700/50 hover:bg-surface-600 text-text-100 text-xs font-bold border border-surface-500/10 transition-all duration-200"
                  >
                    <Github size={14} /> Code
                  </a>

                  {project.liveLink && (
                    <button
                      onClick={() => copyLiveLink(project.liveLink, project.title)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass border-surface-500/20 text-text-300 hover:text-primary hover:border-primary/40 text-xs font-bold transition-all duration-200 cursor-pointer"
                      title="Copy Live Demo URL"
                    >
                      <Copy size={13} /> Copy Link
                    </button>
                  )}

                  <button
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass border-surface-500/20 text-text-200 hover:text-primary hover:border-primary/40 text-xs font-bold transition-all duration-200 cursor-pointer"
                  >
                    View Details →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {activeProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="bg-surface-800 border border-surface-700/50 max-w-2xl w-full rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-surface-700/50 hover:bg-surface-600 text-text-300 hover:text-text-100 border border-surface-500/10 transition-all duration-200 cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Header */}
              <div className="mb-6 pr-8">
                <span className="text-primary font-bold text-xs uppercase tracking-wider block mb-2">Project Details</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-text-100 tracking-tight">
                  {activeProject.title}
                </h3>
              </div>

              {/* Content (Scrollable) */}
              <div className="space-y-6 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2 mb-8">
                <div>
                  <h4 className="text-xs font-bold text-text-500 uppercase tracking-wider mb-2">Overview</h4>
                  <p className="text-text-300 text-sm leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-text-500 uppercase tracking-wider mb-3">Key Features & Functionality</h4>
                  <ul className="space-y-2.5">
                    {activeProject.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-text-300 text-sm">
                        <span className="mt-0.5 text-primary flex-shrink-0">
                          <Check size={16} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-text-500 uppercase tracking-wider mb-3">Tech Stack Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 rounded-full bg-primary/5 border border-primary/20 text-primary text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer / Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-surface-600/10">
                {activeProject.liveLink && (
                  <a
                    href={activeProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold shadow-md shadow-primary/20 hover:bg-primary-light transition-all duration-200"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}

                <a
                  href={activeProject.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-700/50 hover:bg-surface-600 text-text-100 text-xs font-bold border border-surface-500/10 transition-all duration-200"
                >
                  <Github size={14} /> Code
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
