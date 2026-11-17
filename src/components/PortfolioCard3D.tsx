import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PortfolioCard3DProps {
  segment: { id: string; name: string; emoji: string; image: string; solutions: string[]; externalLink?: string };
  index: number;
  onClick: () => void;
}

export default function PortfolioCard3D({ segment, index, onClick }: PortfolioCard3DProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const move = (event: React.PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    rotateX.set(-((event.clientY - rect.top) / rect.height - .5) * 4);
    rotateY.set(((event.clientX - rect.left) / rect.width - .5) * 4);
  };
  return <motion.article ref={ref} onPointerMove={move} onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }} style={{ rotateX, rotateY }} className="portfolio-card" data-no-reveal initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "80px" }} transition={{ duration: .3, delay: Math.min(index * .025, .12) }}>
    <Button variant="ghost" onClick={onClick} className="portfolio-image-link h-auto rounded-none p-0" aria-label={`Ver detalhes de ${segment.name}`}><img src={segment.image} alt={segment.name} loading="lazy" width={800} height={500} /></Button>
    <div className="portfolio-card-body">
      <div className="flex justify-between items-center"><span className="portfolio-card-number">{String(index + 1).padStart(2, "0")}</span><span className="type-caption text-gold">{segment.externalLink ? "Demo disponível" : "Solução sob medida"}</span></div>
      <div className="portfolio-card-title"><span className="text-xl" aria-hidden="true">{segment.emoji}</span><h3>{segment.name}</h3></div>
      <p className="type-caption min-h-12">{segment.solutions.slice(0, 3).join(" · ")}</p>
      <div className="flex items-center gap-2">
        {segment.externalLink ? <Button asChild className="flex-1 text-sm"><a href={segment.externalLink} target="_blank" rel="noopener noreferrer"><ExternalLink /> Ver Demo <ArrowUpRight /></a></Button> : <Button variant="outline" onClick={onClick} className="flex-1">Ver detalhes <ArrowUpRight /></Button>}
        <Button variant="ghost" size="icon" aria-label={`Ver detalhes de ${segment.name}`} title={`Ver detalhes de ${segment.name}`} onClick={onClick}><Plus /></Button>
      </div>
    </div>
  </motion.article>;
}
