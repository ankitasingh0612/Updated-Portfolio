import React from "react";
import { motion } from "framer-motion";
import { Layout, Layers, DatabaseZap } from "lucide-react";

export default function Services() {
  const offerings = [
    {
      title: "Frontend Web Development",
      tag: "UI & UX Engineering",
      icon: <Layout size={20} />,
      iconClass: "text-primary bg-primary/10 border-primary/20",
      description:
        "Crafting responsive, component-driven interfaces with React.js, JavaScript (ES6+), Tailwind CSS, and Bootstrap with smooth animations.",
      stack: ["React.js", "HTML5 & CSS3", "Bootstrap", "Responsive UI"]
    },
    {
      title: "Full-Stack MERN Applications",
      tag: "End-to-End Delivery",
      icon: <Layers size={20} />,
      iconClass: "text-violet bg-violet/10 border-violet/20",
      description:
        "Building complete web platforms featuring JWT authentication, role-based routing (Admin/User), and interactive dashboards.",
      stack: ["MongoDB", "Express.js", "React.js", "Node.js"]
    },
    {
      title: "REST APIs & Database Systems",
      tag: "Backend & Data",
      icon: <DatabaseZap size={20} />,
      iconClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      description:
        "Designing clean, maintainable RESTful APIs and structured data models across MongoDB and MySQL, tested thoroughly with Postman.",
      stack: ["Node & Express", "REST APIs", "MySQL", "Python"]
    }
  ];

  return (
    <section id="services" className="py-20 border-t border-surface-600/10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-eyebrow mb-3">What I Build</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-100 tracking-tight mb-3">
            Core Development Capabilities
          </h2>
          <p className="text-text-400 text-sm">
            From pixel-clean React interfaces to full-stack MERN architectures and database-backed APIs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offerings.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-card p-6 sm:p-7 rounded-3xl border-surface-500/20 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className={`p-3 rounded-2xl border ${item.iconClass}`}>
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-semibold text-text-500 uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-text-100 mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-text-400 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-surface-600/10">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-surface-700/40 border border-surface-500/15 text-text-200 text-[11px] font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
