import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";
import { mm } from "../portfolioData";

export default function Education() {
  return (
    <section id="education" className="py-20 border-t border-surface-600/10">
      <div className="max-w-4xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-wider block mb-2">Education Background</span>
          <h2 className="text-3xl font-extrabold text-text-100 tracking-tight mb-4">
            Academic Credentials
          </h2>
          <p className="text-text-400 text-sm">
            My educational background and graduation timelines.
          </p>
        </div>

        <div className="relative border-l border-surface-500/20 ml-4 md:ml-10 space-y-10">
          {mm.map((edu, idx) => (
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
                <GraduationCap size={16} />
              </div>

              {/* Card */}
              <div className="glass-card p-6 rounded-2xl border-surface-500/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-text-100">{edu.degree}</h3>
                    <p className="text-text-300 text-sm mt-1">{edu.institution}</p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold self-start sm:self-center">
                    <Calendar size={12} />
                    <span>{edu.duration}</span>
                  </div>
                </div>

                <p className="text-text-400 text-sm leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
