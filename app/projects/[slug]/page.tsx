import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioProjects } from "@/lib/portfolio-data";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({
    slug: project.slug
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = portfolioProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen pb-20">
      <section className="mx-auto w-full max-w-4xl px-5 pt-10 sm:px-8">
        <div className="border-b border-zinc-800 pb-6">
          <Link href="/" className="text-xs uppercase tracking-[0.16em] text-zinc-400 transition hover:text-zinc-200">
            Back to Portfolio
          </Link>
          <h1 className="mt-5 text-3xl font-semibold text-zinc-100 sm:text-4xl">{project.title}</h1>
          {project.period ? (
            <p className="mt-3 text-xs uppercase tracking-[0.16em] text-zinc-500">{project.period}</p>
          ) : null}
        </div>

        <article className="mt-8 rounded-2xl border border-zinc-800 p-6">
          <p className="text-sm leading-relaxed text-zinc-300">{project.summary}</p>

          {project.highlights && project.highlights.length > 0 ? (
            <div className="mt-6">
              <h2 className="text-xs uppercase tracking-[0.16em] text-zinc-500">Highlights</h2>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-[8px] h-1 w-1 rounded-full bg-zinc-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-6">
            <h2 className="text-xs uppercase tracking-[0.16em] text-zinc-500">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </section>
    </main>
  );
}
