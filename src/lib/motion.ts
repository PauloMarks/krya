/**
 * Unified Motion System
 * Standard springs, easings, durations and variants used across the entire site.
 * Import these instead of defining ad-hoc transitions inside components.
 */
import type { Transition, Variants } from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  Easings — cinematic cubic-bezier curves                                    */
/* -------------------------------------------------------------------------- */
export const easing = {
  /** Smooth ease-out — default reveal curve (luxury, decelerating). */
  out: [0.16, 1, 0.3, 1] as const,
  /** Sharp ease-in — for exits. */
  in: [0.7, 0, 0.84, 0] as const,
  /** Symmetric in-out — for shared element transitions. */
  inOut: [0.65, 0, 0.35, 1] as const,
  /** Punchy "anticipate" — for emphasis. */
  anticipate: [0.34, 1.56, 0.64, 1] as const,
  /** Linear — for sweeps / progress. */
  linear: [0, 0, 1, 1] as const,
};

/* -------------------------------------------------------------------------- */
/*  Durations                                                                  */
/* -------------------------------------------------------------------------- */
export const duration = {
  instant: 0.12,
  fast: 0.25,
  base: 0.45,
  slow: 0.8,
  cinematic: 1.2,
};

/* -------------------------------------------------------------------------- */
/*  Springs                                                                    */
/* -------------------------------------------------------------------------- */
export const spring = {
  /** Snappy tactile spring — buttons, taps, micro-interactions. */
  snappy: { type: "spring", stiffness: 500, damping: 30, mass: 0.6 } as Transition,
  /** Smooth elegant spring — cards lifting, drawers. */
  smooth: { type: "spring", stiffness: 220, damping: 28, mass: 0.9 } as Transition,
  /** Soft luxury spring — hero, large hero motion. */
  soft: { type: "spring", stiffness: 120, damping: 22, mass: 1.1 } as Transition,
  /** Bouncy spring — playful accents. */
  bouncy: { type: "spring", stiffness: 320, damping: 14, mass: 0.8 } as Transition,
  /** Layout spring — for shared element / layoutId transitions. */
  layout: { type: "spring", stiffness: 280, damping: 32, mass: 0.9 } as Transition,
};

/* -------------------------------------------------------------------------- */
/*  Transitions (tween presets)                                                */
/* -------------------------------------------------------------------------- */
export const transition = {
  fast: { duration: duration.fast, ease: easing.out } as Transition,
  base: { duration: duration.base, ease: easing.out } as Transition,
  slow: { duration: duration.slow, ease: easing.out } as Transition,
  cinematic: { duration: duration.cinematic, ease: easing.out } as Transition,
};

/* -------------------------------------------------------------------------- */
/*  Reveal Variants — cinematic on-scroll entrances                            */
/* -------------------------------------------------------------------------- */
const baseHidden = { opacity: 0, filter: "blur(8px)" };
const baseShown = { opacity: 1, filter: "blur(0px)" };

export const reveal: Record<string, Variants> = {
  up: {
    hidden: { ...baseHidden, y: 32 },
    show: { ...baseShown, y: 0, transition: transition.base },
  },
  down: {
    hidden: { ...baseHidden, y: -32 },
    show: { ...baseShown, y: 0, transition: transition.base },
  },
  left: {
    hidden: { ...baseHidden, x: 32 },
    show: { ...baseShown, x: 0, transition: transition.base },
  },
  right: {
    hidden: { ...baseHidden, x: -32 },
    show: { ...baseShown, x: 0, transition: transition.base },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92, filter: "blur(8px)" },
    show: { opacity: 1, scale: 1, filter: "blur(0px)", transition: transition.base },
  },
  fade: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: transition.base },
  },
  cinematic: {
    hidden: { opacity: 0, y: 60, scale: 0.96, filter: "blur(12px)" },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: transition.cinematic,
    },
  },
};

/* -------------------------------------------------------------------------- */
/*  Staggered container                                                        */
/* -------------------------------------------------------------------------- */
export const stagger = (staggerChildren = 0.08, delayChildren = 0.05): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren, delayChildren },
  },
});

/* -------------------------------------------------------------------------- */
/*  Shared-element layout transition                                           */
/* -------------------------------------------------------------------------- */
export const shared = {
  layout: spring.layout,
};

/* -------------------------------------------------------------------------- */
/*  Hover / Tap presets                                                        */
/* -------------------------------------------------------------------------- */
export const interaction = {
  liftHover: { y: -4, transition: spring.smooth },
  liftTap: { y: 0, scale: 0.98, transition: spring.snappy },
  scaleHover: { scale: 1.03, transition: spring.smooth },
  scaleTap: { scale: 0.97, transition: spring.snappy },
};

/* -------------------------------------------------------------------------- */
/*  Viewport defaults for whileInView                                          */
/* -------------------------------------------------------------------------- */
export const viewport = { once: true, amount: 0.2, margin: "0px 0px -80px 0px" };
