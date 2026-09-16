import React from "react";
import { FileText, Download } from "lucide-react";
import { motion } from "framer-motion";
import { pm } from "../portfolioData";

export default function Resumes() {
  const resumeVersions = [
    {
      id: 1,
      roleName: "MERN Stack & Python Developer",
      fileUrl: "/Ankita_Singh_Resume.pdf?v=1",
      updatedDate: "July 2026"
    }
  ];

  return (
    <section id="resumes" className="py-20 border-t border-surface-600/10">
      <div className="max-w-4xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-wider block mb-2">My Resume</span>
          <h2 className="text-3xl font-extrabold text-text-100 tracking-tight mb-4">
            Download My Resume
          </h2>
          <p className="text-text-400 text-sm">
            Select the resume version tailored to the specific role you are hiring for.
          </p>
        </div>

        <div className="flex justify-center">
          {resumeVersions.map((res, idx) => (
            <motion.div
              key={res.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl border-surface-500/20 max-w-sm w-full text-center flex flex-col items-center"
            >
              <div className="p-4 rounded-full bg-primary/10 text-primary mb-4 flex-shrink-0">
                <FileText size={36} />
              </div>
              <div className="flex-1 mb-6">
                <h3 className="text-base font-bold text-text-100 mb-1 leading-snug">
                  {res.roleName}
                </h3>
                <p className="text-[10px] text-text-500 font-mono">
                  Updated: {res.updatedDate}
                </p>
              </div>
              <a
                href={res.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Ankita_Singh_Resume.pdf"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary hover:bg-primary-light text-white text-xs font-semibold rounded-xl transition-all duration-200 shadow-md shadow-primary/15"
              >
                <Download size={14} />
                Download CV
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
