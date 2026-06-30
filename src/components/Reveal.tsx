import { motion, useReducedMotion, type MotionProps, type Variants } from "framer-motion";
import { forwardRef, type ElementType, type HTMLAttributes, type ReactNode } from "react";
import { reveal, stagger, viewport as defaultViewport } from "@/lib/motion";

type Direction = keyof typeof reveal;

interface RevealProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  as?: ElementType;
  direction?: Direction;
  delay?: number;
  amount?: number;
  once?: boolean;
  children: ReactNode;
  motionProps?: MotionProps;
}

/**
 * Reveal — drop-in cinematic on-scroll wrapper using the unified Motion System.
 * Respects prefers-reduced-motion.
 */
export const Reveal = forwardRef<HTMLDivElement, RevealProps>(
  ({ as = "div", direction = "up", delay = 0, amount, once = true, children, motionProps, ...rest }, ref) => {
    const shouldReduce = useReducedMotion();
    const MotionComp = motion(as as ElementType) as any;

    if (shouldReduce) {
      const Tag = as as ElementType;
      return <Tag ref={ref} {...rest}>{children}</Tag>;
    }

    const variants = reveal[direction];
    const baseShow = (variants.show as any) ?? {};
    const baseTransition = baseShow.transition ?? {};
    const withDelay: Variants = {
      ...variants,
      show: {
        ...baseShow,
        transition: { ...baseTransition, delay },
      },
    };

    return (
      <MotionComp
        ref={ref}
        initial="hidden"
        whileInView="show"
        viewport={{ ...defaultViewport, once, ...(amount !== undefined ? { amount } : {}) }}
        variants={withDelay}
        {...motionProps}
        {...rest}
      >
        {children}
      </MotionComp>
    );
  },
);
Reveal.displayName = "Reveal";

interface StaggerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  as?: ElementType;
  staggerChildren?: number;
  delayChildren?: number;
  amount?: number;
  once?: boolean;
  children: ReactNode;
}

/**
 * Stagger — parent container that orchestrates child reveals.
 * Pair with <Reveal> children for cinematic group entrances.
 */
export const Stagger = forwardRef<HTMLDivElement, StaggerProps>(
  ({ as = "div", staggerChildren = 0.08, delayChildren = 0.05, amount, once = true, children, ...rest }, ref) => {
    const shouldReduce = useReducedMotion();
    const MotionComp = motion(as as ElementType) as any;

    if (shouldReduce) {
      const Tag = as as ElementType;
      return <Tag ref={ref} {...rest}>{children}</Tag>;
    }

    return (
      <MotionComp
        ref={ref}
        initial="hidden"
        whileInView="show"
        viewport={{ ...defaultViewport, once, ...(amount !== undefined ? { amount } : {}) }}
        variants={stagger(staggerChildren, delayChildren)}
        {...rest}
      >
        {children}
      </MotionComp>
    );
  },
);
Stagger.displayName = "Stagger";
