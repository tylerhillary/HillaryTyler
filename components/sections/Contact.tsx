"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal, RevealWords } from "@/components/ui/Reveal";
import { site } from "@/lib/content";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-line/80 bg-surface/50 px-6 py-16 text-center shadow-card backdrop-blur-xl sm:px-12 sm:py-20">
          {/* Ambient */}
          <span
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[70%] -translate-x-1/2 rounded-full bg-gradient-to-r from-accent/30 to-accent2/25 blur-[90px]"
          />
          <span aria-hidden className="pointer-events-none absolute inset-0 grid-lines opacity-30" />

          <div className="relative">
            <Reveal y={12} blur={false}>
              <span className="inline-flex items-center gap-2 rounded-full border border-line/80 bg-bg/50 px-3 py-1.5 backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                  {site.availability}
                </span>
              </span>
            </Reveal>

            <h2 className="mx-auto mt-8 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-fg sm:text-5xl lg:text-6xl">
              <RevealWords text="Have something worth" />{" "}
              <RevealWords
                text="building well?"
                delay={0.1}
                wordClassName="font-display font-normal italic text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent2"
              />
            </h2>

            <Reveal delay={0.15}>
              <p className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-muted">
                Whether it&rsquo;s a product to ship, a system to untangle, or a team that needs
                another pair of hands — send the details and I&rsquo;ll tell you honestly whether
                I&rsquo;m the right fit.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Magnetic strength={0.3}>
                  <a href={`mailto:${site.email}`} className="btn-primary group text-[0.95rem]">
                    {site.email}
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    >
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </a>
                </Magnetic>

                <button type="button" onClick={copyEmail} className="btn-ghost relative text-[0.95rem]">
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-center gap-2 text-accent"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <path d="m5 13 4 4L19 7" />
                        </svg>
                        Copied
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-center gap-2"
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                          <rect x="9" y="9" width="12" height="12" rx="2.5" />
                          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                        </svg>
                        Copy address
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </Reveal>

            {/* Channels */}
            <Reveal delay={0.3}>
              <div className="mx-auto mt-14 grid max-w-3xl gap-3 sm:grid-cols-3">
                {[
                  { label: "Phone", value: site.phone, href: site.phoneHref },
                  ...site.socials
                    .filter((social) => social.label !== "Email")
                    .map((social) => ({
                      label: social.label,
                      value: social.handle,
                      href: social.href
                    }))
                ].map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group rounded-2xl border border-line/70 bg-bg/40 p-5 text-left transition-all duration-500 ease-swift hover:-translate-y-0.5 hover:border-accent/50"
                  >
                    <p className="font-mono text-2xs uppercase tracking-label text-subtle">
                      {channel.label}
                    </p>
                    <p className="mt-2 flex items-center justify-between gap-2 truncate text-sm text-fg">
                      <span className="truncate">{channel.value}</span>
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="shrink-0 text-subtle transition-all duration-500 ease-swift group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        aria-hidden
                      >
                        <path d="M7 17 17 7M9 7h8v8" />
                      </svg>
                    </p>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
