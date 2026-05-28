"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { educationItems } from "@/lib/content";
import { defaultTransition, smoothEase, viewportOnce } from "@/lib/motion-presets";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionScroll } from "@/components/ui/SectionScroll";
import { SectionTypeHeader } from "@/components/ui/SectionTypeHeader";
import { Tilt3D } from "@/components/ui/Tilt3D";

export function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(timelineRef, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();

  return (
    <SectionScroll
      id="education"
      className="section-water py-16 sm:py-20 md:py-28"
      ariaLabelledby="education-heading"
    >
      <div className="relative z-[1] mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <SectionTypeHeader
          label="Education"
          title="Academic Journey"
          titleId="education-heading"
          description="A steady path from school foundations through intermediate MPC to specialised computer science and data science at the undergraduate level."
        />

        <div ref={timelineRef} className="relative mt-12 md:mt-16">
          <div className="absolute bottom-0 left-[7px] top-0 w-px overflow-hidden md:left-[11px]">
            <motion.div
              className="w-full bg-accent/40"
              initial={{ height: reduceMotion ? "100%" : "0%" }}
              animate={{
                height: lineInView || reduceMotion ? "100%" : "0%",
              }}
              transition={{ duration: 1.4, ease: smoothEase }}
            />
          </div>

          <ul className="space-y-8">
            {educationItems.map((item, i) => (
              <li key={item.institution} className="relative pl-10 md:pl-14">
                <motion.span
                  className="absolute left-0 top-6 z-10 h-3.5 w-3.5 rounded-full border-2 border-white bg-accent md:left-1"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={viewportOnce}
                  transition={{ ...defaultTransition, delay: i * 0.1 }}
                  aria-hidden
                />
                <ScrollReveal delay={i * 0.12} variant={i % 2 === 0 ? "tilt3d" : "right"}>
                  <Tilt3D intensity={5}>
                    <motion.article
                      className="card-hover rounded-[10px] border border-border border-l-[3px] border-l-accent bg-white p-6 shadow-[var(--card-shadow)]"
                      initial={reduceMotion ? false : { opacity: 0, y: 24, rotateX: 8 }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                      viewport={viewportOnce}
                      transition={{ ...defaultTransition, delay: i * 0.08 }}
                      data-cursor-hover
                      data-touch-hover
                    >
                      <p className="font-mono text-sm font-semibold text-accent">
                        {item.period}
                      </p>
                      <h3 className="mt-2 text-lg font-bold text-text">
                        {item.institution}
                      </h3>
                      <p className="mt-1 font-semibold text-muted">{item.degree}</p>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-muted">
                        {item.detail}
                      </p>
                      <span className="mt-4 inline-block rounded-md bg-badge-bg px-3 py-1 text-xs font-bold text-accent-dark">
                        {item.badge}
                      </span>
                    </motion.article>
                  </Tilt3D>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="section-divider mx-auto mt-16 max-w-6xl px-6 md:px-8" aria-hidden />
    </SectionScroll>
  );
}
