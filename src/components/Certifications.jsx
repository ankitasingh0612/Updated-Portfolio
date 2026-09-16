import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

export default function Certifications() {
  const certs = [
    {
      title: "Coding & Programming Certification",
      issuer: "Samsung Innovation Campus",
      period: "2025",
      type: "Official Coursework",
      color: "border-primary/30 text-primary bg-primary/5",
      icon: <Sparkles className="text-primary" size={24} />,
      highlights: [
        "Core Programming & Problem Solving Principles",
        "Data Structures, Algorithms & Logic Building",
        "Practical Hands-on Technical Assessments"
      ]
    },
    {
      title: "MERN Stack Developer Internship Certificate",
      issuer: "Techpile Technology Pvt. Ltd., Lucknow",
      period: "2025",
      type: "Industrial Internship",
      color: "border-emerald-500/30 text-emerald-400 bg-emerald-500/5",
      icon: <Award className="text-emerald-400" size={24} />,
      highlights: [
        "Full-Stack Web App Development (React & Node)",
        "REST API Architecture with Express & MongoDB",
        "Relational Database Integration & Queries (MySQL)"
      ]
    },
    {
      title: "Networking Fundamentals Certificate",
      issuer: "Internal Event / Technical Workshop",
      period: "2025",
      type: "Technical Workshop",
      color: "border-violet/30 text-violet bg-violet/5",
      icon: <ShieldCheck className="text-violet" size={24} />,
      highlights: [
        "IP Addressing, Subnetting & Network Topologies",
        "TCP/IP Suite, OSI Layer Architecture & Routing",
        "Network Configuration & Data Packet Security"
      ]
    }
  ];

  return (
    <section id="certifications" className="py-20 border-t border-surface-600/10 bg-surface-800/10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-wider block mb-2 font-mono">
            Verified Credentials
          </span>
          <h2 className="text-3xl font-extrabold text-text-100 tracking-tight mb-4">
            Certifications & Training
          </h2>
          <p className="text-text-400 text-sm">
            Recognized certifications, industrial internships, and specialized technical workshops.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 sm:p-7 rounded-3xl border border-surface-500/20 flex flex-col justify-between hover:border-primary/40 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-2xl bg-surface-700/50 group-hover:scale-105 transition-transform duration-300">
                    {cert.icon}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${cert.color}`}>
                    {cert.period}
                  </span>
                </div>

                <span className="text-[11px] font-semibold text-text-500 uppercase tracking-wider block mb-1">
                  {cert.type}
                </span>
                <h3 className="text-lg font-bold text-text-100 mb-2 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs font-semibold text-primary mb-5">
                  {cert.issuer}
                </p>

                <ul className="space-y-2 pt-4 border-t border-surface-600/10">
                  {cert.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-text-300 text-xs leading-relaxed">
                      <CheckCircle2 size={14} className="text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
