import { useEffect, useRef } from "react";

/**
 * Dark Luxury ambient backdrop.
 * - Slow-breathing aurora gradients (CSS, GPU-friendly)
 * - Soft film grain overlay
 * - Cursor-following volumetric halo (throttled via rAF)
 * - Respects prefers-reduced-motion
 */
const AuroraBackground = () => {
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${cx - 300}px, ${cy - 300}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Deep vignette base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(222_47%_10%)_0%,hsl(222_47%_4%)_55%,hsl(222_60%_2%)_100%)]" />

      {/* Aurora ribbons */}
      <div className="aurora-ribbon aurora-ribbon-1" />
      <div className="aurora-ribbon aurora-ribbon-2" />
      <div className="aurora-ribbon aurora-ribbon-3" />

      {/* Cursor halo */}
      <div
        ref={haloRef}
        className="absolute w-[600px] h-[600px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle, hsl(45 70% 60% / 0.10) 0%, hsl(217 91% 60% / 0.05) 35%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Film grain */}
      <div className="absolute inset-0 luxe-grain opacity-[0.06] mix-blend-overlay" />
    </div>
  );
};

export default AuroraBackground;
