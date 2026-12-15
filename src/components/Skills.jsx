import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Server, Database, Wrench, Languages, Sparkles } from "lucide-react";
import { hm, softSkills } from "../portfolioData";

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");

  const categories = [
    {
      id: "frontend",
      short: "Frontend",
      name: "Frontend Development",
      icon: <Code2 size={18} />,
      iconClass: "text-primary bg-primary/10 border-primary/20",
      barClass: "from-primary to-cyan-400"
    },
    {
      id: "backend",
      short: "Backend",
      name: "Backend Development",
      icon: <Server size={18} />,
      iconClass: "text-violet bg-violet/10 border-violet/20",
      barClass: "from-violet to-purple-400"
    },
    {
      id: "database",
      short: "Database",
      name: "Database Systems",
      icon: <Database size={18} />,
      iconClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      barClass: "from-emerald-500 to-teal-400"
    },
    {
      id: "languages",
      short: "Languages",
      name: "Programming Languages",
      icon: <Languages size={18} />,
      iconClass: "text-amber bg-amber/10 border-amber/20",
      barClass: "from-amber to-orange-400"
    },
    {
      id: "tools",
      short: "Tools",
      name: "Tools & Workflow",
      icon: <Wrench size={18} />,
      iconClass: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
      barClass: "from-cyan-500 to-blue-400"
    }
  ];

  const filterTabs = [
    { id: "all", label: "All" },
    ...categories.map((c) => ({ id: c.id, label: c.short })),
    { id: "soft", label: "Strengths" }
  ];

  const visibleCategories =
    activeFilter === "all"
      ? categories
      : categories.filter((c) => c.id === activeFilter);

  const showSoftCard = activeFilter === "all" || activeFilter === "soft";
  const isSingleCard = activeFilter !== "all";

  return (
    <section id="skills" className="py-20 border-t border-surface-600/10 bg-surface-800/10 dot-grid">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="section-eyebrow mb-3">Technical Skills</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-100 tracking-tight mb-3">
            My Professional Stack & Technologies
          </h2>
          <p className="text-text-400 text-sm">
            Filter by category to inspect my full-stack development toolkit, languages, databases, and strengths.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filterTabs.map((tab) => {
            const selected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer border ${
                  selected
                    ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                    : "glass border-surface-500/20 text-text-300 hover:text-primary hover:border-primary/40"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          className={
            isSingleCard
              ? "max-w-lg mx-auto"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          }
        >
          {visibleCategories.map((cat) => {
            const catSkills = hm.filter((skill) => skill.category === cat.id);
            if (catSkills.length === 0) return null;

            return (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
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
                            transition={{ duration: 0.8, ease: "easeOut" }}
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

          {showSoftCard && (
            <motion.div
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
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
          )}
        </div>
      </div>
    </section>
  );
}
