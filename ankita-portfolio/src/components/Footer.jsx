import React from "react";
import { Mail } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { pm, bm } from "../portfolioData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-surface-600/10 py-10 bg-surface-800/10">
      <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo/Name */}
        <div className="text-center md:text-left">
          <p className="text-sm font-bold text-text-100 uppercase tracking-wider mb-1">
            {pm.name}
          </p>
          <p className="text-xs text-text-400">
            Portfolio © {currentYear}. All Rights Reserved.
          </p>
        </div>

        {/* Social Quick List */}
        <div className="flex items-center gap-4 text-text-400">
          <a
            href={bm.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-100 transition-colors p-2 rounded-lg border border-surface-500/10 hover:border-primary/40 hover:bg-primary/5"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href={bm.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text-100 transition-colors p-2 rounded-lg border border-surface-500/10 hover:border-primary/40 hover:bg-primary/5"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${bm.email}`}
            className="hover:text-text-100 transition-colors p-2 rounded-lg border border-surface-500/10 hover:border-primary/40 hover:bg-primary/5"
            aria-label="Email"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
