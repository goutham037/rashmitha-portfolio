"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  defaultTransition,
  fadeUp,
  pop3D,
  rise3D,
  scaleIn,
  slideFromLeft,
  slideFromRight,
  transition3D,
  viewportOnce,
} from "@/lib/motion-presets";

type Variant = "up" | "scale" | "left" | "right" | "tilt3d" | "pop3d";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: Variant;
};

const variants = {
  up: fadeUp,
  scale: scaleIn,
  left: slideFromLeft,
  right: slideFromRight,
  tilt3d: rise3D,
  pop3d: pop3D,
};

const transitions = {
  up: defaultTransition,
  scale: defaultTransition,
  left: defaultTransition,
  right: defaultTransition,
  tilt3d: transition3D,
  pop3d: transition3D,
};

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const motionVariant = variant === "tilt3d" ? rise3D : variant === "pop3d" ? pop3D : variants[variant];
  const transition = transitions[variant] ?? defaultTransition;

  return (
    <motion.div
      className={`${variant === "tilt3d" || variant === "pop3d" ? "perspective-wrap preserve-3d " : ""}${className}`.trim()}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={motionVariant}
      transition={{ ...transition, delay }}
      style={
        variant === "tilt3d" || variant === "pop3d"
          ? { transformStyle: "preserve-3d" }
          : { willChange: "transform, opacity" }
      }
    >
      {children}
    </motion.div>
  );
}
