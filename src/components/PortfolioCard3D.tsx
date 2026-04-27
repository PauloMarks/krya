import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";

interface PortfolioCard3DProps {
  segment: {
    id: string;
    name: string;
    emoji: string;
    image: string;
    solutions: string[];
    externalLink?: string;
  };
  index: number;
  onClick: () => void;
}

const PortfolioCard3D = ({ segment, index, onClick }: PortfolioCard3DProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ rx: -(py - 0.5) * 10, ry: (px - 0.5) * 10 });
    setGlow({ x: px * 100, y: py * 100, opacity: 1 });
  }, []);

  const handleLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0 });
    setGlow((g) => ({ ...g, opacity: 0 }));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.04, 0.4), ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: "1200px" }}
      className="group"
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onClick}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.2s ease-out",
        }}
        className="relative cursor-pointer rounded-2xl border border-border/40 bg-card/60 backdrop-blur-md overflow-hidden hover:border-primary/60 hover:shadow-[0_20px_60px_-15px_hsl(145_80%_42%/0.4)]"
      >
        {/* Cursor-tracking radial glow */}
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 rounded-2xl"
          style={{
            opacity: glow.opacity,
            background: `radial-gradient(450px circle at ${glow.x}% ${glow.y}%, hsl(145 80% 42% / 0.18), transparent 45%)`,
          }}
        />

        {/* Animated gradient border */}
        <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "linear-gradient(135deg, hsl(145 80% 42% / 0.6), transparent 40%, transparent 60%, hsl(160 70% 38% / 0.6))",
            mask: "linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)",
            WebkitMask: "linear-gradient(#000,#000) content-box, linear-gradient(#000,#000)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: "1px",
            borderRadius: "1rem",
          }}
        />

        {/* Image - clean, no overlays on top of artwork */}
        <div className="relative aspect-[16/10] overflow-hidden" style={{ transform: "translateZ(20px)" }}>
          <img
            src={segment.image}
            alt={segment.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
            loading="lazy"
          />

          {/* Scanline shimmer (subtle, hover only) */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
            <div className="absolute -inset-y-full left-0 w-1/3 bg-gradient-to-r from-transparent via-primary/15 to-transparent skew-x-12 animate-[shimmer_1.5s_ease-in-out_infinite]" />
          </div>

          {/* Live badge */}
          {segment.externalLink && (
            <div className="absolute top-3 right-3" style={{ transform: "translateZ(40px)" }}>
              <div className="px-2.5 py-1 rounded-full bg-primary/20 border border-primary/40 backdrop-blur-sm flex items-center gap-1 text-[10px] font-semibold text-primary uppercase tracking-wider shadow-[0_0_15px_hsl(145_80%_42%/0.4)]">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Live
              </div>
            </div>
          )}
        </div>

        {/* Title + Tags + CTA */}
        <div className="p-3 pt-3 relative z-10" style={{ transform: "translateZ(15px)" }}>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg leading-none">{segment.emoji}</span>
            <h3 className="font-heading font-bold text-sm text-foreground leading-tight group-hover:text-primary transition-colors duration-300">
              {segment.name}
            </h3>
          </div>
          <div className="flex flex-wrap gap-1 mb-3">
            {segment.solutions.slice(0, 3).map((s, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20"
              >
                {s}
              </span>
            ))}
            {segment.solutions.length > 3 && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-muted text-muted-foreground">
                +{segment.solutions.length - 3}
              </span>
            )}
          </div>

        {/* Tags + CTA */}
        <div className="p-3 pt-2 relative z-10" style={{ transform: "translateZ(15px)" }}>
          <div className="flex flex-wrap gap-1 mb-3">
            {segment.solutions.slice(0, 3).map((s, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20"
              >
                {s}
              </span>
            ))}
            {segment.solutions.length > 3 && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-muted text-muted-foreground">
                +{segment.solutions.length - 3}
              </span>
            )}
          </div>

          {segment.externalLink ? (
            <a
              href={segment.externalLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn-metallic-3d flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wide"
            >
              <ExternalLink className="w-3 h-3" />
              Ver Demo
            </a>
          ) : (
            <button
              className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-xs font-semibold border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300 group/btn"
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
            >
              Ver detalhes
              <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioCard3D;
