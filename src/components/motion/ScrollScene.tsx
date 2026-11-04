import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface ScrollSceneProps {
  children: ReactNode;
  /** Label shown in the side section navigator. */
  label?: string;
  /** "scene" = enters/leaves like a film cut; "hero" = exit-only parallax. */
  variant?: "scene" | "hero";
}

const smooth = { stiffness: 140, damping: 30, mass: 0.4 };

const isSmallScreen = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

/**
 * ScrollScene — scroll-linked cinematic wrapper for a whole page section.
 * Only animates transform + opacity. Lighter on mobile, static with reduced motion.
 */
const ScrollScene = ({ children, label, variant = "scene" }: ScrollSceneProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const k = isSmallScreen() ? 0.5 : 1;

  const { scrollYProgress: enterRaw } = useScroll({ target: ref, offset: ["start end", "start 0.55"] });
  const { scrollYProgress: exitRaw } = useScroll({
    target: ref,
    offset: variant === "hero" ? ["start start", "end start"] : ["end 0.45", "end start"],
  });
  const enter = useSpring(enterRaw, smooth);
  const exit = useSpring(exitRaw, smooth);

  // Entry: rise from depth
  const scaleIn = useTransform(enter, [0, 1], [variant === "hero" ? 1 : 1 - 0.07 * k, 1]);
  const yIn = useTransform(enter, [0, 1], [variant === "hero" ? 0 : 90 * k, 0]);
  const opIn = useTransform(enter, [0, 1], [variant === "hero" ? 1 : 0.2, 1]);

  // Exit: recede into the background
  const scaleOut = useTransform(exit, [0, 1], [1, variant === "hero" ? 0.88 : 1 - 0.05 * k]);
  const yOut = useTransform(exit, [0, 1], [0, variant === "hero" ? 160 * k : -50 * k]);
  const opOut = useTransform(exit, [0, 1], [1, variant === "hero" ? 0 : 0.35]);

  const scale = useTransform([scaleIn, scaleOut], ([a, b]: number[]) => a * b);
  const y = useTransform([yIn, yOut], ([a, b]: number[]) => a + b);
  const opacity = useTransform([opIn, opOut], ([a, b]: number[]) => a * b);

  if (reduce) {
    return (
      <div ref={ref} data-scene-label={label} className="relative z-[2]">
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      data-scene-label={label}
      className="relative z-[2] will-change-transform"
      style={{ scale, y, opacity, transformOrigin: "50% 0%" }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollScene;
