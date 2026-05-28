"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  defaultTransition,
  fadeUp,
  perspective,
  rise3D,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion-presets";

type SectionTypeHeaderProps = {
  label: string;
  title: string;
  titleId: string;
  description?: string;
};

export function SectionTypeHeader({
  label,
  title,
  titleId,
  description,
}: SectionTypeHeaderProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <header>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
          {label}
        </p>
        <h2
          id={titleId}
          className="mt-3 text-3xl font-bold tracking-tight text-text md:text-4xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-2xl font-medium leading-relaxed text-muted">
            {description}
          </p>
        ) : null}
      </header>
    );
  }

  return (
    <motion.header
      className="perspective-wrap"
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer}
      style={{ perspective }}
    >
      <motion.p
        variants={fadeUp}
        transition={{ ...defaultTransition, duration: 0.55 }}
        className="font-mono text-xs font-semibold uppercase tracking-widest text-accent"
      >
        {label}
      </motion.p>
      <motion.h2
        id={titleId}
        variants={rise3D}
        transition={defaultTransition}
        className="mt-3 text-3xl font-bold tracking-tight text-text md:text-4xl"
        style={{ transformStyle: "preserve-3d" }}
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.08 }}
          className="mt-4 max-w-2xl font-medium leading-relaxed text-muted"
        >
          {description}
        </motion.p>
      ) : null}
    </motion.header>
  );
}
