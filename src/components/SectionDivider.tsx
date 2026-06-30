import { motion } from "framer-motion";

type Variant = "wave" | "angle" | "circuit";

const SectionDivider = ({ variant = "wave", flip = false }: { variant?: Variant; flip?: boolean }) => {
  const transform = flip ? "rotate(180deg)" : undefined;

  if (variant === "angle") {
    return (
      <div className="relative z-[3] -my-px" style={{ transform }}>
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-[40px] sm:h-[60px] block" preserveAspectRatio="none">
          <path d="M0 60L720 0L1440 60H0Z" fill="hsl(222 47% 5%)" />
          <motion.path
            d="M0 60L720 0L1440 60"
            stroke="url(#angle-grad)"
            strokeWidth="1.5"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="angle-grad" x1="0" y1="30" x2="1440" y2="30">
              <stop offset="0%" stopColor="hsl(152  76%  50% / 0)" />
              <stop offset="50%" stopColor="hsl(152  76%  50% / 0.6)" />
              <stop offset="100%" stopColor="hsl(152  76%  50% / 0)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (variant === "circuit") {
    return (
      <div className="relative z-[3] -my-px" style={{ transform }}>
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-[30px] sm:h-[40px] block" preserveAspectRatio="none">
          <rect width="1440" height="40" fill="hsl(222 47% 5%)" />
          <motion.path
            d="M0 20H400L440 5H560L600 20H840L880 35H1000L1040 20H1440"
            stroke="url(#circuit-grad)"
            strokeWidth="1.5"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut" }}
          />
          {/* Nodes */}
          {[440, 600, 880, 1040].map((cx, i) => (
            <motion.circle
              key={cx}
              cx={cx}
              cy={i % 2 === 0 ? 5 : 35}
              r="3"
              fill="hsl(152  76%  50%)"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 + i * 0.2 }}
            />
          ))}
          <defs>
            <linearGradient id="circuit-grad" x1="0" y1="20" x2="1440" y2="20">
              <stop offset="0%" stopColor="hsl(152  76%  50% / 0)" />
              <stop offset="30%" stopColor="hsl(152  76%  50% / 0.5)" />
              <stop offset="70%" stopColor="hsl(152  76%  50% / 0.5)" />
              <stop offset="100%" stopColor="hsl(152  76%  50% / 0)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  // Default: wave
  return (
    <div className="relative z-[3] -my-px" style={{ transform }}>
      <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-[30px] sm:h-[50px] block" preserveAspectRatio="none">
        <path d="M0 50C240 50 240 10 480 10C720 10 720 50 960 50C1200 50 1200 10 1440 10V50H0Z" fill="hsl(222 47% 5%)" />
        <motion.path
          d="M0 50C240 50 240 10 480 10C720 10 720 50 960 50C1200 50 1200 10 1440 10"
          stroke="url(#wave-grad)"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="wave-grad" x1="0" y1="30" x2="1440" y2="30">
            <stop offset="0%" stopColor="hsl(152  76%  50% / 0)" />
            <stop offset="50%" stopColor="hsl(152  76%  50% / 0.7)" />
            <stop offset="100%" stopColor="hsl(152  76%  50% / 0)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default SectionDivider;
