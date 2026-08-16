"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { principles, site } from "@/lib/content";

const specs = [
  { label: "Currently", value: "Freelance engineering & mentoring" },
  { label: "Focus", value: "Full-stack product, security-minded" },
  { label: "Education", value: "B.Sc. Software Engineering" },
  { label: "Languages", value: "English — Advanced" },
  { label: "Status", value: "Open to full-stack roles" }
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="About"
          title="Five years of shipping —"
          accent="and the habits that stuck."
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-pretty text-lg leading-relaxed text-fg/90">
                I&rsquo;m a software engineer with experience across full-stack development,
                performance optimisation, and Python programming — the kind of work where the
                architecture, the delivery process, and the user experience all have to agree.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-5 text-pretty leading-relaxed text-muted">
                Most of my time has been spent building robust software against real
                organisational needs: reducing recurring issues through rigorous code review,
                strengthening encryption on sensitive data, and turning flows people abandoned
                into flows they finish. I lead projects with agile execution and clear
                communication, and I still write the code.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <figure className="mt-9 border-l-2 border-accent/60 pl-6">
                <blockquote className="text-pretty font-display text-xl italic leading-snug text-fg">
                  &ldquo;The interface is not what sits on top of the system — it is the only part
                  of the system anyone actually meets.&rdquo;
                </blockquote>
              </figure>
            </Reveal>

            {/* Principles */}
            <div className="mt-12 grid gap-3 sm:grid-cols-3">
              {principles.map((principle, index) => (
                <motion.article
                  key={principle.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative overflow-hidden rounded-2xl border border-line/80 bg-surface/40 p-5 transition-colors duration-500 hover:border-accent/40"
                >
                  <span className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-accent to-transparent transition-transform duration-700 ease-swift group-hover:scale-x-100" />
                  <span className="font-mono text-2xs text-subtle">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold tracking-tight text-fg">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{principle.body}</p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Spec sheet */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1} y={30}>
              <div className="card sticky top-28 p-6 shadow-card sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Profile</span>
                  <span className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-line" />
                    <span className="h-2 w-2 rounded-full bg-line" />
                    <span className="h-2 w-2 rounded-full bg-accent/70" />
                  </span>
                </div>

                <dl className="mt-6 divide-y divide-line/60">
                  {specs.map((spec, index) => (
                    <motion.div
                      key={spec.label}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.08 * index }}
                      className="flex items-baseline justify-between gap-6 py-3.5"
                    >
                      <dt className="font-mono text-2xs uppercase tracking-[0.12em] text-subtle">
                        {spec.label}
                      </dt>
                      <dd className="text-right text-sm text-fg">{spec.value}</dd>
                    </motion.div>
                  ))}
                </dl>

                <a
                  href="#contact"
                  className="btn-ghost mt-6 w-full justify-between text-sm"
                >
                  Start a conversation
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>

                <p className="mt-4 text-center font-mono text-2xs text-subtle">{site.email}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
