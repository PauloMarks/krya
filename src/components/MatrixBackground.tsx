import { useEffect, useRef } from "react";

const MatrixBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();

    // Matrix characters (katakana, numbers, symbols)
    const matrixChars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789";
    const chars = matrixChars.split("");

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);

    // Array to track y position of each column
    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    const draw = () => {
      // More transparent fade for softer effect
      ctx.fillStyle = "rgba(10, 20, 12, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Random character
        const char = chars[Math.floor(Math.random() * chars.length)];

        // Calculate x position
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Softer green colors with lower opacity
        const green = Math.floor(80 + Math.random() * 60);
        const alpha = 0.15 + Math.random() * 0.2;
        ctx.fillStyle = `rgba(34, ${green}, 50, ${alpha})`;

        ctx.fillText(char, x, y);

        // Reset drop to top when it reaches bottom (less frequent)
        if (y > canvas.height && Math.random() > 0.99) {
          drops[i] = 0;
        }

        // Move drop down slower
        drops[i] += 0.5;
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    // Initial fill with dark background
    ctx.fillStyle = "rgba(10, 20, 12, 1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    draw();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 opacity-40"
      style={{ zIndex: 0 }}
    />
  );
};

export default MatrixBackground;
