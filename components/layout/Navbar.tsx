"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCommandPalette } from "@/components/providers/CommandPaletteProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { open } = useCommandPalette();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  // Scroll spy — drives the sliding pill in the desktop nav.
  useEffect(() => {
    if (!isHome) return;

    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5, 0.75] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  // Lock the page while the mobile sheet is open.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const resolveHref = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-[60]"
      >
        <div
          className={cn(
            "transition-all duration-500 ease-swift",
            scrolled
              ? "border-b border-line/70 bg-bg/70 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/55"
              : "border-b border-transparent bg-transparent"
          )}
        >
          <nav
            aria-label="Primary"
            className={cn(
              "shell flex items-center justify-between transition-all duration-500 ease-swift",
              scrolled ? "h-16" : "h-[var(--header-h)]"
            )}
          >
            {/* Monogram */}
            <Link
              href="/"
              className="group flex items-center gap-3"
              aria-label={`${site.name} — home`}
            >
              <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl border border-line bg-elevated/80">
                <span className="absolute inset-0 bg-gradient-to-br from-accent/25 to-accent2/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="relative font-display text-sm italic text-fg">
                  {site.initials}
                </span>
              </span>
              <span className="hidden flex-col leading-none sm:flex">
                <span className="text-sm font-medium tracking-tight text-fg">{site.name}</span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-label text-subtle">
                  {site.role}
                </span>
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden items-center gap-1 rounded-full border border-line/70 bg-surface/40 p-1 backdrop-blur-md lg:flex">
              {navLinks.map((link) => {
                const isActive = isHome && activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={resolveHref(link.href)}
                    className={cn(
                      "relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-300",
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-line bg-elevated"
                      />
                    ) : null}
                    <span className="relative">{link.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={open}
                aria-label="Open command palette"
                className="hidden items-center gap-2 rounded-full border border-line/80 bg-surface/50 py-1.5 pl-3 pr-1.5 text-xs text-muted transition-colors duration-300 hover:border-accent/50 hover:text-fg md:inline-flex"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                Search
                <kbd className="rounded-full border border-line bg-elevated px-2 py-0.5 font-mono text-[9px] text-subtle">
                  {isMac ? "⌘" : "Ctrl"} K
                </kbd>
              </button>

              <ThemeToggle />

              <Magnetic className="hidden md:inline-flex" strength={0.25}>
                <a
                  href={resolveHref("#contact")}
                  className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2 text-xs font-medium text-bg transition-opacity duration-300 hover:opacity-90"
                >
                  Let&rsquo;s talk
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-accent" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                </a>
              </Magnetic>

              {/* Mobile trigger */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                className="relative grid h-9 w-9 place-items-center rounded-full border border-line/80 bg-surface/50 text-fg lg:hidden"
              >
                <span className="relative block h-3 w-4">
                  <motion.span
                    animate={menuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="absolute left-0 top-0 block h-[1.5px] w-4 bg-current"
                  />
                  <motion.span
                    animate={menuOpen ? { opacity: 0, x: 6 } : { opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-[5px] block h-[1.5px] w-4 bg-current"
                  />
                  <motion.span
                    animate={menuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="absolute left-0 top-[10px] block h-[1.5px] w-4 bg-current"
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[55] bg-bg/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="shell flex h-full flex-col justify-center gap-10 pb-16 pt-24">
              <ul className="space-y-1">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.5, delay: 0.06 * index, ease: EASE }}
                    className="border-b border-line/60"
                  >
                    <a
                      href={resolveHref(link.href)}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline justify-between py-4 text-3xl font-semibold tracking-tight text-fg"
                    >
                      {link.label}
                      <span className="font-mono text-2xs text-subtle">
                        0{index + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
                className="space-y-4"
              >
                <a
                  href={`mailto:${site.email}`}
                  className="btn-primary w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  {site.email}
                </a>
                <div className="flex flex-wrap gap-2">
                  {site.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="chip"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
