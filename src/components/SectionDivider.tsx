import { motion, useReducedMotion } from "framer-motion";

type Variant = "wave" | "angle" | "circuit";
export default function SectionDivider({ variant = "wave", flip = false }: { variant?: Variant; flip?: boolean }) {
  const reduce = useReducedMotion();
  return <div aria-hidden="true" className="relative z-[3] h-8 sm:h-12 flex items-center section-container" data-divider={variant}>
    <motion.div initial={reduce ? false : { scaleX: .65, opacity: .3 }} whileInView={{ scaleX: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: .3 }} className={`h-px flex-1 bg-border ${flip ? "origin-right" : "origin-left"}`} />
    <span className="text-gold text-xs px-4">{variant === "circuit" ? "+" : "✦"}</span>
    <div className="h-px w-12 bg-gold/40" />
  </div>;
}
