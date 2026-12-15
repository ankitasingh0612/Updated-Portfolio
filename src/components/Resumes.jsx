import React, { useState, useEffect } from "react";
import { Maximize2, X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import resumeImg from "../assets/Ankita_Singh_Resume.png";

export default function Resumes() {
  const [modalOpen, setModalOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!modalOpen) {
      setZoom(1);
      return;
    }
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  const zoomIn = () => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))));
  const zoomOut = () => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
  const resetZoom = () => setZoom(1);

  return (
    <section id="resumes" className="py-20 border-t border-surface-600/10">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="section-eyebrow mb-3">Curriculum Vitae</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-100 tracking-tight mb-3">
            My Official Resume
          </h2>
          <p className="text-text-400 text-sm">
            Inspect the high-resolution preview below. Click on the card to enlarge and zoom in full view.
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

      {/* Fullscreen Image Preview Modal with Zoom Controls */}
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
              className="bg-surface-800 border border-surface-700/50 max-w-4xl w-full max-h-[90vh] rounded-3xl p-4 sm:p-6 shadow-2xl relative overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Controls Header */}
              <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-surface-600/20">
                <span className="text-xs font-bold text-text-300 uppercase tracking-wider">
                  Resume Preview
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={zoomOut}
                    disabled={zoom <= 0.75}
                    aria-label="Zoom out"
                    title="Zoom out"
                    className="p-2 rounded-lg bg-surface-700/60 hover:bg-surface-600 text-text-200 disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <ZoomOut size={16} />
                  </button>
                  <span className="text-xs font-mono font-semibold text-text-200 min-w-[46px] text-center">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    onClick={zoomIn}
                    disabled={zoom >= 2}
                    aria-label="Zoom in"
                    title="Zoom in"
                    className="p-2 rounded-lg bg-surface-700/60 hover:bg-surface-600 text-text-200 disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <ZoomIn size={16} />
                  </button>
                  <button
                    onClick={resetZoom}
                    aria-label="Reset zoom"
                    title="Reset zoom"
                    className="p-2 rounded-lg bg-surface-700/60 hover:bg-surface-600 text-text-200 transition-colors cursor-pointer mr-2"
                  >
                    <RotateCcw size={15} />
                  </button>
                  <button
                    onClick={() => setModalOpen(false)}
                    aria-label="Close resume preview"
                    className="p-2 rounded-xl bg-surface-700/80 hover:bg-surface-600 text-text-200 hover:text-text-100 border border-surface-500/20 transition-all duration-200 cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="w-full overflow-auto max-h-[76vh] rounded-2xl custom-scrollbar bg-white p-3 flex justify-center items-start">
                <img
                  src={resumeImg}
                  alt="Ankita Singh Resume Large"
                  style={{ width: `${zoom * 100}%`, maxWidth: "none" }}
                  className="h-auto rounded-xl transition-all duration-200"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
