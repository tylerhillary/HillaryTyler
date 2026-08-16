"use client";

import { motion } from "framer-motion";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups, toolbelt } from "@/lib/content";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <li className="group">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-fg">{name}</span>
        <span className="font-mono text-2xs text-subtle transition-colors duration-300 group-hover:text-accent">
          {level}%
        </span>
      </div>
      <div className="mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-line/70">
        <motion.div
          initial={{ width: "0%" }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
        />
      </div>
    </li>
  );
}

export function Skills() {
  const chips = toolbelt.map((tool) => (
    <span
      key={tool}
      className="inline-flex items-center rounded-full border border-line/80 bg-surface/50 px-4 py-2 text-xs font-medium text-muted transition-colors duration-300 hover:border-accent/50 hover:text-fg"
    >
      {tool}
    </span>
  ));

  return (
    <section id="skills" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Capabilities"
          title="The stack I reach for,"
          accent="and how deep it goes."
          description="Self-assessed depth across the tools and practices I use in production work — weighted by what I have actually shipped, not what I have read about."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 0.1}>
              <div className="card h-full p-6 shadow-card sm:p-8">
                <div className="flex items-baseline justify-between gap-4 border-b border-line/60 pb-5">
                  <h3 className="text-lg font-semibold tracking-tight text-fg">{group.title}</h3>
                  <p className="font-mono text-2xs uppercase tracking-[0.12em] text-subtle">
                    {group.caption}
                  </p>
                </div>
                <ul className="mt-6 space-y-5">
                  {group.skills.map((skill, index) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={index * 0.08}
                    />
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Toolbelt */}
        <div className="mt-14">
          <Reveal>
            <p className="eyebrow mb-6">Toolbelt</p>
          </Reveal>
          <div className="space-y-3">
            <Marquee items={chips} duration={46} />
            <Marquee items={[...chips].reverse()} duration={54} reverse />
          </div>
        </div>
      </div>
    </section>
  );
}
