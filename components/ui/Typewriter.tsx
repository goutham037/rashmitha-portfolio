"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type TypewriterProps = {
  text: string;
  delay?: number;
  speed?: number;
  className?: string;
  showCursor?: boolean;
  onComplete?: () => void;
};

export function Typewriter({
  text,
  delay = 0,
  speed = 42,
  className = "",
  showCursor = true,
  onComplete,
}: TypewriterProps) {
  const reduceMotion = useReducedMotion();
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <TypewriterAnimated
      text={text}
      delay={delay}
      speed={speed}
      className={className}
      showCursor={showCursor}
      onComplete={onComplete}
    />
  );
}

function TypewriterAnimated({
  text,
  delay,
  speed,
  className,
  showCursor,
  onComplete,
}: Required<
  Pick<TypewriterProps, "text" | "delay" | "speed" | "className" | "showCursor">
> &
  Pick<TypewriterProps, "onComplete">) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let index = 0;
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const startId = window.setTimeout(() => {
      intervalId = setInterval(() => {
        index += 1;
        setDisplayed(text.slice(0, index));
        if (index >= text.length) {
          if (intervalId) clearInterval(intervalId);
          setDone(true);
          onCompleteRef.current?.();
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(startId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, delay, speed]);

  return (
    <span className={className}>
      {displayed}
      {showCursor && !done && (
        <span
          className="ml-0.5 inline-block w-[2px] animate-pulse bg-accent align-middle"
          style={{ height: "0.85em" }}
          aria-hidden
        />
      )}
    </span>
  );
}
