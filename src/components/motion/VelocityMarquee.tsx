import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef, useState } from "react";

const DEFAULT_ITEMS = [
  "Landing Pages",
  "Sites Institucionais",
  "Inteligência Artificial",
  "Apps Mobile",
  "Lojas Virtuais",
  "SaaS",
  "Dashboards",
  "Vídeos Promocionais",
  "Análise de Sites",
];

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

interface Props {
  items?: string[];
  /** Base speed in % per second; negative reverses. */
  speed?: number;
}

/**
 * VelocityMarquee — kinetic typography band that speeds up and skews with scroll velocity.
 * Decorative (aria-hidden); the same content exists elsewhere on the page.
 */
const VelocityMarquee = ({ items = DEFAULT_ITEMS, speed = 3 }: Props) => {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { margin: "100px 0px" });
  const [touch] = useState(() => typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches);
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [-2000, 0, 2000], [-5, 0, 5], { clamp: false });
  const skew = useTransform(velocity, [-2000, 0, 2000], [8, 0, -8]);
  const dir = useRef(1);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return;
    let move = dir.current * -speed * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={t} className="flex items-center">
          <span
            className={`px-6 sm:px-10 font-display italic text-4xl sm:text-6xl md:text-7xl leading-none tracking-tight whitespace-nowrap ${
              i % 2 === 0 ? "text-foreground/90" : "text-transparent marquee-outline"
            }`}
          >
            {t}
          </span>
          <span className="text-primary text-2xl sm:text-4xl" aria-hidden>
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative z-[2] overflow-hidden border-y border-border/20 bg-background/80 py-6 sm:py-10 marquee-fade"
    >
      <motion.div className="flex w-max" style={{ x: reduce ? 0 : x, skewX: reduce || touch ? 0 : skew }}>
        {row}
        {row}
      </motion.div>
    </div>
  );
};

export default VelocityMarquee;
