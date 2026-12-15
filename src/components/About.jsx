import React from "react";
import { motion } from "framer-motion";
import { MapPin, CheckCircle2 } from "lucide-react";
import { pm } from "../portfolioData";
import ankitaProfile from "../assets/ankita-avatar.png";
import DeveloperConsole from "./DeveloperConsole";

export default function About({ onNotify }) {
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
    { label: "Role", value: "MERN Stack & Frontend Developer" },
    { label: "Degree", value: "B.Tech CSE (8.09 / 10 CGPA)" },
    { label: "Location", value: pm.location },
    { label: "Email", value: pm.email, isLink: true, href: `mailto:${pm.email}` },
    { label: "Phone", value: pm.phone, isLink: true, href: `tel:${pm.phone}` }
  ];

  const strengths = [
    "Quick learner with strong problem-solving skills.",
    "Good knowledge of Web Development and Python.",
    "Adaptable to new technologies and team environments."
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
              <span className="section-eyebrow mb-3">About Me</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-text-100 tracking-tight leading-tight">
                Computer Science Graduate with Hands-on MERN & Python Experience
              </h2>
            </motion.div>

            <motion.p variants={itemVariants} className="text-sm sm:text-base text-text-300 leading-relaxed">
              I am a passionate Computer Science Engineering graduate specializing in full-stack web architectures. Backed by a strong academic foundation from my B.Tech studies and hands-on project development, I focus on engineering clean, modular frontends with React, scalable backends with Node.js and Express, and reliable data layers using MongoDB and MySQL.
            </motion.p>

            <motion.div variants={itemVariants} className="space-y-3 pt-1">
              <h3 className="text-sm font-bold text-text-100 uppercase tracking-wider">Key Strengths</h3>
              <ul className="space-y-2.5">
                {strengths.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-text-300 text-sm">
                    <span className="mt-0.5 flex-shrink-0 text-primary">
                      <CheckCircle2 size={16} />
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
            <div className="flex items-center gap-4 mb-6 pb-5 border-b border-surface-600/10">
              <div className="w-20 h-20 rounded-2xl p-[2px] bg-gradient-to-tr from-primary to-cyan-400 shrink-0 shadow-md shadow-primary/15">
                <img
                  src={ankitaProfile}
                  alt={pm.name}
                  className="w-full h-full rounded-[14px] object-cover object-center bg-surface-800"
                />
              </div>
              <div>
                <h3 className="text-base font-bold text-text-100">{pm.name}</h3>
                <p className="text-xs text-primary font-semibold">Profile & Quick Facts</p>
              </div>
            </div>

            <div className="space-y-4">
              {quickFacts.map((fact, idx) => (
                <div key={idx} className="flex flex-col gap-0.5 pb-3 border-b border-surface-600/10 last:border-b-0 last:pb-0">
                  <span className="text-[11px] font-semibold text-text-500 uppercase tracking-wider">{fact.label}</span>
                  <div>
                    {fact.isLink ? (
                      <a
                        href={fact.href}
                        className="text-sm font-semibold text-text-100 hover:text-primary transition-colors underline underline-offset-4 decoration-surface-500/50 break-all"
                      >
                        {fact.value}
                      </a>
                    ) : (
                      <span className="text-sm font-semibold text-text-100">{fact.value}</span>
                    )}
                  </div>
                </div>
              ))}

              <div className="pt-2 flex items-center gap-2.5 text-text-400">
                <MapPin className="text-primary flex-shrink-0" size={16} />
                <span className="text-xs">Open to full-time roles, relocation, and remote work.</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <DeveloperConsole onNotify={onNotify} />
      </div>
    </section>
  );
}
