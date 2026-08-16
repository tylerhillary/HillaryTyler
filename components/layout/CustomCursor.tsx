"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

type CursorState = "default" | "interactive" | "labelled";

/**
 * Two-part cursor: a precise dot that tracks 1:1 and a ring that lags behind on
 * a spring. Only mounts for fine pointers with motion enabled — the native
 * cursor is hidden by a class this component adds, so it can never be lost.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduced.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const handleMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const hit = target?.closest<HTMLElement>(
        "a, button, [role='button'], input, textarea, select, [data-cursor]"
      );

      if (!hit) {
        setState("default");
        setLabel("");
        return;
      }

      const customLabel = hit.dataset.cursorLabel ?? "";
      setLabel(customLabel);
      setState(customLabel ? "labelled" : "interactive");
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize = state === "labelled" ? 68 : state === "interactive" ? 46 : 30;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        className="absolute rounded-full bg-fg"
        style={{ x, y, width: 6, height: 6, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && state !== "labelled" ? 1 : 0, scale: state === "interactive" ? 0.4 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="absolute flex items-center justify-center rounded-full border border-fg/40 backdrop-blur-[2px]"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor:
            state === "labelled" ? "rgb(var(--accent) / 0.92)" : "rgb(var(--accent) / 0)",
          borderColor:
            state === "default" ? "rgb(var(--fg) / 0.35)" : "rgb(var(--accent) / 0.9)"
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        <AnimatePresence>
          {state === "labelled" && label ? (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              className="font-mono text-[9px] uppercase tracking-[0.14em] text-bg"
            >
              {label}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
