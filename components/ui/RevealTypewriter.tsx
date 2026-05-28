"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Typewriter } from "@/components/ui/Typewriter";

type RevealTypewriterProps = {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  showCursor?: boolean;
  as?: "span" | "p" | "h2" | "h3";
  id?: string;
};

export function RevealTypewriter({
  text,
  className = "",
  speed = 26,
  delay = 0,
  showCursor = false,
  as: Tag = "span",
  id,
}: RevealTypewriterProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, {
    once: true,
    amount: 0.2,
    margin: "0px 0px -48px 0px",
  });
  const reduceMotion = useReducedMotion();
  const ready = reduceMotion || inView;
  const displayClass = Tag === "span" ? "inline" : "block";

  return (
    <Tag
      ref={ref as never}
      id={id}
      className={`${displayClass} ${className}`.trim()}
    >
      {!ready ? (
        <span className={`invisible ${displayClass} whitespace-pre-wrap`} aria-hidden>
          {text}
        </span>
      ) : reduceMotion ? (
        <span className={`${displayClass} whitespace-pre-wrap`}>{text}</span>
      ) : (
        <Typewriter
          text={text}
          speed={speed}
          delay={delay}
          showCursor={showCursor}
          className={`${displayClass} whitespace-pre-wrap`}
        />
      )}
    </Tag>
  );
}
