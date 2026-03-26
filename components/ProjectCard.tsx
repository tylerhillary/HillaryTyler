"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type ProjectCardProps = {
  title: string;
  period?: string;
  summary: string;
  stack: string[];
  highlights?: string[];
  href: string;
};

export default function ProjectCard({
  title,
  period,
  summary,
  stack,
  highlights = [],
  href
}: ProjectCardProps) {
  const isExternal = href.startsWith("http");

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-6"
    >
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-zinc-100">{title}</h3>
        {period ? (
          <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">{period}</p>
        ) : null}
        <p className="text-sm leading-relaxed text-zinc-300">{summary}</p>
        {highlights.length > 0 ? (
          <ul className="space-y-1 text-xs text-zinc-400">
            {highlights.slice(0, 2).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-[6px] h-1 w-1 rounded-full bg-zinc-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <ul className="flex flex-wrap gap-2">
          {stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-300"
            >
              {item}
            </li>
          ))}
        </ul>
        {isExternal ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex text-xs uppercase tracking-[0.14em] text-zinc-200 transition hover:text-white"
          >
            Open Details
          </a>
        ) : (
          <Link
            href={href}
            className="inline-flex text-xs uppercase tracking-[0.14em] text-zinc-200 transition hover:text-white"
          >
            Open Details
          </Link>
        )}
      </div>
    </motion.article>
  );
}
