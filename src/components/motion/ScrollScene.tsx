import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, type ReactNode, type Ref } from "react";

interface ScrollSceneProps {
  children: ReactNode;
  /** Label shown in the side section navigator. */
  label?: string;
  /** "scene" = rises in as it enters; "hero" = exit-only parallax. */
  variant?: "scene" | "hero";
}

/** Touch / small screens get a static wrapper — scroll-linked transforms on whole sections stutter there. */
const useLightMode = () =>
  useState(
    () =>
      typeof window !== "undefined" &&
      (window.matchMedia("(max-width: 1023px)").matches || window.matchMedia("(pointer: coarse)").matches),
  )[0];

const Plain = ({ label, children, innerRef }: { label?: string; children: ReactNode; innerRef: Ref<HTMLDivElement> }) => (
  <div ref={innerRef} data-scene-label={label} className="relative z-[2]">
    {children}
  </div>
);

/**
 * ScrollScene — scroll-linked wrapper for a whole page section (desktop only).
 * Direct (unsprung) mapping so it tracks the scroll 1:1 — no floaty lag.
 * Only transform + opacity.
 */
const ScrollScene = ({ children, label, variant = "scene" }: ScrollSceneProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const light = useLightMode();

  if (reduce || light) return <Plain label={label} innerRef={ref}>{children}</Plain>;
  return (
    <AnimatedScene label={label} variant={variant}>
      {children}
    </AnimatedScene>
  );
};

const AnimatedScene = ({ children, label, variant = "scene" }: ScrollSceneProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const hero = variant === "hero";
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: hero ? ["start start", "end start"] : ["start end", "start 0.6"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], hero ? [1, 0.92] : [0.96, 1]);
  const y = useTransform(scrollYProgress, [0, 1], hero ? [0, 120] : [48, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], hero ? [1, 0.15] : [0.35, 1]);

  return (
    <motion.div
      ref={ref}
      data-scene-label={label}
      className="relative z-[2]"
      style={{ scale, y, opacity, transformOrigin: "50% 0%" }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollScene;
