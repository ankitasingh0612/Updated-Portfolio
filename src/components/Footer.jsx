import React from "react";
import { Mail, ArrowUp } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { pm, bm } from "../portfolioData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Resume", href: "#resumes" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ];

  const scrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-surface-600/15 py-10 bg-surface-800/20">
      <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo/Name */}
        <div className="text-center md:text-left">
          <p className="text-sm font-bold text-text-100 tracking-tight mb-1">
            {pm.name}
          </p>
          <p className="text-xs text-text-400">
            MERN Stack & Frontend Developer • © {currentYear}
          </p>
        </div>

        {/* Quick Nav */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-text-400">
          {quickLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              className="hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social Quick List + Back to Top */}
        <div className="flex items-center gap-2.5 text-text-400">
          <a
            href={bm.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-100 transition-colors p-2 rounded-lg border border-surface-500/15 hover:border-primary/40 hover:bg-primary/5"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href={bm.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-100 transition-colors p-2 rounded-lg border border-surface-500/15 hover:border-primary/40 hover:bg-primary/5"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${bm.email}`}
            className="hover:text-text-100 transition-colors p-2 rounded-lg border border-surface-500/15 hover:border-primary/40 hover:bg-primary/5"
            aria-label="Email"
          >
            <Mail size={16} />
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="p-2 rounded-lg border border-primary/25 text-primary hover:bg-primary/10 transition-colors cursor-pointer ml-1"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
