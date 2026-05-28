"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { defaultTransition, fadeUp, viewportOnce } from "@/lib/motion-presets";

type SectionScrollProps = {
  children: ReactNode;
  id: string;
  className?: string;
  ariaLabelledby?: string;
  ariaLabel?: string;
};

export function SectionScroll({
  children,
  id,
  className = "",
  ariaLabelledby,
  ariaLabel,
}: SectionScrollProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <section
        id={id}
        className={className}
        aria-labelledby={ariaLabelledby}
        aria-label={ariaLabel}
      >
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      className={className}
      aria-labelledby={ariaLabelledby}
      aria-label={ariaLabel}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeUp}
      transition={defaultTransition}
    >
      {children}
    </motion.section>
  );
}
