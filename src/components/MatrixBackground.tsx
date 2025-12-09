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
    const matrixChars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*()";
    const chars = matrixChars.split("");

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);

    // Array to track y position of each column
    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    // Array to track character brightness
    const brightness: number[] = [];
    for (let i = 0; i < columns; i++) {
      brightness[i] = Math.random();
    }

    const draw = () => {
      // Semi-transparent black to create fade effect
      ctx.fillStyle = "rgba(10, 25, 15, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        // Random character
        const char = chars[Math.floor(Math.random() * chars.length)];

        // Calculate x position
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Leading character is brighter (white-green)
        if (Math.random() > 0.98) {
          ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        } else {
          // Varying shades of green
          const green = Math.floor(150 + Math.random() * 105);
          const alpha = 0.6 + Math.random() * 0.4;
          ctx.fillStyle = `rgba(34, ${green}, 80, ${alpha})`;
        }

        ctx.fillText(char, x, y);

        // Glow effect for some characters
        if (Math.random() > 0.995) {
          ctx.shadowBlur = 15;
          ctx.shadowColor = "#22c55e";
          ctx.fillStyle = "rgba(34, 197, 94, 1)";
          ctx.fillText(char, x, y);
          ctx.shadowBlur = 0;
        }

        // Reset drop to top when it reaches bottom
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Move drop down
        drops[i]++;
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    // Initial fill with dark background
    ctx.fillStyle = "rgba(10, 25, 15, 1)";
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
      className="absolute inset-0"
      style={{ zIndex: 0 }}
    />
  );
};

export default MatrixBackground;
