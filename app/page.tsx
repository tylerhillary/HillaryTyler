"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import ProjectCard from "@/components/ProjectCard";
import { coreSkills, portfolioProjects } from "@/lib/portfolio-data";

const stackCloud = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Python",
  "TypeScript",
  "Software Architecture",
  "Mobile App Programming",
  "UI/UX Design",
  "Project Management",
  "Team Collaboration",
  "Next.js",
  "Java",
  "Flutter",
  "Firebase"
];

const timeline = [
  {
    year: "2019 - 2023",
    role: "Full Stack Software Developer",
    org: "Start Innovation Hub",
    note: "Built full-stack applications, improved performance, and led agile project delivery."
  },
  {
    year: "2021 - 2025",
    role: "B.Sc. Software Engineering",
    org: "Topfaith University, Mkpatak",
    note: "Combined academic foundation with practical software product execution."
  },
  {
    year: "2023 - 2024",
    role: "Full Stack Developer",
    org: "Joona Technologies",
    note: "Improved operations software, encryption quality, and contract-page user flow."
  },
  {
    year: "Ongoing",
    role: "Software Engineering Tutor",
    org: "Freelance",
    note: "Mentoring upcoming developers across engineering fundamentals and problem-solving."
  }
];

const education = [
  {
    title: "Bachelor of Science",
    subtitle: "Software Engineering",
    meta: "Topfaith University, Mkpatak",
    date: "Nov 2021 - Jul 2025"
  },
  {
    title: "Certification",
    subtitle: "Microsoft Excel",
    meta: "Professional Certification",
    date: "Completed"
  },
  {
    title: "Language",
    subtitle: "English (Advanced)",
    meta: "Professional Working Proficiency",
    date: "Fluent"
  }
];

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#stack", label: "Stack" },
  { href: "#journey", label: "Journey" }
];

function Section({
  children,
  className = "",
  ...rest
}: { children: ReactNode; className?: string } & Omit<HTMLMotionProps<"section">, "children">) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.section>
  );
}

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <main className="pb-20">
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="flex items-center justify-between py-4">
            <Link href="/" className="text-sm uppercase tracking-[0.2em] text-zinc-200 transition hover:text-white">
              Hillary Tyler
            </Link>

            <nav className="hidden items-center gap-6 text-xs uppercase tracking-[0.14em] text-zinc-400 md:flex">
              {navLinks.map((item) => (
                <a key={item.href} href={item.href} className="transition hover:text-zinc-100">
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="mailto:tylerhillary03@gmail.com"
              className="hidden rounded-full border border-zinc-700 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-zinc-200 transition hover:border-zinc-500 hover:text-white md:inline-flex"
            >
              Contact
            </a>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 text-zinc-200 transition hover:border-zinc-500 hover:text-white md:hidden"
            >
              <span className="sr-only">Menu</span>
              <span className="relative h-4 w-4">
                <span
                  className={`absolute left-0 top-[3px] h-[1.5px] w-4 bg-current transition ${isMobileMenuOpen ? "translate-y-[5px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute left-0 top-[8px] h-[1.5px] w-4 bg-current transition ${isMobileMenuOpen ? "opacity-0" : "opacity-100"}`}
                />
                <span
                  className={`absolute left-0 top-[13px] h-[1.5px] w-4 bg-current transition ${isMobileMenuOpen ? "-translate-y-[5px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>

          <div
            id="mobile-navigation"
            className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${isMobileMenuOpen ? "max-h-64 pb-5 opacity-100" : "max-h-0 pb-0 opacity-0"}`}
          >
            <nav className="grid gap-2 border-t border-zinc-800 pt-4 text-xs uppercase tracking-[0.14em] text-zinc-300">
              {navLinks.map((item) => (
                <a
                  key={`mobile-${item.href}`}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="rounded-lg px-3 py-2 transition hover:bg-zinc-900 hover:text-zinc-100"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="mailto:tylerhillary03@gmail.com"
                className="mt-2 inline-flex rounded-lg border border-zinc-700 px-3 py-2 text-zinc-200 transition hover:border-zinc-500 hover:text-zinc-100"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      <Section className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-5 pb-14 pt-12 sm:px-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-7">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Hillary Tyler</p>
          <h1 className="text-balance text-4xl font-semibold leading-tight text-zinc-100 sm:text-5xl lg:text-6xl">
            Software Engineer
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-300">
            I design and build production software with a focus on reliability, performance, and
            clarity.
          </p>
          <a
            href="#work"
            className="inline-flex rounded-full border border-zinc-700 px-6 py-2 text-xs uppercase tracking-[0.16em] text-zinc-200 transition hover:border-zinc-500"
          >
            View Work
          </a>
        </div>

        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-800 lg:col-span-5">
          <Image
            src="/images/profile.jpg"
            alt="Hillary Tyler profile portrait"
            width={900}
            height={1100}
            priority
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="h-full w-full object-cover"
          />
        </div>
      </Section>

      <Section id="work" className="mx-auto mt-10 w-full max-w-6xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Selected Projects</p>
        <h2 className="mt-2 text-3xl font-semibold text-zinc-100 sm:text-4xl">Projects & Impact</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {portfolioProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </Section>

      <Section id="skills" className="mx-auto mt-16 w-full max-w-6xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Core Skills</p>
        <h2 className="mt-2 text-3xl font-semibold text-zinc-100 sm:text-4xl">
          Javascript, Python, NextJs, React, Flutter, Java, TypeScript
        </h2>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {coreSkills.map((skill) => (
            <article key={skill} className="rounded-xl border border-zinc-800 p-5">
              <h3 className="text-lg font-medium text-zinc-100">{skill}</h3>
            </article>
          ))}
        </div>
      </Section>

      <Section id="stack" className="mx-auto mt-16 w-full max-w-6xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Tech Stack</p>
        <h2 className="mt-2 text-3xl font-semibold text-zinc-100 sm:text-4xl">Tools I Use</h2>
        <div className="marquee-wrap mt-7 border-y border-zinc-800 py-4">
          <div className="marquee-track">
            {[...stackCloud, ...stackCloud].map((tech, index) => (
              <span
                key={`${tech}-${index}`}
                className="rounded-full border border-zinc-800 px-4 py-1.5 text-xs uppercase tracking-[0.14em] text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section id="journey" className="mx-auto mt-16 w-full max-w-6xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Experience Timeline</p>
        <h2 className="mt-2 text-3xl font-semibold text-zinc-100 sm:text-4xl">Journey</h2>
        <div className="mt-7 space-y-4 border-l border-zinc-800 pl-6">
          {timeline.map((item) => (
            <article key={item.year + item.role} className="rounded-xl border border-zinc-800 p-5">
              <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">{item.year}</p>
              <h3 className="mt-2 text-lg font-medium text-zinc-100">{item.role}</h3>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-zinc-400">{item.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.note}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="mx-auto mt-16 w-full max-w-6xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Education</p>
        <h2 className="mt-2 text-3xl font-semibold text-zinc-100 sm:text-4xl">Credentials</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {education.map((item) => (
            <article key={item.subtitle} className="rounded-xl border border-zinc-800 p-5">
              <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">{item.title}</p>
              <h3 className="mt-2 text-lg font-medium text-zinc-100">{item.subtitle}</h3>
              <p className="mt-2 text-sm text-zinc-300">{item.meta}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.12em] text-zinc-400">{item.date}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="mx-auto mt-20 w-full max-w-6xl px-5 sm:px-8">
        <footer className="border-t border-zinc-800 pt-6">
          <div className="flex flex-col gap-4 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
            <p>Open to full-stack roles and collaboration.</p>
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.14em]">
              <a href="mailto:tylerhillary03@gmail.com" className="transition hover:text-zinc-100">
                Email
              </a>
              <a href="tel:08128204201" className="transition hover:text-zinc-100">
                Call
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="transition hover:text-zinc-100">
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </Section>
    </main>
  );
}
