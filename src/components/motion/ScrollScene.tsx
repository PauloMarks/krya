import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";

interface ScrollSceneProps {
  children: ReactNode;
  /** Label shown in the side section navigator. */
  label?: string;
  /** "scene" = static marker; "hero" = light exit parallax (desktop only). */
  variant?: "scene" | "hero";
}

/**
 * ScrollScene — section wrapper used by the side navigator.
 * Regular sections stay static: moving/fading whole sections on scroll was the main
 * cause of stutter. Only the hero gets a light, desktop-only exit parallax.
 */
const ScrollScene = ({ children, label, variant = "scene" }: ScrollSceneProps) => {
  const reduce = useReducedMotion();
  const [desktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches,
  );

  if (variant === "hero" && desktop && !reduce) return <HeroScene label={label}>{children}</HeroScene>;

  return (
    <div data-scene-label={label} className="relative z-[2]">
      {children}
    </div>
  );
};

const HeroScene = ({ children, label }: ScrollSceneProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.1]);

  return (
    <motion.div
      ref={ref}
      data-scene-label={label}
      className="relative z-[2] will-change-transform"
      style={{ y, opacity }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollScene;
