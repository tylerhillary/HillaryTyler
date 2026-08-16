"use client";

import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { navLinks, site } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-line/70 pb-10 pt-14">
      <div className="shell">
        <Reveal>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-sm">
              <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} — home`}>
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-elevated/80 font-display text-base italic text-fg">
                  {site.initials}
                </span>
                <span className="flex flex-col leading-none">
                  <span className="text-sm font-medium text-fg">{site.name}</span>
                  <span className="mt-1 font-mono text-[9px] uppercase tracking-label text-subtle">
                    {site.role}
                  </span>
                </span>
              </Link>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                Building reliable systems and interfaces that respect the people using them.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              <div>
                <p className="eyebrow">Sitemap</p>
                <ul className="mt-4 space-y-2.5 text-sm text-muted">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="link-underline transition-colors hover:text-fg">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="eyebrow">Elsewhere</p>
                <ul className="mt-4 space-y-2.5 text-sm text-muted">
                  {site.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target={social.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="link-underline transition-colors hover:text-fg"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="eyebrow">Direct</p>
                <ul className="mt-4 space-y-2.5 text-sm text-muted">
                  <li>
                    <a href={`mailto:${site.email}`} className="link-underline transition-colors hover:text-fg">
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <a href={site.phoneHref} className="link-underline transition-colors hover:text-fg">
                      {site.phone}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-4 border-t border-line/60 pt-6 text-2xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono uppercase tracking-[0.14em]">
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5 font-mono uppercase tracking-[0.14em]">
            <span>Built with Next.js &amp; Tailwind</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
            >
              Back to top
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
