"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { easeOutQuart } from "@/lib/motion";

type CountUpProps = {
  end: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
};

export function CountUp({
  end,
  suffix = "",
  decimals = 0,
  duration = 1.2,
  className = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (reduceMotion || !isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      setDisplay(end * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [isInView, end, duration, reduceMotion]);

  const value = reduceMotion
    ? decimals > 0
      ? end.toFixed(decimals)
      : Math.floor(end).toString()
    : decimals > 0
      ? display.toFixed(decimals)
      : Math.floor(display).toString();

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
