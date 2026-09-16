import React from "react";
import { motion } from "framer-motion";
import { Code2, Server, Database, Wrench, Languages } from "lucide-react";
import { hm } from "../portfolioData";

export default function Skills() {
  // Categorize skills
  const categories = [
    { id: "frontend", name: "Frontend Development", icon: <Code2 size={18} />, color: "text-primary" },
    { id: "backend", name: "Backend Development", icon: <Server size={18} />, color: "text-violet" },
    { id: "database", name: "Database Systems", icon: <Database size={18} />, color: "text-emerald-400" },
    { id: "languages", name: "Programming Languages", icon: <Languages size={18} />, color: "text-amber" },
    { id: "tools", name: "Tools & Architectures", icon: <Wrench size={18} />, color: "text-cyan-400" }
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
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-wider block mb-2">Technical Skills</span>
          <h2 className="text-3xl font-extrabold text-text-100 tracking-tight mb-4">
            My Professional Stack & Technologies
          </h2>
          <p className="text-text-400 text-sm">
            A comprehensive overview of my coding skills, databases, systems, and workflow resources.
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
                  <div className="flex items-center gap-2.5 mb-6">
                    <div className={`p-2 rounded-lg bg-surface-700/50 ${cat.color}`}>
                      {cat.icon}
                    </div>
                    <h3 className="font-bold text-text-100 text-base">{cat.name}</h3>
                  </div>

                  <div className="space-y-4">
                    {catSkills.map((skill) => (
                      <div key={skill.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-text-200">{skill.name}</span>
                          <span className="text-text-400">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-surface-700/50 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                            className="h-full bg-primary rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
