import { useEffect, useRef } from "react";

const RadiantBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create floating particles (bokeh effect)
    const createParticle = () => {
      const particle = document.createElement("div");
      const size = Math.random() * 4 + 2;
      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, hsl(48 96% 53% / 0.6) 0%, transparent 70%);
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        bottom: -10px;
        pointer-events: none;
        animation: particle-float ${15 + Math.random() * 15}s linear forwards;
        animation-delay: ${Math.random() * 10}s;
      `;
      container.appendChild(particle);

      setTimeout(() => {
        particle.remove();
      }, 30000);
    };

    // Create initial particles
    for (let i = 0; i < 20; i++) {
      setTimeout(createParticle, i * 500);
    }

    // Continue creating particles
    const interval = setInterval(createParticle, 2000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Deep black gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-black" />

      {/* Central glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px] animate-glow-pulse" />

      {/* Concentric circles */}
      <div className="orb-center orb-1" />
      <div className="orb-center orb-2" />
      <div className="orb-center orb-3" />
      <div className="orb-center orb-4" />

      {/* Grid pattern */}
      <div className="absolute inset-0 radiant-grid" />

      {/* Particles container */}
      <div ref={containerRef} className="absolute inset-0" />

      {/* Top gradient fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent" />

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
};

export default RadiantBackground;