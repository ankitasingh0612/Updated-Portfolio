import React, { useState, useEffect } from "react";
import { Maximize2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import resumeImg from "../assets/Ankita_Singh_Resume.png";

export default function Resumes() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  return (
    <section id="resumes" className="py-20 border-t border-surface-600/10">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="section-eyebrow mb-3">Curriculum Vitae</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-100 tracking-tight mb-3">
            My Official Resume
          </h2>
          <p className="text-text-400 text-sm">
            Inspect the high-resolution preview below. Click on the card to enlarge in full view.
          </p>
        </div>

        {/* Crisp High-Res Image Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card p-3 sm:p-5 rounded-3xl border border-surface-500/20 shadow-2xl overflow-hidden relative group max-w-3xl mx-auto"
        >
          <div
            onClick={() => setModalOpen(true)}
            className="cursor-pointer relative rounded-2xl overflow-hidden shadow-inner bg-white"
          >
            <img
              src={resumeImg}
              alt="Ankita Singh Resume"
              className="w-full h-auto object-cover rounded-2xl transition-transform duration-300 group-hover:scale-[1.01]"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-bold text-sm backdrop-blur-[2px]">
              <Maximize2 size={20} /> Click to Enlarge Preview
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Image Preview Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: "spring", duration: 0.3 }}
              className="bg-surface-800 border border-surface-700/50 max-w-4xl w-full max-h-[90vh] rounded-3xl p-4 sm:p-6 shadow-2xl relative overflow-hidden flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close resume preview"
                className="absolute top-4 right-4 p-2 rounded-xl bg-surface-700/80 hover:bg-surface-600 text-text-200 hover:text-text-100 border border-surface-500/20 transition-all duration-200 cursor-pointer z-10"
              >
                <X size={20} />
              </button>

              <div className="w-full overflow-y-auto max-h-[82vh] rounded-2xl custom-scrollbar flex justify-center bg-white p-2">
                <img
                  src={resumeImg}
                  alt="Ankita Singh Resume Large"
                  className="max-w-full h-auto rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
