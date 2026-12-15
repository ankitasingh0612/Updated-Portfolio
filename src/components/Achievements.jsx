import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Trophy, Network } from "lucide-react";
import { vm } from "../portfolioData";

export default function Achievements() {
  const getIcon = (title) => {
    const lowTitle = title.toLowerCase();
    if (lowTitle.includes("network")) return <Network size={20} />;
    if (lowTitle.includes("contest") || lowTitle.includes("hackathon")) return <Trophy size={20} />;
    return <CheckCircle2 size={20} />;
  };

  const getBadgeColor = (title) => {
    const lowTitle = title.toLowerCase();
    if (lowTitle.includes("network")) return "text-primary bg-primary/10";
    if (lowTitle.includes("contest") || lowTitle.includes("hackathon")) return "text-amber bg-amber/10";
    return "text-violet bg-violet/10";
  };

  const getCategoryStyle = (category) => {
    switch (category) {
      case "Technical":
        return "text-primary bg-primary/10 border-primary/20";
      case "Competition":
        return "text-amber bg-amber/10 border-amber/20";
      case "Projects":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "Certification":
        return "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
      default:
        return "text-violet bg-violet/10 border-violet/20";
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="achievements" className="py-20 border-t border-surface-600/10 bg-surface-800/10 dot-grid">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-eyebrow mb-3">My Milestones</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-100 tracking-tight mb-3">
            Achievements & Activities
          </h2>
          <p className="text-text-400 text-sm">
            Workshops, extracurriculars, and personal milestones in my developer journey.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {vm.map((ach, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-card p-6 rounded-2xl border-surface-500/20 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4 gap-2">
                  <div className={`p-2.5 rounded-xl ${getBadgeColor(ach.title)}`}>
                    {getIcon(ach.title)}
                  </div>
                  <div className="flex items-center gap-2">
                    {ach.category && (
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getCategoryStyle(ach.category)}`}>
                        {ach.category}
                      </span>
                    )}
                    <span className="text-xs font-mono font-semibold text-text-400">{ach.year}</span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-text-100 mb-2">{ach.title}</h3>
                
                {ach.organizer && (
                  <p className="text-xs font-semibold text-primary mb-3 uppercase tracking-wider">
                    {ach.organizer}
                  </p>
                )}

                <p className="text-text-300 text-sm leading-relaxed">
                  {ach.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
