import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { easing } from "@/lib/motion";

/**
 * RouteCurtain — cinematic two-layer wipe that reveals each new page.
 * Plays only when the page changes (not on first load, not on #anchor jumps).
 */
const RouteCurtain = () => {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const first = useRef(true);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setRun((n) => n + 1);
  }, [pathname]);

  if (reduce || run === 0) return null;

  return (
    <>
      <div key={run} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/70 via-background to-gold/40"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.36, ease: easing.inOut, delay: 0.04 }}
        />
        <motion.div
          className="absolute inset-0 bg-background"
          initial={{ clipPath: "inset(0 0 0 0)" }}
          animate={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.3, ease: easing.inOut }}
        />
        <motion.span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display italic text-5xl sm:text-7xl text-foreground"
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.2, ease: easing.out }}
        >
          KRYA
        </motion.span>
      </div>
    </>
  );
};

export default RouteCurtain;
