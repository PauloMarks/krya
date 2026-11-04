/**
 * Dark Luxury ambient backdrop.
 * - Slow-breathing aurora gradients (CSS, GPU-friendly)
 * - Soft film grain overlay
 * - Cursor-following volumetric halo (throttled via rAF)
 * - Respects prefers-reduced-motion
 */
const AuroraBackground = () => {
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
      <div className="aurora-ribbon aurora-ribbon-3 hidden md:block" />

      {/* Film grain */}
      <div className="absolute inset-0 luxe-grain opacity-[0.05] hidden md:block" />
    </div>
  );
};

export default AuroraBackground;
