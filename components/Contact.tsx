"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GitBranch, Mail, UserRound } from "lucide-react";
import { siteConfig } from "@/lib/content";
import {
  fadeUp,
  perspective,
  rise3D,
  staggerContainer,
  defaultTransition,
  viewportOnce,
} from "@/lib/motion-presets";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionScroll } from "@/components/ui/SectionScroll";
import { Tilt3D } from "@/components/ui/Tilt3D";

const contactLinks = [
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: UserRound,
    external: true,
  },
  {
    label: "GitHub",
    href: siteConfig.github,
    icon: GitBranch,
    external: true,
  },
] as const;

export function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionScroll
      id="contact"
      className="section-water-alt py-16 sm:py-20 md:py-28"
      ariaLabelledby="contact-heading"
    >
      <div className="relative z-[1] mx-auto max-w-6xl px-4 text-center sm:px-6 md:px-8">
        {reduceMotion ? (
          <>
            <h2
              id="contact-heading"
              className="text-3xl font-bold tracking-tight text-text md:text-4xl"
            >
              Let&apos;s Connect
            </h2>
            <p className="mx-auto mt-4 max-w-lg font-medium leading-relaxed text-muted">
              Open to internships, collaborations, and conversations about data,
              AI, and software. The fastest way to reach me is email—I typically
              reply within a few days.
            </p>
          </>
        ) : (
          <motion.header
            className="perspective-wrap mx-auto max-w-lg"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            style={{ perspective }}
          >
            <motion.h2
              id="contact-heading"
              variants={rise3D}
              transition={defaultTransition}
              className="text-3xl font-bold tracking-tight text-text md:text-4xl"
              style={{ transformStyle: "preserve-3d" }}
            >
              Let&apos;s Connect
            </motion.h2>
            <motion.p
              variants={fadeUp}
              transition={{ ...defaultTransition, delay: 0.1 }}
              className="mx-auto mt-4 font-medium leading-relaxed text-muted"
            >
              Open to internships, collaborations, and conversations about data,
              AI, and software. The fastest way to reach me is email—I typically
              reply within a few days.
            </motion.p>
          </motion.header>
        )}

        <ScrollReveal className="mt-10" delay={0.15} variant="scale">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {contactLinks.map((link, i) => (
              <ScrollReveal key={link.label} delay={0.2 + i * 0.08} variant="pop3d">
                <Tilt3D intensity={6}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="water-btn water-btn--ghost inline-flex min-h-[44px] items-center gap-2 px-5 py-3"
                    data-cursor-hover
                    data-touch-hover
                  >
                    <link.icon size={18} strokeWidth={2} aria-hidden />
                    {link.label}
                  </a>
                </Tilt3D>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.35} variant="up">
          <footer className="mt-16 border-t border-border pt-8 text-sm font-semibold text-muted">
            {siteConfig.name} © {siteConfig.copyrightYear}
          </footer>
        </ScrollReveal>
      </div>
    </SectionScroll>
  );
}
