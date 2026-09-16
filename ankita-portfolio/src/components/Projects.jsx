import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";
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

function ExpressIcon() {
  return (
    <span className="text-[10px] font-black text-gray-500 uppercase tracking-tighter">ex</span>
  );
}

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

function NodeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-green-600 fill-current">
      <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2zm6.3 14.2l-6.3 3.6-6.3-3.6V8.8l6.3-3.6 6.3 3.6v7.4z" />
    </svg>
  );
}

export default function Projects() {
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
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-wider block mb-2">Featured Projects</span>
          <h2 className="text-3xl font-extrabold text-text-100 tracking-tight mb-4">
            Real-world websites I've designed and built
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-10"
        >
          {gm.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-surface-500/10 flex flex-col justify-between"
            >
              {/* Card Header Row */}
              <div className="flex items-center justify-between mb-6">
                {/* Tech Icons badges */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                    <MongoIcon />
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-gray-500/10 flex items-center justify-center border border-gray-500/20">
                    <ExpressIcon />
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                    <ReactIcon />
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-green-500/10 flex items-center justify-center border border-green-500/20">
                    <NodeIcon />
                  </div>
                </div>

                {/* Featured Badge */}
                {project.featured && (
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-amber/20 bg-amber/5 text-amber text-xs font-semibold">
                    <Star size={12} className="fill-current" />
                    <span>Featured</span>
                  </div>
                )}
              </div>

              {/* Title & Description */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-text-100 mb-3">
                  {project.title}
                </h3>
                <p className="text-text-400 text-sm leading-relaxed max-w-4xl">
                  {project.description}
                </p>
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

                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-text-400 hover:text-text-200 text-xs font-semibold ml-2 transition-colors"
                  >
                    Details →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
