"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useState } from "react";
import { CartoonSpaceIntro } from "@/components/hero/CartoonSpaceIntro";
import { HeroPortrait } from "@/components/HeroPortrait";
import { WaterWaves } from "@/components/water/WaterWaves";
import { heroTechChips, siteConfig } from "@/lib/content";
import {
  heroWaterStagger,
  perspective,
  pop3D,
  staggerContainerFast,
  transition3D,
} from "@/lib/motion-presets";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);
  const ready = introDone || !!reduceMotion;

  const onIntroComplete = useCallback(() => setIntroDone(true), []);

  return (
    <section
      id="hero"
      className="section-water hero-water relative min-h-[100dvh] overflow-hidden pt-[72px]"
      aria-label="Introduction"
    >
      {!reduceMotion && !introDone ? (
        <CartoonSpaceIntro onComplete={onIntroComplete} />
      ) : null}

      <div className="water-ambient pointer-events-none absolute inset-0" aria-hidden />
      <WaterWaves className="z-[2] h-20 sm:h-28 md:h-32" />

      <div className="pointer-events-none absolute bottom-0 right-0 top-[72px] z-[8] hidden h-[calc(100dvh-72px)] w-1/2 md:block">
        {ready ? <HeroPortrait variant="desktop" reveal /> : null}
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 top-[72px] z-[7] hidden h-[calc(100dvh-72px)] w-[55%] max-w-2xl md:block"
        style={{
          background:
            "linear-gradient(90deg, var(--bg) 0%, var(--bg) 45%, rgba(248, 252, 251, 0.85) 70%, transparent 100%)",
        }}
        aria-hidden
      />

      <div
        className={`relative z-10 mx-auto flex min-h-[calc(100dvh-72px)] w-full max-w-6xl flex-col justify-center px-4 py-8 transition-opacity duration-1000 sm:px-6 sm:py-10 md:px-8 md:py-16 lg:py-20 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        {ready ? (
          <>
            <motion.div
              className="mb-6 w-full md:mb-8 md:hidden"
              initial="hidden"
              animate="visible"
              variants={pop3D}
              transition={transition3D}
            >
              <HeroPortrait variant="mobile" reveal embedded />
            </motion.div>

            <motion.div
              className="w-full max-w-xl md:max-w-[90%] lg:max-w-2xl"
              initial="hidden"
              animate="visible"
              variants={heroWaterStagger}
              style={{ perspective, transformStyle: "preserve-3d" }}
            >
              <motion.div
                variants={pop3D}
                transition={transition3D}
                className="water-chip mb-5 inline-flex w-fit max-w-full items-center gap-2 sm:mb-6"
              >
                <span className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />
                <span className="text-sm font-semibold">Open to Opportunities</span>
              </motion.div>

              <h1 className="sr-only">{siteConfig.name}</h1>

              <div className="font-display text-[clamp(2rem,9vw,3.75rem)] font-bold italic leading-[1.1] tracking-tight text-text">
                <motion.span variants={pop3D} transition={transition3D} className="block">
                  {siteConfig.nameLine1}
                </motion.span>
                <motion.span
                  variants={pop3D}
                  transition={transition3D}
                  className="mt-0.5 block text-accent-dark sm:mt-1"
                >
                  {siteConfig.nameLine2}
                </motion.span>
              </div>

              <motion.p
                variants={pop3D}
                transition={{ ...transition3D, delay: 0.05 }}
                className="mb-2 mt-3 text-base font-semibold text-text sm:mb-3 sm:mt-4 sm:text-lg md:text-xl"
              >
                {siteConfig.role}
              </motion.p>

              <motion.p
                variants={pop3D}
                transition={{ ...transition3D, delay: 0.08 }}
                className="mb-6 max-w-xl text-sm font-medium leading-relaxed text-muted sm:mb-8 sm:text-base"
              >
                {siteConfig.description}
              </motion.p>

              <motion.div
                variants={staggerContainerFast}
                className="mb-6 flex flex-wrap gap-2 sm:mb-8"
              >
                {heroTechChips.map((chip) => (
                  <motion.span
                    key={chip}
                    variants={pop3D}
                    transition={transition3D}
                    className="water-chip font-mono text-xs"
                    data-cursor-hover
                    data-touch-hover
                  >
                    {chip}
                  </motion.span>
                ))}
              </motion.div>

              <motion.div
                variants={pop3D}
                transition={transition3D}
                className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
              >
                <a
                  href="#projects"
                  className="water-btn water-btn--primary min-h-[44px] text-center"
                  data-cursor-hover
                  data-touch-hover
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="water-btn water-btn--ghost min-h-[44px] text-center"
                  data-cursor-hover
                  data-touch-hover
                >
                  Get in Touch
                </a>
              </motion.div>
            </motion.div>
          </>
        ) : null}
      </div>

      <div className="section-divider relative z-10 mx-auto max-w-6xl px-4 sm:px-6 md:px-8" aria-hidden />
    </section>
  );
}
