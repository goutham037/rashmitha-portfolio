"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import {
  cursorDotLerp,
  cursorRingLerp,
  cursorTrailFadeMs,
  cursorTrailLength,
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
  return true;
}

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const isCoarse = useSyncExternalStore(
    subscribePointer,
    getPointerCoarse,
    getServerPointerCoarse,
  );
  const enabled = !isCoarse && !reduceMotion;
  const hoveringRef = useRef(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const dot = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const ringSize = useRef(32);
  const targetRingSize = useRef(32);
  const ringFill = useRef(0);
  const targetRingFill = useRef(0);
  const trail = useRef<TrailPoint[]>([]);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("interactive");

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      const now = performance.now();
      const last = trail.current[trail.current.length - 1];
      const dist = last
        ? Math.hypot(e.clientX - last.x, e.clientY - last.y)
        : 999;
      if (dist > 1.5) {
        trail.current.push({ x: e.clientX, y: e.clientY, t: now });
        if (trail.current.length > cursorTrailLength) {
          trail.current = trail.current.slice(-cursorTrailLength);
        }
      }
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const interactive = t.closest(
        "a, button, [data-cursor-hover], [data-touch-hover], .card-hover, .skill-pill, .water-btn",
      );
      const hover = !!interactive;
      hoveringRef.current = hover;
      targetRingSize.current = hover ? 46 : 32;
      targetRingFill.current = hover ? 1 : 0;
    };

    const drawTrail = (ctx: CanvasRenderingContext2D, now: number) => {
      const points = trail.current.filter((p) => now - p.t < cursorTrailFadeMs);
      trail.current = points;
      if (points.length < 2) return;

      for (let i = 1; i < points.length; i++) {
        const p0 = points[i - 1];
        const p1 = points[i];
        const age = now - p1.t;
        const t = 1 - age / cursorTrailFadeMs;
        const progress = i / points.length;
        const alpha = t * progress * 0.4;

        const mx = (p0.x + p1.x) / 2;
        const my = (p0.y + p1.y) / 2;

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(p0.x, p0.y, mx, my);
        ctx.quadraticCurveTo(p1.x, p1.y, p1.x, p1.y);
        ctx.strokeStyle = `rgba(29, 158, 117, ${alpha})`;
        ctx.lineWidth = 1 + progress * 0.5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      dot.current.x += (mouse.current.x - dot.current.x) * cursorDotLerp;
      dot.current.y += (mouse.current.y - dot.current.y) * cursorDotLerp;
      ring.current.x += (mouse.current.x - ring.current.x) * cursorRingLerp;
      ring.current.y += (mouse.current.y - ring.current.y) * cursorRingLerp;
      ringSize.current += (targetRingSize.current - ringSize.current) * 0.12;
      ringFill.current += (targetRingFill.current - ringFill.current) * 0.1;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.current.x}px, ${dot.current.y}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = hoveringRef.current ? "0" : "1";
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
        ringRef.current.style.width = `${ringSize.current}px`;
        ringRef.current.style.height = `${ringSize.current}px`;
        ringRef.current.style.backgroundColor = `rgba(29, 158, 117, ${ringFill.current * 0.09})`;
      }

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawTrail(ctx, now);
      }

      raf.current = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    raf.current = requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove("interactive");
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9997]"
        aria-hidden
      />
      <div
        ref={dotRef}
        className="cursor-dot pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform"
        aria-hidden
      />
      <div
        ref={ringRef}
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[9998] will-change-transform"
        aria-hidden
      />
    </>
  );
}
