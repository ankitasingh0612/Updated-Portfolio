import React from "react";
import { motion } from "framer-motion";
import { User, MapPin, Mail, Phone, ChevronRight } from "lucide-react";
import { pm, bm } from "../portfolioData";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const quickFacts = [
    { label: "Role", value: "Full Stack & Python Developer" },
    { label: "Location", value: pm.location },
    { label: "Email", value: pm.email, isLink: true, href: `mailto:${pm.email}` },
    { label: "Phone", value: pm.phone, isLink: true, href: `tel:${pm.phone}` }
  ];

  const strengths = [
    "Quick learner with strong problem-solving skills.",
    "Proficient in modern Web Development and Python scripting.",
    "Highly adaptable to new technologies, workflows, and environments."
  ];

  return (
    <section id="about" className="py-20 border-t border-surface-600/10">
      <div className="max-w-6xl mx-auto px-5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Header & Bio Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div variants={itemVariants}>
              <span className="text-primary font-bold text-xs uppercase tracking-wider block mb-2">About Me</span>
              <h2 className="text-3xl font-extrabold text-text-100 tracking-tight">
                Computer Science Graduate with Hands-on MERN & Python Experience
              </h2>
            </motion.div>
            
            <motion.p variants={itemVariants} className="text-text-4xl text-text-300 leading-relaxed">
              I am a passionate software engineering student specializing in full-stack web architectures. With a strong theoretical background from my B.Tech studies and direct hands-on project creation, I specialize in engineering clean, modular frontends with React, scalable backends with Node/Express, and robust data integration using SQL and NoSQL databases.
            </motion.p>
            
            <motion.div variants={itemVariants} className="space-y-3">
              <h3 className="text-lg font-bold text-text-100">Key Strengths</h3>
              <ul className="space-y-2.5">
                {strengths.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-text-300 text-sm">
                    <span className="mt-1 flex-shrink-0 text-primary">
                      <ChevronRight size={16} />
                    </span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Quick Facts Column (Glass Card) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-2xl border-surface-500/20"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-surface-600/10">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <User size={20} />
              </div>
              <h3 className="text-lg font-bold text-text-100">Contact & Quick Facts</h3>
            </div>

            <div className="space-y-5">
              {quickFacts.map((fact, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="text-xs text-text-500 uppercase tracking-wider">{fact.label}</span>
                  <div>
                    {fact.isLink ? (
                      <a
                        href={fact.href}
                        className="text-sm font-semibold text-text-200 hover:text-primary transition-colors underline underline-offset-4 decoration-surface-500/50"
                      >
                        {fact.value}
                      </a>
                    ) : (
                      <span className="text-sm font-semibold text-text-200">{fact.value}</span>
                    )}
                  </div>
                </div>
              ))}

              <div className="pt-4 flex items-center gap-3">
                <MapPin className="text-primary" size={18} />
                <span className="text-xs text-text-400">Open to relocations and remote frameworks.</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
