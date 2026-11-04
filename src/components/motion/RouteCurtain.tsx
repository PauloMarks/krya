import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
    <AnimatePresence>
      <div key={run} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
        <motion.div
          className="absolute inset-0 origin-top bg-gradient-to-b from-primary/90 via-accent/80 to-gold/70"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.9, ease: easing.inOut, delay: 0.12 }}
        />
        <motion.div
          className="absolute inset-0 origin-top bg-background"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.75, ease: easing.inOut }}
        />
        <motion.span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display italic text-5xl sm:text-7xl text-foreground"
          initial={{ opacity: 1, letterSpacing: "0.4em" }}
          animate={{ opacity: 0, letterSpacing: "0.05em" }}
          transition={{ duration: 0.6, ease: easing.out }}
        >
          KRYA
        </motion.span>
      </div>
    </AnimatePresence>
  );
};

export default RouteCurtain;
