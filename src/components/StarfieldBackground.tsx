import { useEffect, useRef } from "react";

const GREEN: [number, number, number] = [59, 130, 246];
const ORANGE: [number, number, number] = [249, 115, 22];

const StarfieldBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = window.innerWidth < 768;
    const starCount = isMobile ? 100 : 200;

    const stars = Array.from({ length: starCount }, () => {
      const isGreen = Math.random() < 0.6;
      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 1.8 + 0.4,
        opacity: Math.random() * 0.7 + 0.15,
        speed: Math.random() * 0.6 + 0.1,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.04 + 0.01,
        color: isGreen ? GREEN : ORANGE,
      };
    });

    interface Comet {
      x: number;
      y: number;
      length: number;
      speed: number;
      opacity: number;
      angle: number;
      life: number;
      maxLife: number;
      color: [number, number, number];
      size: number;
    }

    const shootingStars: Comet[] = [];
    const comets: Comet[] = [];

    let lastTime = 0;
    const fps = isMobile ? 24 : 40;
    const frameInterval = 1000 / fps;

    const draw = (timestamp: number) => {
      animationRef.current = requestAnimationFrame(draw);
      const delta = timestamp - lastTime;
      if (delta < frameInterval) return;
      lastTime = timestamp - (delta % frameInterval);

      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      // Stars
      for (const star of stars) {
        star.pulse += star.pulseSpeed;
        const a = star.opacity * (0.4 + 0.6 * Math.sin(star.pulse));
        const [r, g, b] = star.color;

        ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${a * 0.8})`;
        ctx.shadowBlur = star.size * 6;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a})`;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        star.y -= star.speed;
        star.x += Math.sin(star.pulse * 0.5) * 0.1;

        if (star.y < -10) { star.y = h + 10; star.x = Math.random() * w; }
        if (star.x < -10) star.x = w + 10;
        if (star.x > w + 10) star.x = -10;
      }

      // Shooting stars (small, fast)
      if (shootingStars.length < 3 && Math.random() < 0.012) {
        const isGreen = Math.random() < 0.6;
        shootingStars.push({
          x: Math.random() * w * 0.8,
          y: Math.random() * h * 0.5,
          length: Math.random() * 80 + 40,
          speed: Math.random() * 8 + 6,
          opacity: 1,
          angle: Math.PI / 5 + (Math.random() - 0.5) * 0.3,
          life: 0,
          maxLife: 40,
          color: isGreen ? GREEN : ORANGE,
          size: 1.5,
        });
      }

      // Comets (large, dramatic, cross the whole screen)
      if (comets.length < 1 && Math.random() < 0.002) {
        const fromLeft = Math.random() < 0.5;
        const isGreen = Math.random() < 0.5;
        const angle = fromLeft
          ? (Math.random() * 0.3 + 0.05) * (Math.random() < 0.5 ? 1 : -1)
          : Math.PI + (Math.random() * 0.3 + 0.05) * (Math.random() < 0.5 ? 1 : -1);
        comets.push({
          x: fromLeft ? -50 : w + 50,
          y: Math.random() * h * 0.6 + h * 0.1,
          length: Math.random() * 180 + 120,
          speed: Math.random() * 6 + 5,
          opacity: 1,
          angle,
          life: 0,
          maxLife: Math.ceil((w + 200) / 5),
          color: isGreen ? GREEN : ORANGE,
          size: 3,
        });
      }

      // Draw shooting stars
      const drawTrail = (list: Comet[]) => {
        for (let i = list.length - 1; i >= 0; i--) {
          const s = list[i];
          s.life++;
          s.x += Math.cos(s.angle) * s.speed;
          s.y += Math.sin(s.angle) * s.speed;

          // Fade in then out
          const progress = s.life / s.maxLife;
          s.opacity = progress < 0.1 ? progress / 0.1 : Math.max(0, 1 - (progress - 0.1) / 0.9);

          if (s.life > s.maxLife || s.opacity <= 0) {
            list.splice(i, 1);
            continue;
          }

          const [r, g, b] = s.color;
          const tailX = s.x - Math.cos(s.angle) * s.length;
          const tailY = s.y - Math.sin(s.angle) * s.length;

          // Trail gradient
          const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
          grad.addColorStop(0, "transparent");
          grad.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, ${s.opacity * 0.3})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${s.opacity * 0.7})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = s.size * 0.8;
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();

          // Bright head
          ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${s.opacity})`;
          ctx.shadowBlur = s.size * 8;
          ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();

          // Inner glow
          ctx.shadowBlur = s.size * 4;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${s.opacity * 0.6})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      };

      drawTrail(shootingStars);
      drawTrail(comets);
    };

    animationRef.current = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
};

export default StarfieldBackground;
