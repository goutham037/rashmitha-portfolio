"use client";

import { useEffect, useRef } from "react";

type Drop = {
  x: number;
  y: number;
  vy: number;
  len: number;
  w: number;
  alpha: number;
  layer: number;
};

type Particle =
  | {
      kind: "dot";
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      r: number;
    }
  | {
      kind: "ring";
      x: number;
      y: number;
      life: number;
      maxLife: number;
      maxR: number;
    };

type RealisticRainCanvasProps = {
  active: boolean;
  intensity?: number;
  groundRatio?: number;
};

export function RealisticRainCanvas({
  active,
  intensity = 1,
  groundRatio = 0.76,
}: RealisticRainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let groundY = 0;
    let drops: Drop[] = [];
    let particles: Particle[] = [];
    let raf = 0;
    let wind = 0.45;
    let windTarget = 0.45;
    let time = 0;

    const spawnDrop = (scatter = false): Drop => {
      const roll = Math.random();
      const layer = roll > 0.88 ? 2 : roll > 0.5 ? 1 : 0;
      const layerMul = layer === 2 ? 1.55 : layer === 1 ? 1 : 0.62;
      const inten = intensityRef.current;

      return {
        x: Math.random() * w,
        y: scatter ? Math.random() * h : -30 - Math.random() * h * 0.6,
        vy: (16 + Math.random() * 22) * layerMul * inten,
        len: (14 + Math.random() * 28) * layerMul,
        w: (layer === 2 ? 2.4 : layer === 1 ? 1.5 : 0.9) * (0.85 + inten * 0.15),
        alpha:
          (layer === 2 ? 0.62 : layer === 1 ? 0.38 : 0.16) *
          Math.min(inten, 1.15),
        layer,
      };
    };

    const initDrops = () => {
      const mobile = w < 768;
      const density = mobile ? 11000 : 6500;
      const count = Math.floor((w * h) / density);
      const min = mobile ? 50 : 100;
      const max = mobile ? 160 : 380;
      const capped = Math.min(Math.max(count, min), max);
      drops = Array.from({ length: capped }, () => spawnDrop(true));
    };

    const spawnSplash = (x: number, y: number, heavy: boolean) => {
      const n = heavy ? 14 : 4 + Math.floor(Math.random() * 5);
      for (let i = 0; i < n; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * (heavy ? 2 : 1.1);
        const speed = (heavy ? 2.8 : 1.2) + Math.random() * (heavy ? 6 : 2.5);
        particles.push({
          kind: "dot",
          x,
          y,
          vx: Math.cos(angle) * speed + wind * 0.6,
          vy: Math.sin(angle) * speed - 0.5,
          life: 0,
          maxLife: 10 + Math.random() * (heavy ? 22 : 14),
          r: heavy ? 0.8 + Math.random() * 2.2 : 0.4 + Math.random() * 1.1,
        });
      }
      if (heavy) {
        particles.push({
          kind: "ring",
          x,
          y,
          life: 0,
          maxLife: 28,
          maxR: 8 + Math.random() * 22,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      groundY = h * groundRatio;
      initDrops();
    };

    const drawWetSurface = () => {
      const glow = ctx.createLinearGradient(0, groundY - 60, 0, h);
      glow.addColorStop(0, "rgba(140, 200, 230, 0)");
      glow.addColorStop(0.35, "rgba(120, 190, 220, 0.12)");
      glow.addColorStop(1, "rgba(29, 158, 117, 0.2)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, groundY - 30, w, h - groundY + 30);

      ctx.strokeStyle = "rgba(200, 235, 255, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w, groundY);
      ctx.stroke();

      const shimmer = 0.04 + Math.sin(time * 0.04) * 0.02;
      ctx.fillStyle = `rgba(255, 255, 255, ${shimmer})`;
      ctx.fillRect(0, groundY, w, 2);
    };

    const draw = () => {
      time++;
      wind += (windTarget - wind) * 0.02;
      windTarget = 0.35 + Math.sin(time * 0.008) * 0.35;

      ctx.clearRect(0, 0, w, h);
      drawWetSurface();

      particles = particles.filter((p) => {
        p.life++;
        const t = p.life / p.maxLife;

        if (p.kind === "dot") {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.22;
          ctx.beginPath();
          ctx.fillStyle = `rgba(215, 240, 255, ${(1 - t) * 0.85})`;
          ctx.arc(p.x, p.y, p.r * (1 - t * 0.4), 0, Math.PI * 2);
          ctx.fill();
        } else {
          const r = p.maxR * t;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(200, 235, 255, ${(1 - t) * 0.55})`;
          ctx.lineWidth = 1.5 * (1 - t);
          ctx.ellipse(p.x, p.y, r * 1.6, r * 0.45, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        return p.life < p.maxLife;
      });

      const sorted = [...drops].sort((a, b) => a.layer - b.layer);

      for (const d of sorted) {
        d.y += d.vy;
        d.x += wind * (0.4 + d.layer * 0.35);

        if (d.y >= groundY) {
          const heavy = d.layer === 2 || (d.layer === 1 && Math.random() < 0.12);
          if (heavy || Math.random() < 0.06) {
            spawnSplash(d.x, groundY, heavy);
          }
          Object.assign(d, spawnDrop());
          continue;
        }

        const tailX = d.x - wind * (2.5 + d.layer);
        const tailY = d.y - d.len;

        const grad = ctx.createLinearGradient(tailX, tailY, d.x, d.y);
        grad.addColorStop(0, "rgba(160, 210, 240, 0)");
        grad.addColorStop(0.45, `rgba(190, 228, 248, ${d.alpha * 0.35})`);
        grad.addColorStop(1, `rgba(235, 250, 255, ${d.alpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = d.w;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(d.x, d.y);
        ctx.stroke();

        if (d.layer >= 1) {
          ctx.fillStyle = `rgba(255, 255, 255, ${d.alpha * 0.75})`;
          ctx.beginPath();
          ctx.ellipse(d.x, d.y + 1, d.w * 0.7, d.w * 1.5, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [active, groundRatio]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="realistic-rain-canvas pointer-events-none absolute inset-0 z-[2]"
      aria-hidden
    />
  );
}
