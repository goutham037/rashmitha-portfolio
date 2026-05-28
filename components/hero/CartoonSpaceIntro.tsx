"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { RealisticRainCanvas } from "@/components/hero/RealisticRainCanvas";
import { WaterWaves } from "@/components/water/WaterWaves";

const WELCOME_MS = 3200;
const FADE_MS = 5600;
const DONE_MS = 7000;

type Phase = "blank" | "rain" | "welcome" | "fade" | "done";

type CartoonSpaceIntroProps = {
  onComplete: () => void;
};

export function CartoonSpaceIntro({ onComplete }: CartoonSpaceIntroProps) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("blank");
  const [rainIntensity, setRainIntensity] = useState(0.2);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      onComplete();
      return;
    }

    document.body.classList.add("hero-intro-active");

    const t1 = window.setTimeout(() => setPhase("rain"), 250);
    const t2 = window.setTimeout(() => setPhase("welcome"), WELCOME_MS);
    const t3 = window.setTimeout(() => setPhase("fade"), FADE_MS);
    const t4 = window.setTimeout(() => {
      setPhase("done");
      document.body.classList.remove("hero-intro-active");
      onComplete();
    }, DONE_MS);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      document.body.classList.remove("hero-intro-active");
    };
  }, [reduceMotion, onComplete]);

  useEffect(() => {
    if (phase !== "rain" && phase !== "welcome") return;

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const max = isMobile ? 0.95 : 1.2;
      const ramp = Math.min(max, 0.2 + elapsed / 2400);
      const fade =
        phase === "welcome"
          ? Math.max(0.35, 1 - elapsed / 2200)
          : 1;
      setRainIntensity(ramp * fade);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, isMobile]);

  if (reduceMotion || phase === "done") {
    return null;
  }

  const rainActive = phase !== "blank";
  const showWelcome = phase === "welcome" || phase === "fade";
  const isFading = phase === "fade";
  const stormy = phase === "blank" || phase === "rain";

  return (
    <motion.div
      className="water-intro fixed inset-0 z-[200] overflow-hidden"
      data-phase={phase}
      role="presentation"
      aria-label="Welcome introduction"
      aria-live="polite"
      animate={
        isFading
          ? { opacity: 0, scale: 1.02, filter: "blur(14px)" }
          : { opacity: 1, scale: 1, filter: "blur(0px)" }
      }
      transition={{ duration: 1.35, ease: [0.4, 0, 0.12, 1] }}
    >
      <div
        className={`water-intro-bg absolute inset-0 ${stormy ? "" : "water-intro-bg--clear"}`}
      />
      <div
        className={`water-intro-fog pointer-events-none absolute inset-0 z-[1] ${rainActive ? "water-intro-fog--on" : ""}`}
        aria-hidden
      />
      <div className="water-intro-vignette pointer-events-none absolute inset-0 z-[3]" />

      <RealisticRainCanvas
        active={rainActive}
        intensity={rainIntensity}
        groundRatio={isMobile ? 0.82 : 0.76}
      />

      <div className="water-intro-mist pointer-events-none absolute inset-0 z-[4]" aria-hidden />

      <div className="relative z-[5] flex h-full min-h-[100dvh] flex-col justify-end safe-pb">
        <div className="water-intro-content relative mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 pb-28 pt-20 sm:max-w-2xl sm:px-8 sm:pb-32">
          <AnimatePresence>
            {showWelcome ? (
              <motion.div
                className="water-welcome text-center"
                initial={{ opacity: 0, y: 32, filter: "blur(6px)" }}
                animate={
                  isFading
                    ? { opacity: 0, y: -12, filter: "blur(4px)" }
                    : { opacity: 1, y: 0, filter: "blur(0px)" }
                }
                transition={{ type: "spring", stiffness: 95, damping: 17 }}
              >
                <motion.p
                  className="water-welcome-eyebrow"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                >
                  Welcome to
                </motion.p>
                <motion.h1
                  className="water-welcome-title font-display"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.18,
                    type: "spring",
                    stiffness: 88,
                    damping: 14,
                  }}
                >
                  Rashmitha&apos;s Space
                </motion.h1>
                <motion.div
                  className="water-welcome-line"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.38, duration: 0.55 }}
                />
                <motion.p
                  className="water-welcome-tag"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isFading ? 0 : 0.88 }}
                  transition={{ delay: 0.48, duration: 0.45 }}
                >
                  AI · Data · Full-Stack
                </motion.p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="water-horizon relative z-[6]" aria-hidden>
          <WaterWaves className="h-16 sm:h-24" />
        </div>
      </div>

      {isFading ? (
        <motion.div
          className="pointer-events-none absolute inset-0 z-[10] bg-[var(--water-foam)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ duration: 0.5 }}
        />
      ) : null}
    </motion.div>
  );
}
