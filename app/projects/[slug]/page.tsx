import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/sections/ProjectVisual";
import { Reveal } from "@/components/ui/Reveal";
import { getProject, projects, site } from "@/lib/content";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.shortTitle,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.summary,
      type: "article"
    }
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="pt-32">
      <article>
        {/* Header */}
        <header className="shell">
          <Reveal y={10} blur={false}>
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2 font-mono text-2xs uppercase tracking-label text-subtle transition-colors hover:text-fg"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
                aria-hidden
              >
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              All work
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="chip">{project.category}</span>
              <span className="font-mono text-2xs uppercase tracking-[0.12em] text-subtle">
                {project.period}
              </span>
            </div>

            <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-fg sm:text-5xl lg:text-[3.5rem]">
              {project.title}
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
              {project.tagline}
            </p>
          </Reveal>

          {/* Facts */}
          <Reveal delay={0.12}>
            <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-line/70 py-7 sm:grid-cols-4">
              {project.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-2xs uppercase tracking-[0.12em] text-subtle">
                    {fact.label}
                  </dt>
                  <dd className="mt-2 text-sm font-medium text-fg">{fact.value}</dd>
                </div>
              ))}
              <div>
                <dt className="font-mono text-2xs uppercase tracking-[0.12em] text-subtle">
                  Stack
                </dt>
                <dd className="mt-2 text-sm font-medium text-fg">
                  {project.stack.length} technologies
                </dd>
              </div>
            </dl>
          </Reveal>
        </header>

        {/* Motif band */}
        <section className="shell mt-14">
          <Reveal delay={0.05} y={30}>
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line/80 bg-surface/50 shadow-card">
              <span
                aria-hidden
                className="pointer-events-none absolute -top-28 left-1/2 h-56 w-2/3 -translate-x-1/2 rounded-full opacity-50 blur-3xl"
                style={{
                  background: `linear-gradient(120deg, ${project.accent[0]}, ${project.accent[1]})`
                }}
              />
              <span aria-hidden className="absolute inset-0 grid-lines opacity-40" />
              <div className="relative aspect-[2/1] w-full p-8 text-fg sm:p-14">
                <ProjectVisual slug={project.slug} accent={project.accent} />
              </div>
            </div>
          </Reveal>
        </section>

        {/* Narrative */}
        <section className="shell mt-20 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="eyebrow">The problem</h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-fg/90">
                {project.context}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="eyebrow mt-14">The approach</h2>
              <ol className="mt-6 space-y-5">
                {project.approach.map((step, index) => (
                  <li key={step} className="flex gap-5">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-elevated/60 font-mono text-2xs text-accent">
                      {index + 1}
                    </span>
                    <p className="text-pretty leading-relaxed text-muted">{step}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.12}>
              <h2 className="eyebrow mt-14">The outcome</h2>
              <ul className="mt-6 space-y-4">
                {project.outcome.map((item) => (
                  <li key={item} className="flex gap-4">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-1 shrink-0 text-accent"
                      aria-hidden
                    >
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                    <p className="text-pretty leading-relaxed text-muted">{item}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-14 border-l-2 border-accent/60 pl-6 text-pretty font-display text-xl italic leading-snug text-fg">
                {project.summary}
              </p>
            </Reveal>
          </div>

          {/* Aside */}
          <aside className="lg:col-span-4">
            <Reveal delay={0.1} y={28}>
              <div className="card sticky top-28 p-6 shadow-card">
                <p className="eyebrow">Built with</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>

                {project.links.length > 0 ? (
                  <div className="mt-7 border-t border-line/60 pt-6">
                    <p className="eyebrow">Links</p>
                    <div className="mt-4 space-y-2">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center justify-between rounded-xl border border-line/70 px-4 py-3 text-sm text-fg transition-colors duration-300 hover:border-accent/50"
                        >
                          {link.label}
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-subtle transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                            aria-hidden
                          >
                            <path d="M7 17 17 7M9 7h8v8" />
                          </svg>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="mt-7 border-t border-line/60 pt-6">
                  <p className="text-sm leading-relaxed text-muted">
                    Want the longer version of this story?
                  </p>
                  <a href={`mailto:${site.email}`} className="btn-primary mt-4 w-full text-sm">
                    Ask me about it
                  </a>
                </div>
              </div>
            </Reveal>
          </aside>
        </section>

        {/* Next */}
        <section className="shell mt-24">
          <Link
            href={`/projects/${nextProject.slug}/`}
            data-cursor-label="Next"
            className="group flex flex-col gap-4 rounded-[1.75rem] border border-line/80 bg-surface/40 p-8 transition-all duration-500 ease-swift hover:-translate-y-1 hover:border-accent/40 sm:flex-row sm:items-center sm:justify-between sm:p-10"
          >
            <div>
              <p className="eyebrow">Next project</p>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                {nextProject.shortTitle}
              </p>
              <p className="mt-2 text-sm text-muted">{nextProject.category}</p>
            </div>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-fg transition-all duration-500 ease-swift group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        </section>
      </article>
    </main>
  );
}
