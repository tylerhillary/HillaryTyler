import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found"
};

export default function NotFound() {
  return (
    <main className="flex min-h-[80svh] items-center justify-center px-5 py-32">
      <div className="text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 text-6xl font-semibold tracking-[-0.04em] text-fg sm:text-8xl">
          Lost the{" "}
          <span className="bg-gradient-to-r from-accent to-accent2 bg-clip-text font-display italic text-transparent">
            thread
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-pretty leading-relaxed text-muted">
          This page doesn&rsquo;t exist — or it moved somewhere more sensible. Head back and pick up
          from the work.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
          <Link href="/#work" className="btn-ghost">
            View selected work
          </Link>
        </div>
      </div>
    </main>
  );
}
