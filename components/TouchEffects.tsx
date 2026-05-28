"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import {
  touchFadeLerp,
  touchRingLerp,
  touchRingSizeLerp,
  touchTrailFadeMs,
  touchTrailLength,
} from "@/lib/interaction-presets";

type TrailPoint = { x: number; y: number; t: number };

function subscribePointer(cb: () => void) {
  const mq = window.matchMedia("(pointer: coarse)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getPointerCoarse() {
  return window.matchMedia("(pointer: coarse)").matches;
}

function getServerPointerCoarse() {
  return false;
}

export function TouchEffects() {
  const reduceMotion = useReducedMotion();
  const isCoarse = useSyncExternalStore(
    subscribePointer,
    getPointerCoarse,
    getServerPointerCoarse,
  );
  const enabled = isCoarse && !reduceMotion;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ripplesRef = useRef<HTMLDivElement>(null);
  const trail = useRef<TrailPoint[]>([]);
  const touch = useRef({ x: -100, y: -100, active: false });
  const ring = useRef({ x: -100, y: -100 });
  const ringSize = useRef(38);
  const targetRingSize = useRef(38);
  const ringAlpha = useRef(0);
  const targetRingAlpha = useRef(0);
  const lastRippleAt = useRef(0);
  const raf = useRef(0);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("touch-enhanced");

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const spawnRipple = (x: number, y: number, soft = false) => {
      const now = performance.now();
      if (now - lastRippleAt.current < 140 && !soft) return;
      lastRippleAt.current = now;

      const el = document.createElement("span");
      el.className = soft ? "touch-ripple touch-ripple--soft" : "touch-ripple";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      ripplesRef.current?.appendChild(el);
      window.setTimeout(() => el.remove(), 1200);
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;

      touch.current = { x: t.clientX, y: t.clientY, active: true };
      ring.current.x = t.clientX;
      ring.current.y = t.clientY;
      targetRingAlpha.current = 0.75;

      spawnRipple(t.clientX, t.clientY, true);

      const target = document.elementFromPoint(t.clientX, t.clientY) as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [data-cursor-hover], [data-touch-hover], .card-hover, .skill-pill, .water-btn",
      ) as HTMLElement | null;
      targetRingSize.current = interactive ? 48 : 40;
      if (interactive) {
        interactive.classList.add("is-touch-pressed");
        interactive.addEventListener(
          "touchend",
          () => interactive.classList.remove("is-touch-pressed"),
          { once: true },
        );
        interactive.addEventListener(
          "touchcancel",
          () => interactive.classList.remove("is-touch-pressed"),
          { once: true },
        );
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;

      touch.current = { x: t.clientX, y: t.clientY, active: true };
      const now = performance.now();
      const last = trail.current[trail.current.length - 1];
      const dist = last ? Math.hypot(t.clientX - last.x, t.clientY - last.y) : 999;

      if (dist > 5) {
        trail.current.push({ x: t.clientX, y: t.clientY, t: now });
        if (trail.current.length > touchTrailLength) {
          trail.current = trail.current.slice(-touchTrailLength);
        }
      }
    };

    const onTouchEnd = () => {
      touch.current.active = false;
      targetRingSize.current = 38;
      targetRingAlpha.current = 0;
    };

    const drawTrail = (ctx: CanvasRenderingContext2D, now: number) => {
      const points = trail.current.filter((p) => now - p.t < touchTrailFadeMs);
      trail.current = points;
      if (points.length < 2) return;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        const age = now - p1.t;
        const fade = 1 - age / touchTrailFadeMs;
        const progress = i / points.length;
        const alpha = fade * progress * 0.22;

        if (alpha < 0.01) continue;

        const steps = 4;
        for (let s = 0; s < steps; s++) {
          const t0 = s / steps;
          const t1 = (s + 1) / steps;
          const ax = p0.x + (p1.x - p0.x) * t0;
          const ay = p0.y + (p1.y - p0.y) * t0;
          const bx = p0.x + (p1.x - p0.x) * t1;
          const by = p0.y + (p1.y - p0.y) * t1;

          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.strokeStyle = `rgba(126, 200, 210, ${alpha})`;
          ctx.lineWidth = 2.5 + progress * 1.5;
          ctx.stroke();
        }
      }
    };

    const loop = (now: number) => {
      if (touch.current.active) {
        ring.current.x += (touch.current.x - ring.current.x) * touchRingLerp;
        ring.current.y += (touch.current.y - ring.current.y) * touchRingLerp;
      }

      ringSize.current += (targetRingSize.current - ringSize.current) * touchRingSizeLerp;
      ringAlpha.current +=
        (targetRingAlpha.current - ringAlpha.current) * touchFadeLerp;

      const visible = ringAlpha.current > 0.02;

      if (ringRef.current) {
        const s = ringSize.current;
        const a = ringAlpha.current;
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%) scale(${0.96 + a * 0.04})`;
        ringRef.current.style.width = `${s}px`;
        ringRef.current.style.height = `${s}px`;
        ringRef.current.style.opacity = `${a * 0.55}`;
      }

      if (glowRef.current) {
        const s = ringSize.current * 1.35;
        glowRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
        glowRef.current.style.width = `${s}px`;
        glowRef.current.style.height = `${s}px`;
        glowRef.current.style.opacity = `${ringAlpha.current * 0.35}`;
      }

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (ctx && canvas && visible) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawTrail(ctx, now);
      } else if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      raf.current = requestAnimationFrame(loop);
    };

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    raf.current = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("touch-enhanced");
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      cancelAnimationFrame(raf.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9997] touch-none"
        aria-hidden
      />
      <div
        ref={ripplesRef}
        className="pointer-events-none fixed inset-0 z-[9996] overflow-hidden touch-none"
        aria-hidden
      />
      <div
        ref={glowRef}
        className="touch-glow pointer-events-none fixed left-0 top-0 z-[9997] will-change-transform"
        aria-hidden
      />
      <div
        ref={ringRef}
        className="touch-ring pointer-events-none fixed left-0 top-0 z-[9998] will-change-transform"
        aria-hidden
      />
    </>
  );
}
