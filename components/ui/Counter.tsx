"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type CounterProps = {
  /** Accepts values like "5+", "50", "20" — digits animate, the rest is kept. */
  value: string;
  className?: string;
  duration?: number;
};

const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 3);

/** Counts up to the numeric part of `value` the first time it scrolls in. */
export function Counter({ value, className, duration = 1500 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

  const target = Number.parseInt(value.replace(/\D/g, ""), 10);
  const suffix = value.replace(/[\d]/g, "");
  const hasNumber = Number.isFinite(target);

  const [display, setDisplay] = useState(hasNumber ? 0 : 0);

  useEffect(() => {
    if (!inView || !hasNumber) return;
    if (reduceMotion) {
      setDisplay(target);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(EASE_OUT(progress) * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, hasNumber, inView, reduceMotion, target]);

  return (
    <span ref={ref} className={className}>
      {hasNumber ? display : value}
      {hasNumber ? suffix : null}
    </span>
  );
}
