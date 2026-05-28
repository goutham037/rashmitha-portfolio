"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { siteConfig } from "@/lib/content";
import {
  perspective,
  surfaceRiseHeavy,
  waterSpring,
} from "@/lib/motion-presets";

type HeroPortraitProps = {
  variant?: "mobile" | "desktop";
  embedded?: boolean;
  reveal?: boolean;
};

export function HeroPortrait({
  variant = "mobile",
  embedded = false,
  reveal = false,
}: HeroPortraitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scrollY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 20]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -3]);

  const riseProps =
    reveal && !reduceMotion && !embedded
      ? {
          initial: "hidden" as const,
          animate: "visible" as const,
          variants: surfaceRiseHeavy,
          transition: {
            ...waterSpring,
            delay: variant === "desktop" ? 0.2 : 0,
          },
        }
      : embedded || !reveal || reduceMotion
        ? {}
        : {
            initial: "hidden" as const,
            animate: "visible" as const,
            variants: surfaceRiseHeavy,
            transition: waterSpring,
          };

  const blendClass =
    variant === "desktop" ? "from-bg via-bg/60" : "from-bg/80";

  if (variant === "desktop") {
    return (
      <div
        ref={ref}
        className="relative h-full w-full overflow-hidden bg-photo-bg perspective-wrap"
      >
        <motion.div
          className="relative h-full min-h-[400px] w-full preserve-3d"
          {...riseProps}
          style={
            reduceMotion
              ? undefined
              : {
                  y: scrollY,
                  rotateY,
                  transformStyle: "preserve-3d",
                  perspective,
                }
          }
        >
          <Image
            src={siteConfig.heroImage}
            alt={`Portrait of ${siteConfig.name}`}
            fill
            priority
            sizes="50vw"
            className="object-cover object-[center_10%]"
          />
          <div
            className={`absolute inset-y-0 left-0 w-20 bg-gradient-to-r ${blendClass} to-transparent sm:w-28 lg:w-36`}
            aria-hidden
          />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="perspective-wrap relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-border bg-photo-bg shadow-[var(--card-shadow)] sm:aspect-[5/6]"
    >
      <motion.div
        className="relative h-full w-full preserve-3d"
        {...(embedded ? {} : riseProps)}
        style={
          reduceMotion
            ? undefined
            : { y: scrollY, rotateY, transformStyle: "preserve-3d", perspective }
        }
      >
        <Image
          src={siteConfig.heroImage}
          alt={`Portrait of ${siteConfig.name}`}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 90vw"
          className="object-cover object-[center_12%]"
        />
      </motion.div>
    </div>
  );
}
