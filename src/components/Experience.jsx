import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, Building2 } from "lucide-react";
import { _m } from "../portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-20 border-t border-surface-600/10">
      <div className="max-w-4xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-wider block mb-2">Professional Experience</span>
          <h2 className="text-3xl font-extrabold text-text-100 tracking-tight mb-4">
            Internships & Roles
          </h2>
          <p className="text-text-400 text-sm">
            My practical industrial training and developer experience.
          </p>
        </div>

        <div className="relative border-l border-surface-500/20 ml-4 md:ml-10 space-y-12">
          {_m.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Dot Icon */}
              <div className="absolute -left-[17px] top-1 bg-surface-900 border-2 border-primary text-primary p-1.5 rounded-full z-10">
                <Briefcase size={16} />
              </div>

              {/* Card */}
              <div className="glass-card p-6 sm:p-8 rounded-2xl border-surface-500/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-text-100">{exp.role}</h3>
                    <div className="flex items-center gap-1.5 text-text-300 text-sm mt-1">
                      <Building2 size={14} className="text-primary" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold self-start sm:self-center">
                    <Calendar size={12} />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                <p className="text-text-300 text-sm mb-6 leading-relaxed">
                  {exp.description}
                </p>

                {/* Highlights list */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-text-200 uppercase tracking-wider">Key Contributions:</h4>
                  <ul className="list-disc pl-5 text-sm text-text-400 space-y-1.5">
                    {exp.highlights.map((hl, itemIdx) => (
                      <li key={itemIdx}>{hl}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
