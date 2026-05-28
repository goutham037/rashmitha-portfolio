"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";
import { interactionSpring, tiltSpring, tiltSpringSoft } from "@/lib/interaction-presets";

type Tilt3DProps = {
  children: ReactNode;
  className?: string;
  intensity?: number;
};

export function Tilt3D({
  children,
  className = "",
  intensity = 5,
}: Tilt3DProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const scale = useSpring(1, tiltSpringSoft);

  const rotateX = useSpring(
    useTransform(py, [-0.5, 0.5], [intensity, -intensity]),
    tiltSpring,
  );
  const rotateY = useSpring(
    useTransform(px, [-0.5, 0.5], [-intensity, intensity]),
    tiltSpring,
  );

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    px.set(0);
    py.set(0);
    scale.set(1);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    scale.set(0.995);
  };

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={`preserve-3d ${className}`.trim()}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onPointerDown={onPointerDown}
      onPointerUp={() => scale.set(1)}
      onPointerCancel={() => scale.set(1)}
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: "preserve-3d",
      }}
      transition={interactionSpring}
    >
      {children}
    </motion.div>
  );
}
