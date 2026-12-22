"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  drift: number;
  phase: number;
  alpha: number;
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  const hidden =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/login");

  useEffect(() => {
    if (hidden) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // menshe snejinok na telefone chtobi ne laqalo
    const count = width < 768 ? 24 : 46;
    const flakes: (Flake & { star: boolean })[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.8 + Math.random() * 2.8,
      speedY: 0.45 + Math.random() * 0.9,
      drift: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.5 + Math.random() * 0.45,
      star: idx % 5 === 0,
    }));

    let tick = 0;

    const draw = () => {
      if (!document.hidden) {
        tick += 0.012;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          f.y += f.speedY;
          f.x += Math.sin(tick + f.phase) * f.drift;

          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x > width + 8) f.x = -8;
          if (f.x < -8) f.x = width + 8;

          if (f.star) {
            // malenkiye zvezdochki-snejinki
            const arm = f.r * 1.9;
            ctx.strokeStyle = `rgba(186, 230, 253, ${f.alpha * 0.85})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(f.x - arm, f.y);
            ctx.lineTo(f.x + arm, f.y);
            ctx.moveTo(f.x, f.y - arm);
            ctx.lineTo(f.x, f.y + arm);
            ctx.stroke();
          } else {
            // leqkiy qoluboy kontur chtobi bilo vidno i na belom fone
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r + 0.6, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(147, 197, 253, ${f.alpha * 0.32})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
            ctx.fill();
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [hidden]);

  if (hidden) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[45]"
    />
  );
}
