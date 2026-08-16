"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring
} from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees at the card's corners. */
  intensity?: number;
  /** rgb() string for the cursor spotlight. */
  spotlight?: string;
};

/**
 * Pointer-reactive surface: subtle 3D tilt plus a spotlight that tracks the
 * cursor. Both effects are driven by springs so the card settles instead of
 * snapping, and both are skipped entirely under reduced motion.
 */
export function TiltCard({
  children,
  className,
  intensity = 6,
  spotlight = "rgb(var(--accent) / 0.18)"
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(-9999);
  const pointerY = useMotionValue(-9999);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });

  const spotlightBackground = useMotionTemplate`radial-gradient(340px circle at ${pointerX}px ${pointerY}px, ${spotlight}, transparent 72%)`;

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || reduceMotion) return;

    const rect = node.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;

    pointerX.set(offsetX);
    pointerY.set(offsetY);

    if (event.pointerType !== "mouse") return;
    rotateY.set(((offsetX / rect.width) * 2 - 1) * intensity);
    rotateX.set(((offsetY / rect.height) * 2 - 1) * -intensity);
  };

  const handleLeave = () => {
    pointerX.set(-9999);
    pointerY.set(-9999);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
      className={cn("group/tilt relative preserve-3d", className)}
    >
      {children}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
        style={{ background: spotlightBackground }}
      />
    </motion.div>
  );
}
