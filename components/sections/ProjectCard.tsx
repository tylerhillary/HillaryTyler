"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ProjectVisual } from "@/components/sections/ProjectVisual";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Project } from "@/lib/content";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltCard
        className="h-full"
        spotlight={`${project.accent[0]}22`}
      >
        <Link
          href={`/projects/${project.slug}/`}
          data-cursor-label="View"
          className="card group/card flex h-full flex-col shadow-card transition-[transform,box-shadow,border-color] duration-500 ease-swift hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
        >
          {/* Signature glow */}
          <span
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full opacity-40 blur-3xl transition-opacity duration-700 group-hover/card:opacity-70"
            style={{
              background: `linear-gradient(120deg, ${project.accent[0]}, ${project.accent[1]})`
            }}
          />

          {/* Motif */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line/70 bg-elevated/40 text-fg">
            <div className="absolute inset-0 grid-lines opacity-40" />
            <div className="relative h-full w-full p-4 transition-transform duration-700 ease-swift group-hover/card:scale-[1.03]">
              <ProjectVisual slug={project.slug} accent={project.accent} />
            </div>
            <span className="absolute left-4 top-4 rounded-full border border-line/70 bg-bg/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted backdrop-blur">
              {project.category}
            </span>
          </div>

          {/* Body */}
          <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-2xs text-subtle">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-2xs uppercase tracking-[0.12em] text-subtle">
                {project.period}
              </span>
            </div>

            <h3 className="mt-4 text-balance text-xl font-semibold leading-snug tracking-tight text-fg sm:text-2xl">
              {project.shortTitle}
            </h3>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
              {project.tagline}
            </p>

            <ul className="mt-6 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 5).map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
              {project.stack.length > 5 ? (
                <li className="chip">+{project.stack.length - 5}</li>
              ) : null}
            </ul>

            <div className="mt-7 flex items-center justify-between border-t border-line/60 pt-5">
              <span className="text-sm font-medium text-fg">Read the case study</span>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-elevated/60 text-fg transition-all duration-500 ease-swift group-hover/card:border-accent group-hover/card:bg-accent group-hover/card:text-bg">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-500 ease-swift group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                  aria-hidden
                >
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </div>
          </div>
        </Link>
      </TiltCard>
    </motion.div>
  );
}
