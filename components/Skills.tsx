"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/lib/content";
import { skillIconMap } from "@/lib/icons";
import { pop3D, transition3D, viewportOnce } from "@/lib/motion-presets";
import { LucideIconDisplay } from "@/components/ui/LucideIcon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionScroll } from "@/components/ui/SectionScroll";
import { SectionTypeHeader } from "@/components/ui/SectionTypeHeader";
import { Tilt3D } from "@/components/ui/Tilt3D";

export function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionScroll
      id="skills"
      className="section-water py-16 sm:py-20 md:py-28"
      ariaLabelledby="skills-heading"
    >
      <div className="relative z-[1] mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <SectionTypeHeader
          label="Skills"
          title="Tools & Technologies"
          titleId="skills-heading"
          description="Languages, libraries, and platforms I use regularly in coursework, personal projects, and lab work."
        />

        <ul className="mt-12 grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(150px,1fr))]">
          {skills.map((skill, i) => {
            const Icon = skillIconMap[skill.icon];
            return (
              <li key={skill.label}>
                <ScrollReveal delay={(i % 8) * 0.04} variant="pop3d">
                  <Tilt3D intensity={5}>
                    <motion.div
                      className="skill-pill flex items-center gap-2 rounded-[10px] border border-border bg-white px-4 py-3.5 text-sm font-bold text-text shadow-sm hover:border-accent"
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.9, rotateX: 8 }}
                      whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                      viewport={viewportOnce}
                      variants={pop3D}
                      transition={{
                        ...transition3D,
                        delay: (i % 8) * 0.04,
                      }}
                      data-cursor-hover
                      data-touch-hover
                    >
                      {Icon ? (
                        <LucideIconDisplay
                          icon={Icon}
                          size={18}
                          className="shrink-0 text-accent"
                        />
                      ) : null}
                      <span>{skill.label}</span>
                    </motion.div>
                  </Tilt3D>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="section-divider mx-auto mt-16 max-w-6xl px-6 md:px-8" aria-hidden />
    </SectionScroll>
  );
}
