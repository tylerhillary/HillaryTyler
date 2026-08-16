"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { RevealWords } from "@/components/ui/Reveal";
import { site, stats } from "@/lib/content";
import { Counter } from "@/components/ui/Counter";

const EASE = [0.22, 1, 0.36, 1] as const;

const ROLES = [
  "Full-Stack Engineer",
  "Systems Thinker",
  "Interface Craftsman",
  "Product Builder"
];

/** Cycles the role line with a masked vertical swap. */
function RotatingRole() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <span className="relative inline-flex h-5 min-w-[13rem] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="absolute inset-0 font-mono text-2xs uppercase tracking-label text-accent"
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-32 lg:pt-36"
    >
      <div className="shell w-full">
        <motion.div
          style={reduceMotion ? undefined : { y: contentY, opacity: fade }}
          className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10"
        >
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
              className="flex flex-wrap items-center gap-4"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-surface/50 px-3 py-1.5 backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                  {site.availability}
                </span>
              </span>
              <RotatingRole />
            </motion.div>

            <h1 className="mt-7 text-balance text-[2.6rem] font-semibold leading-[1.03] tracking-[-0.04em] text-fg sm:text-6xl lg:text-[4.15rem]">
              <RevealWords text={site.heroLine} immediate delay={0.25} />{" "}
              <RevealWords
                text={site.heroAccent}
                immediate
                delay={0.45}
                wordClassName="font-display font-normal italic text-transparent bg-clip-text bg-gradient-to-br from-accent via-accent2 to-accent"
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
              className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted"
            >
              {site.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.88 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={0.3}>
                <a href="#work" className="btn-primary group">
                  View selected work
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </Magnetic>

              <Magnetic strength={0.3}>
                <a href="#contact" className="btn-ghost">
                  Get in touch
                </a>
              </Magnetic>
            </motion.div>

            {/* Stat strip */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.05 }}
              className="mt-12 grid max-w-lg grid-cols-2 gap-x-6 gap-y-6 border-t border-line/60 pt-8 sm:grid-cols-4"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight text-fg">
                    <Counter value={stat.value} />
                  </dd>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, filter: "blur(16px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <motion.div style={reduceMotion ? undefined : { y: portraitY }} className="relative">
              {/* Glow frame */}
              <div className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-accent/25 via-transparent to-accent2/20 opacity-70 blur-2xl" />

              <div className="group relative overflow-hidden rounded-[1.75rem] border border-line/80 bg-surface/60 p-2 backdrop-blur-xl">
                <div className="relative overflow-hidden rounded-[1.35rem]">
                  <Image
                    src="/images/profile.jpg"
                    alt={`${site.name}, software engineer`}
                    width={900}
                    height={1100}
                    priority
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="h-full w-full scale-[1.02] object-cover transition-transform duration-[1.2s] ease-swift group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />

                  {/* Identity plate */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-line/60 bg-bg/70 px-4 py-3 backdrop-blur-xl">
                    <div>
                      <p className="text-sm font-medium text-fg">{site.name}</p>
                      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-label text-subtle">
                        {site.role}
                      </p>
                    </div>
                    <span className="font-display text-lg italic text-accent">{site.initials}</span>
                  </div>
                </div>
              </div>

              {/* Floating chips */}
              <motion.span
                animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-3 top-10 hidden rounded-xl border border-line bg-surface/85 px-3 py-2 font-mono text-2xs text-muted shadow-card backdrop-blur-xl sm:block"
              >
                &lt;TypeScript /&gt;
              </motion.span>
              <motion.span
                animate={reduceMotion ? undefined : { y: [0, 12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-4 bottom-24 hidden rounded-xl border border-line bg-surface/85 px-3 py-2 font-mono text-2xs text-muted shadow-card backdrop-blur-xl sm:block"
              >
                5 yrs shipping
              </motion.span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#work"
        aria-label="Scroll to work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        style={reduceMotion ? undefined : { opacity: fade }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="font-mono text-[9px] uppercase tracking-label text-subtle">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-accent"
          />
        </span>
      </motion.a>
    </section>
  );
}
