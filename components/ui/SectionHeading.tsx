"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal, RevealWords } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  /** Optional emphasis clause rendered in display serif italic. */
  accent?: string;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <Reveal y={12} blur={false}>
        <div
          className={cn(
            "flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-8 bg-gradient-to-r from-accent to-accent2" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>

      <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-fg sm:text-4xl md:text-[2.85rem]">
        <RevealWords text={title} />
        {accent ? (
          <>
            {" "}
            <RevealWords
              text={accent}
              delay={0.08}
              wordClassName="font-display font-normal italic text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent2"
            />
          </>
        ) : null}
      </h2>

      {description ? (
        <Reveal delay={0.12} y={16}>
          <p className="mt-5 max-w-2xl text-pretty text-[0.975rem] leading-relaxed text-muted">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
