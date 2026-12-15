import React, { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";

function AnimatedNumber({ target, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let rafId = null;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, target]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const STATS = [
  { label: "B.Tech CSE CGPA", target: 8.09, decimals: 2, suffix: " / 10", accent: "text-primary" },
  { label: "Live Full-Stack Apps", target: 2, decimals: 0, suffix: "+", accent: "text-emerald-400" },
  { label: "Core Technologies", target: 15, decimals: 0, suffix: "+", accent: "text-violet" },
  { label: "Verified Certifications", target: 3, decimals: 0, suffix: "", accent: "text-amber" }
];

const TECH_ITEMS = [
  { name: "React.js", dot: "bg-cyan-400" },
  { name: "Node.js", dot: "bg-emerald-400" },
  { name: "Express.js", dot: "bg-slate-400" },
  { name: "MongoDB", dot: "bg-green-500" },
  { name: "MySQL", dot: "bg-sky-400" },
  { name: "Python", dot: "bg-amber" },
  { name: "JavaScript (ES6+)", dot: "bg-yellow-400" },
  { name: "Tailwind CSS", dot: "bg-teal-400" },
  { name: "Bootstrap", dot: "bg-violet" },
  { name: "REST APIs", dot: "bg-primary" },
  { name: "Git & GitHub", dot: "bg-orange-400" },
  { name: "Postman", dot: "bg-rose-400" }
];

export default function TechMarquee() {
  return (
    <section aria-label="Highlights and technology stack" className="py-12 border-t border-surface-600/10">
      <div className="max-w-6xl mx-auto px-5 space-y-8">
        {/* Animated Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-5 border border-surface-500/20 text-center"
            >
              <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight font-mono mb-1 ${stat.accent}`}>
                <AnimatedNumber
                  target={stat.target}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
              </div>
              <p className="text-xs font-semibold text-text-400 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Infinite Tech Marquee */}
        <div className="marquee-wrapper marquee-fade overflow-hidden py-2">
          <div className="marquee-track gap-3">
            {[...TECH_ITEMS, ...TECH_ITEMS].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-surface-500/20 text-xs font-semibold text-text-200 shrink-0 hover:border-primary/40 transition-colors"
              >
                <span className={`w-2 h-2 rounded-full ${item.dot}`} />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
