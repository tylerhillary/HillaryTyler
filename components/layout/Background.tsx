"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect } from "react";

/**
 * Fixed atmospheric layer behind every page:
 *   1. drifting aurora blobs
 *   2. a masked engineering grid
 *   3. a spotlight that follows the pointer
 *   4. film grain to kill gradient banding
 */
export function Background() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(-1000);
  const pointerY = useMotionValue(-1000);

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    const handleMove = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        pointerX.set(event.clientX);
        pointerY.set(event.clientY);
      });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMove);
    };
  }, [pointerX, pointerY, reduceMotion]);

  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${pointerX}px ${pointerY}px, rgb(var(--accent) / 0.07), transparent 70%)`;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base wash */}
      <div className="absolute inset-0 bg-bg" />

      {/* Aurora */}
      <div className="absolute -left-[18%] -top-[22%] h-[62vw] w-[62vw] animate-drift rounded-full bg-accent/20 blur-[120px] dark:bg-accent/25" />
      <div
        className="absolute -right-[14%] top-[12%] h-[48vw] w-[48vw] animate-drift rounded-full bg-accent2/15 blur-[130px]"
        style={{ animationDelay: "-9s" }}
      />
      <div
        className="absolute bottom-[-20%] left-[22%] h-[52vw] w-[52vw] animate-drift rounded-full bg-accent/10 blur-[140px]"
        style={{ animationDelay: "-17s" }}
      />

      {/* Grid, faded toward the edges */}
      <div
        className="absolute inset-0 grid-lines"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 60% at 50% 0%, black 10%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 60% at 50% 0%, black 10%, transparent 75%)"
        }}
      />

      {/* Pointer spotlight */}
      {reduceMotion ? null : (
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
      )}

      {/* Grain */}
      <div className="grain absolute inset-0" />
    </div>
  );
}
