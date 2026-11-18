import type { ReactNode } from "react";

interface ScrollSceneProps {
  children: ReactNode;
  /** Label shown in the side section navigator. */
  label?: string;
  /** Kept for compatibility; sections no longer move with the scroll. */
  variant?: "scene" | "hero";
}

/**
 * ScrollScene — section marker read by the side navigator (SectionDots).
 * Intentionally static: moving or fading whole sections on scroll (even only the hero)
 * forced full-section repaints every frame and was the main cause of stutter.
 */
const ScrollScene = ({ children, label }: ScrollSceneProps) => (
  <div data-scene-label={label} data-chapter-tone={label === "Método" || label === "Entregas" ? "technical" : label === "Equipe" || label === "Contato" ? "warm" : "neutral"} className="relative z-[2]">
    {children}
  </div>
);

export default ScrollScene;
