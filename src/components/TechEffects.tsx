import { useEffect, useRef } from "react";

// Scan Line Effect Component
export const ScanLines = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Horizontal scan line */}
      <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-scan-horizontal" />
      
      {/* CRT scanlines overlay */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.1)_0px,rgba(0,0,0,0.1)_1px,transparent_1px,transparent_2px)] opacity-30" />
    </div>
  );
};

// Floating Tech Particles
export const TechParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      type: 'circle' | 'square' | 'triangle';
    }> = [];

    // Create particles
    for (let i = 0; i < 30; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 4 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        type: ['circle', 'square', 'triangle'][Math.floor(Math.random() * 3)] as 'circle' | 'square' | 'triangle',
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = 'hsl(270, 80%, 65%)';
        ctx.strokeStyle = 'hsl(270, 80%, 65%)';
        ctx.lineWidth = 1;

        if (p.type === 'circle') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'square') {
          ctx.fillRect(p.x - p.size, p.y - p.size, p.size * 2, p.size * 2);
        } else {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - p.size);
          ctx.lineTo(p.x + p.size, p.y + p.size);
          ctx.lineTo(p.x - p.size, p.y + p.size);
          ctx.closePath();
          ctx.fill();
        }

        // Update position
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
};

// Circuit Lines Background
export const CircuitLines = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      className={`absolute inset-0 w-full h-full opacity-5 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          <path
            d="M10 10 L30 10 L30 30 M50 10 L70 10 L70 50 L90 50 M10 50 L10 70 L30 70 M50 50 L50 90 M70 70 L90 70 L90 90"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            className="text-primary"
          />
          <circle cx="10" cy="10" r="3" fill="currentColor" className="text-primary" />
          <circle cx="30" cy="30" r="3" fill="currentColor" className="text-primary" />
          <circle cx="70" cy="50" r="3" fill="currentColor" className="text-primary" />
          <circle cx="50" cy="90" r="3" fill="currentColor" className="text-primary" />
          <circle cx="90" cy="90" r="3" fill="currentColor" className="text-primary" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="100%" height="100%" fill="url(#circuit)" />
    </svg>
  );
};

// Glitch Text Effect
export const GlitchText = ({ 
  children, 
  className = "" 
}: { 
  children: React.ReactNode; 
  className?: string;
}) => {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <span 
        className="absolute inset-0 text-cyan-400 animate-glitch-1 opacity-70" 
        aria-hidden="true"
      >
        {children}
      </span>
      <span 
        className="absolute inset-0 text-primary animate-glitch-2 opacity-70" 
        aria-hidden="true"
      >
        {children}
      </span>
    </span>
  );
};

// Neon Border Effect
export const NeonBorder = ({ 
  children, 
  className = "" 
}: { 
  children: React.ReactNode; 
  className?: string;
}) => {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-primary rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-gradient-xy" />
      <div className="relative">{children}</div>
    </div>
  );
};

// Holographic Card Effect
export const HolographicCard = ({ 
  children, 
  className = "" 
}: { 
  children: React.ReactNode; 
  className?: string;
}) => {
  return (
    <div 
      className={`relative overflow-hidden rounded-2xl bg-card border border-border ${className}`}
      style={{
        background: 'linear-gradient(135deg, hsl(260, 30%, 12%) 0%, hsl(260, 30%, 8%) 100%)',
      }}
    >
      {/* Holographic shimmer */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-shimmer" />
      </div>
      {children}
    </div>
  );
};

// Data Stream Effect
export const DataStream = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="absolute h-full w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent"
          style={{
            left: `${20 + i * 20}%`,
            animation: `data-stream ${3 + i * 0.5}s linear infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
    </div>
  );
};

// Hex Grid Background
export const HexGrid = ({ className = "" }: { className?: string }) => {
  return (
    <div 
      className={`absolute inset-0 opacity-5 ${className}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='49' viewBox='0 0 28 49'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%239b87f5' fill-opacity='1'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.9v12.7l10.99 6.34 11-6.35V17.9l-11-6.34L3 17.9zM0 15l12.98-7.5V0h-2v6.35L0 12.69v2.3zm0 18.5L12.98 41v8h-2v-6.85L0 35.81v-2.3zM15 0v7.5L27.99 15H28v-2.31h-.01L17 6.35V0h-2zm0 49v-8l12.99-7.5H28v2.31h-.01L17 42.15V49h-2z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}
    />
  );
};

// Corner Brackets Effect
export const CornerBrackets = ({ className = "" }: { className?: string }) => {
  return (
    <>
      {/* Top Left */}
      <div className={`absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-primary/50 ${className}`} />
      {/* Top Right */}
      <div className={`absolute top-0 right-0 w-6 h-6 border-r-2 border-t-2 border-primary/50 ${className}`} />
      {/* Bottom Left */}
      <div className={`absolute bottom-0 left-0 w-6 h-6 border-l-2 border-b-2 border-primary/50 ${className}`} />
      {/* Bottom Right */}
      <div className={`absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-primary/50 ${className}`} />
    </>
  );
};
