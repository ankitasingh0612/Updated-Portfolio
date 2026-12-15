import { useEffect, useRef } from "react";

export default function SpotlightBackground() {
  const layerRef = useRef(null);

  useEffect(() => {
    let frameId = null;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;

    const update = () => {
      if (layerRef.current) {
        layerRef.current.style.setProperty("--spotlight-x", `${targetX}px`);
        layerRef.current.style.setProperty("--spotlight-y", `${targetY}px`);
      }
      frameId = null;
    };

    const handlePointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!frameId) {
        frameId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 cursor-spotlight transition-opacity duration-300"
    />
  );
}
