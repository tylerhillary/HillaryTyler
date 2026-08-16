"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, experience } from "@/lib/content";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"]
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Experience"
          title="A track record built on"
          accent="delivery, not titles."
          description="Roles where the brief was to make software work better — for the business running it and the people using it."
        />

        <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Rail */}
          <div className="absolute left-[3px] top-2 h-[calc(100%-1rem)] w-px bg-line/70 sm:left-[11px]" />
          <motion.div
            aria-hidden
            style={reduceMotion ? { scaleY: 1 } : { scaleY: progress }}
            className="absolute left-[3px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-accent via-accent2 to-transparent sm:left-[11px]"
          />

          <ol className="space-y-4">
            {experience.map((entry, index) => (
              <motion.li
                key={`${entry.org}-${entry.period}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative"
              >
                {/* Node */}
                <span className="absolute -left-8 top-7 grid h-[7px] w-[7px] place-items-center sm:-left-12">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.15 + index * 0.06, type: "spring", stiffness: 320 }}
                    className="h-[7px] w-[7px] rounded-full bg-accent ring-4 ring-bg"
                  />
                  <span className="absolute h-[7px] w-[7px] animate-ping2 rounded-full bg-accent/60 opacity-0 group-hover:opacity-100" />
                </span>

                <article className="rounded-2xl border border-line/70 bg-surface/40 p-6 transition-all duration-500 ease-swift hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface/70 sm:p-7">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="text-lg font-semibold tracking-tight text-fg">{entry.role}</h3>
                    <span className="font-mono text-2xs uppercase tracking-[0.12em] text-subtle">
                      {entry.period}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-accent">{entry.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{entry.summary}</p>

                  <ul className="mt-5 grid gap-2.5">
                    {entry.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm text-muted">
                        <span className="mt-[9px] h-[3px] w-[3px] shrink-0 rounded-full bg-accent/70" />
                        <span className="text-pretty">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Credentials */}
        <div className="mt-20">
          <Reveal>
            <div className="flex items-end justify-between gap-6 border-b border-line/70 pb-4">
              <h3 className="text-lg font-semibold tracking-tight text-fg">Credentials</h3>
              <span className="font-mono text-2xs uppercase tracking-label text-subtle">
                Education &amp; certification
              </span>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {education.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl border border-line/70 bg-surface/40 p-6 transition-colors duration-500 hover:border-accent/40"
              >
                <span className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent/10 blur-2xl transition-opacity duration-500 group-hover:bg-accent/20" />
                <p className="eyebrow">{item.kind}</p>
                <h4 className="mt-3 text-base font-semibold tracking-tight text-fg">{item.title}</h4>
                <p className="mt-1.5 text-sm text-muted">{item.org}</p>
                <p className="mt-4 text-xs leading-relaxed text-subtle">{item.detail}</p>
                <p className="mt-5 border-t border-line/60 pt-4 font-mono text-2xs uppercase tracking-[0.12em] text-subtle">
                  {item.period}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
