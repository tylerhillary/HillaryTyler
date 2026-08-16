"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/content";

const featured = projects.filter((project) => project.featured);
const engagements = projects.filter((project) => !project.featured);

export function Work() {
  return (
    <section id="work" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Selected Work"
          title="Products built end to end,"
          accent="from model to interface."
          description="Two recent builds where the architecture decision and the interface decision were the same decision. Each links to a short case study."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        {/* Engagements */}
        <div className="mt-20">
          <div className="flex items-end justify-between gap-6 border-b border-line/70 pb-4">
            <h3 className="text-lg font-semibold tracking-tight text-fg">
              Professional engagements
            </h3>
            <span className="font-mono text-2xs uppercase tracking-label text-subtle">
              {engagements.length} roles
            </span>
          </div>

          <ul>
            {engagements.map((project, index) => (
              <motion.li
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group border-b border-line/60"
              >
                <Link
                  href={`/projects/${project.slug}/`}
                  data-cursor-label="Open"
                  className="relative flex flex-col gap-2 py-6 transition-colors duration-500 sm:flex-row sm:items-center sm:gap-8"
                >
                  {/* Hover wash */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-[-1.25rem] inset-y-0 -z-10 rounded-2xl bg-elevated/0 transition-colors duration-500 group-hover:bg-elevated/60"
                  />

                  <span className="w-10 shrink-0 font-mono text-2xs text-subtle">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="flex-1">
                    <span className="block text-base font-medium tracking-tight text-fg transition-transform duration-500 ease-swift group-hover:translate-x-1 sm:text-lg">
                      {project.shortTitle}
                    </span>
                    <span className="mt-1 block text-sm text-muted transition-transform duration-500 ease-swift group-hover:translate-x-1">
                      {project.tagline}
                    </span>
                  </span>

                  <span className="hidden w-40 shrink-0 font-mono text-2xs uppercase tracking-[0.12em] text-subtle md:block">
                    {project.category}
                  </span>

                  <span className="shrink-0 font-mono text-2xs uppercase tracking-[0.12em] text-subtle">
                    {project.period}
                  </span>

                  <span className="hidden h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-fg transition-all duration-500 ease-swift group-hover:border-accent group-hover:bg-accent group-hover:text-bg sm:grid">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
