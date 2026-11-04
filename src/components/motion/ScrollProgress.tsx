import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/** Reading progress bar with a glowing head — shown on every page. */
const ScrollProgress = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const headX = useTransform(scaleX, (v) => `${v * 100}vw`);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[95] h-[3px]" aria-hidden="true">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-primary via-accent to-gold"
        style={{ scaleX: reduce ? scrollYProgress : scaleX }}
      />
      {!reduce && (
        <motion.span
          className="absolute top-1/2 -ml-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_16px_4px_hsl(var(--primary)/0.7)]"
          style={{ left: headX }}
        />
      )}
    </div>
  );
};

export default ScrollProgress;
