"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { navLinks, projects, site } from "@/lib/content";
import { cn } from "@/lib/utils";

type Command = {
  id: string;
  label: string;
  group: "Navigate" | "Work" | "Connect" | "Preferences";
  hint?: string;
  keywords?: string;
  run: () => void;
};

type CommandPaletteProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * ⌘K / Ctrl+K launcher. Everything reachable by mouse is reachable here in two
 * keystrokes — navigation, case studies, contact actions and the theme.
 */
export function CommandPalette({ isOpen, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => onOpenChange(false), [onOpenChange]);

  const goToSection = useCallback(
    (hash: string) => {
      if (pathname === "/") {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/${hash}`);
      }
    },
    [pathname, router]
  );

  const commands = useMemo<Command[]>(() => {
    const navigation: Command[] = navLinks.map((link) => ({
      id: `nav-${link.href}`,
      label: link.label,
      group: "Navigate",
      hint: "Section",
      keywords: `section ${link.label}`,
      run: () => goToSection(link.href)
    }));

    const work: Command[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.shortTitle,
      group: "Work",
      hint: project.category,
      keywords: `${project.title} ${project.stack.join(" ")}`,
      run: () => router.push(`/projects/${project.slug}/`)
    }));

    const connect: Command[] = [
      {
        id: "email",
        label: "Send an email",
        group: "Connect",
        hint: site.email,
        keywords: "mail contact hire",
        run: () => {
          window.location.href = `mailto:${site.email}`;
        }
      },
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Connect",
        hint: "Clipboard",
        keywords: "copy mail address",
        run: () => {
          void navigator.clipboard?.writeText(site.email);
        }
      },
      {
        id: "call",
        label: "Call",
        group: "Connect",
        hint: site.phone,
        keywords: "phone telephone",
        run: () => {
          window.location.href = site.phoneHref;
        }
      },
      ...site.socials
        .filter((social) => social.label !== "Email")
        .map((social) => ({
          id: `social-${social.label}`,
          label: `Open ${social.label}`,
          group: "Connect" as const,
          hint: social.handle,
          keywords: social.label,
          run: () => window.open(social.href, "_blank", "noreferrer")
        }))
    ];

    const preferences: Command[] = [
      {
        id: "theme",
        label: `Switch to ${theme === "dark" ? "light" : "dark"} theme`,
        group: "Preferences",
        hint: "Appearance",
        keywords: "theme dark light mode appearance",
        run: toggleTheme
      },
      {
        id: "top",
        label: "Back to top",
        group: "Preferences",
        hint: "Scroll",
        keywords: "top home scroll",
        run: () => window.scrollTo({ top: 0, behavior: "smooth" })
      }
    ];

    return [...navigation, ...work, ...connect, ...preferences];
  }, [goToSection, router, theme, toggleTheme]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.hint ?? ""} ${command.keywords ?? ""}`
        .toLowerCase()
        .includes(needle)
    );
  }, [commands, query]);

  const grouped = useMemo(() => {
    const order: Command["group"][] = ["Navigate", "Work", "Connect", "Preferences"];
    return order
      .map((group) => ({ group, items: results.filter((item) => item.group === group) }))
      .filter((section) => section.items.length > 0);
  }, [results]);

  // Global shortcut: ⌘K / Ctrl+K toggles, "/" opens when not already typing.
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (isShortcut) {
        event.preventDefault();
        onOpenChange(!isOpen);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onOpenChange]);

  // Reset + lock scroll while open.
  useEffect(() => {
    if (!isOpen) return;
    setQuery("");
    setActiveIndex(0);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  const runCommand = (command: Command) => {
    close();
    // Let the exit animation start before navigation steals the frame.
    window.setTimeout(() => command.run(), 90);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const command = results[activeIndex];
      if (command) runCommand(command);
    }
  };

  let flatIndex = -1;

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh] sm:pt-[16vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-bg/70 backdrop-blur-md"
            onClick={close}
            aria-hidden
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onKeyDown={handleKeyDown}
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface/95 shadow-lift backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line/80 px-4">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="text-subtle"
                aria-hidden
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search sections, projects, contact…"
                aria-label="Search commands"
                className="w-full bg-transparent py-4 text-sm text-fg outline-none placeholder:text-subtle"
              />
              <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-2xs text-subtle sm:block">
                ESC
              </kbd>
            </div>

            <div ref={listRef} className="max-h-[46vh] overflow-y-auto overscroll-contain p-2">
              {grouped.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-subtle">
                  No matches for “{query}”.
                </p>
              ) : (
                grouped.map((section) => (
                  <div key={section.group} className="mb-1">
                    <p className="px-3 pb-1 pt-3 font-mono text-2xs uppercase tracking-label text-subtle">
                      {section.group}
                    </p>
                    {section.items.map((command) => {
                      flatIndex += 1;
                      const index = flatIndex;
                      const isActive = index === activeIndex;
                      return (
                        <button
                          key={command.id}
                          type="button"
                          data-index={index}
                          onMouseMove={() => setActiveIndex(index)}
                          onClick={() => runCommand(command)}
                          className={cn(
                            "flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                            isActive ? "bg-elevated text-fg" : "text-muted"
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={cn(
                                "h-1.5 w-1.5 rounded-full transition-colors",
                                isActive ? "bg-accent" : "bg-line"
                              )}
                            />
                            {command.label}
                          </span>
                          {command.hint ? (
                            <span className="truncate font-mono text-2xs text-subtle">
                              {command.hint}
                            </span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line/80 px-4 py-2.5 font-mono text-2xs text-subtle">
              <span>{results.length} results</span>
              <span className="hidden gap-3 sm:flex">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
