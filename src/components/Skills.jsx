import React from "react";
import { motion } from "framer-motion";
import { Code2, Server, Database, Wrench, Languages, Sparkles } from "lucide-react";
import { hm, softSkills } from "../portfolioData";

export default function Skills() {
  const categories = [
    {
      id: "frontend",
      name: "Frontend Development",
      icon: <Code2 size={18} />,
      iconClass: "text-primary bg-primary/10 border-primary/20",
      barClass: "from-primary to-cyan-400"
    },
    {
      id: "backend",
      name: "Backend Development",
      icon: <Server size={18} />,
      iconClass: "text-violet bg-violet/10 border-violet/20",
      barClass: "from-violet to-purple-400"
    },
    {
      id: "database",
      name: "Database Systems",
      icon: <Database size={18} />,
      iconClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      barClass: "from-emerald-500 to-teal-400"
    },
    {
      id: "languages",
      name: "Programming Languages",
      icon: <Languages size={18} />,
      iconClass: "text-amber bg-amber/10 border-amber/20",
      barClass: "from-amber to-orange-400"
    },
    {
      id: "tools",
      name: "Tools & Workflow",
      icon: <Wrench size={18} />,
      iconClass: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
      barClass: "from-cyan-500 to-blue-400"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-20 border-t border-surface-600/10 bg-surface-800/10 dot-grid">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-eyebrow mb-3">Technical Skills</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-100 tracking-tight mb-3">
            My Professional Stack & Technologies
          </h2>
          <p className="text-text-400 text-sm">
            A structured overview of my full-stack development toolkit, languages, databases, and engineering strengths.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((cat) => {
            const catSkills = hm.filter((skill) => skill.category === cat.id);
            if (catSkills.length === 0) return null;

            return (
              <motion.div
                key={cat.id}
                variants={cardVariants}
                className="glass-card p-6 rounded-2xl border-surface-500/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2.5 rounded-xl border ${cat.iconClass}`}>
                      {cat.icon}
                    </div>
                    <h3 className="font-bold text-text-100 text-base">{cat.name}</h3>
                  </div>

                  <div className="space-y-4">
                    {catSkills.map((skill) => (
                      <div key={skill.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-text-200">{skill.name}</span>
                          <span className="text-text-400 font-mono">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-surface-700/60 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
                            className={`h-full bg-gradient-to-r ${cat.barClass} rounded-full`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Balanced 6th Card: Core Competencies & Soft Skills */}
          <motion.div
            variants={cardVariants}
            className="glass-card p-6 rounded-2xl border-surface-500/20 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl border text-primary bg-primary/10 border-primary/20">
                  <Sparkles size={18} />
                </div>
                <h3 className="font-bold text-text-100 text-base">Core Strengths & Habits</h3>
              </div>

              <p className="text-xs text-text-400 leading-relaxed mb-5">
                Practical engineering habits and collaboration strengths applied across full-stack projects and team environments.
              </p>

              <div className="flex flex-wrap gap-2">
                {softSkills.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-xl bg-primary/5 border border-primary/20 text-text-200 text-xs font-semibold"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
