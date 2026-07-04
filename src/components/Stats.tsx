import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AnimatedText from "./AnimatedText";
import { motion } from "framer-motion";

function useCountUp(target: number, duration = 2000, trigger = false) {
  const [count, setCount] = useState(0);
  const ref = useRef<number | null>(null);

  useEffect(() => {
    if (!trigger) return;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        ref.current = requestAnimationFrame(step);
      }
    };
    ref.current = requestAnimationFrame(step);
    return () => { if (ref.current) cancelAnimationFrame(ref.current); };
  }, [target, duration, trigger]);

  return count;
}

const statsData = [
  { value: 5, suffix: "+", label: "Anos no mercado", sublabel: "de experiência" },
  { value: 200, suffix: "+", label: "Projetos entregues", sublabel: "com qualidade" },
  { value: 150, suffix: "+", label: "Clientes satisfeitos", sublabel: "em todo Brasil" },
  { value: 5000, suffix: "+", label: "Xícaras de café", sublabel: "e contando..." },
];

function GaugeRing({ progress, size = 90, strokeWidth = 4 }: { progress: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <svg width={size} height={size} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90">
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none"
        stroke="hsl(152  76%  50% / 0.1)"
        strokeWidth={strokeWidth}
      />
      <motion.circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none"
        stroke="url(#gauge-gradient)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{ filter: "drop-shadow(0 0 6px hsl(152  76%  50% / 0.5))" }}
      />
      <defs>
        <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(152  76%  50%)" />
          <stop offset="100%" stopColor="hsl(145  70%  42%)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function StatCard({ stat, index }: { stat: typeof statsData[0]; index: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(stat.value, 2000, visible);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const progress = visible ? 1 : 0;

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center justify-center text-center p-4 sm:p-6 md:p-8 relative h-full"
      initial={{ opacity: 0, y: 40, scale: 0.85, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative flex items-center justify-center w-[88px] h-[88px] sm:w-[100px] sm:h-[100px] mb-4">
        <GaugeRing progress={progress} size={100} strokeWidth={3} />
        <div className="font-heading font-bold text-2xl sm:text-3xl text-primary relative z-10 flex items-center justify-center leading-none">
          <span className="text-muted-foreground text-base sm:text-lg leading-none">+</span>
          <span className="leading-none">{count.toLocaleString("pt-BR")}</span>
        </div>
      </div>
      <p className="font-heading font-semibold text-foreground text-sm sm:text-base">{stat.label}</p>
      <p className="text-xs sm:text-sm text-muted-foreground">{stat.sublabel}</p>
    </motion.div>
  );
}

const Stats = () => {
  return (
    <section className="py-12 sm:py-20 md:py-28 bg-background/85 relative z-[2] overflow-hidden">
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl"
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <div className="section-container relative z-10">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Confira Nossos Números
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold">
            <AnimatedText text="Expertise para impulsionar" animation="cyber" triggerOnScroll />
            <span className="text-gradient">
              <AnimatedText text=" seus resultados" animation="neon" triggerOnScroll delay={0.3} />
            </span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {statsData.map((stat, index) => (
            <motion.div
              key={index}
              className="rounded-2xl bg-card/50 border border-border hover:border-primary/30 transition-all hover:shadow-[0_0_40px_hsl(152_76%_50%/0.12),0_8px_32px_rgba(0,0,0,0.4)]"
              whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
            >
              <StatCard stat={stat} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
