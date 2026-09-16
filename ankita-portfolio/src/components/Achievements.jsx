import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2, Trophy, Network } from "lucide-react";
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
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-wider block mb-2">My Milestones</span>
          <h2 className="text-3xl font-extrabold text-text-100 tracking-tight mb-4">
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
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2.5 rounded-xl ${getBadgeColor(ach.title)}`}>
                    {getIcon(ach.title)}
                  </div>
                  <span className="text-xs font-semibold text-text-400">{ach.year}</span>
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
