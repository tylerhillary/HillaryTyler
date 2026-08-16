"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: ReactNode[];
  /** Seconds for one full loop. Longer = slower. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
};

/**
 * CSS-driven infinite ticker. The list is rendered twice and translated -50%,
 * which loops seamlessly and costs nothing on the main thread.
 */
export function Marquee({
  items,
  duration = 42,
  reverse = false,
  className,
  itemClassName
}: MarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div className={cn("mask-fade-x group relative overflow-hidden", className)}>
      <div
        className="flex w-max animate-marquee items-center gap-3 group-hover:[animation-play-state:paused]"
        style={
          {
            "--marquee-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal"
          } as CSSProperties
        }
      >
        {doubled.map((item, index) => (
          <span key={index} className={itemClassName} aria-hidden={index >= items.length}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
