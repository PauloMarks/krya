import { motion, Variants } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
  animation?: "wave" | "bounce" | "fade" | "slide" | "scale";
}

const animationVariants: Record<string, Variants> = {
  wave: {
    hidden: { y: 20, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.03,
        type: "spring" as const,
        damping: 12,
        stiffness: 200,
      },
    }),
    hover: {
      y: -8,
      color: "hsl(var(--primary))",
      transition: { duration: 0.2 },
    },
  },
  bounce: {
    hidden: { y: 50, opacity: 0, scale: 0.5 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.04,
        type: "spring" as const,
        damping: 10,
        stiffness: 150,
      },
    }),
    hover: {
      scale: 1.2,
      color: "hsl(var(--primary))",
      transition: { duration: 0.15 },
    },
  },
  fade: {
    hidden: { opacity: 0, filter: "blur(10px)" },
    visible: (i: number) => ({
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.03,
        duration: 0.4,
      },
    }),
    hover: {
      scale: 1.1,
      textShadow: "0 0 20px hsl(var(--primary) / 0.8)",
      transition: { duration: 0.2 },
    },
  },
  slide: {
    hidden: { x: -20, opacity: 0 },
    visible: (i: number) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: i * 0.02,
        type: "spring" as const,
        damping: 15,
        stiffness: 200,
      },
    }),
    hover: {
      x: 3,
      color: "hsl(var(--primary))",
      transition: { duration: 0.15 },
    },
  },
  scale: {
    hidden: { scale: 0, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.04,
        type: "spring" as const,
        damping: 8,
        stiffness: 200,
      },
    }),
    hover: {
      scale: 1.15,
      rotate: [0, -5, 5, 0],
      transition: { duration: 0.3 },
    },
  },
};

const AnimatedText = ({
  text,
  className = "",
  delay = 0,
  staggerDelay = 0.03,
  animation = "wave",
}: AnimatedTextProps) => {
  const letters = text.split("");
  const variant = animationVariants[animation];

  return (
    <motion.span
      className={`inline-flex flex-wrap ${className}`}
      initial="hidden"
      animate="visible"
      style={{ animationDelay: `${delay}s` }}
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          custom={index + delay / staggerDelay}
          variants={variant}
          whileHover="hover"
          className="inline-block cursor-default"
          style={{ 
            display: letter === " " ? "inline" : "inline-block",
            whiteSpace: letter === " " ? "pre" : "normal",
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default AnimatedText;
