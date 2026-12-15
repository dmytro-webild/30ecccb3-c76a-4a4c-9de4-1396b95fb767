"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type StatementStarPassageProps = {
  label?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

export default function StatementStarPassage({
  label = "OUR APPROACH",
  title = "GROUNDED IN INTENTIONAL STORYTELLING",
  description = "Our approach is grounded in intentional storytelling — blending clean composition, natural motion, and a cinematic eye for detail to create work that feels polished, immersive, and memorable. Whether crafting brand content, producing film PR campaigns, or creating short-form visuals, every frame is shaped with precision and purpose.",
  ariaLabel,
  className = "",
}: StatementStarPassageProps) {
  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative w-full py-[var(--section-space)]", className)}>
      <AppearOnScroll variant="fade" className="mx-auto w-[var(--container)]">
        <div className="kit-card flex flex-col items-center rounded-[calc(var(--radius-card)*1.5)] px-6 py-[clamp(4rem,7vw,6rem)] text-center">
          {label && (
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">{label}</p>
            </div>
          )}

          <TwoToneSweepTitle
            title={title}
            className="mt-5 max-w-[32ch] text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium uppercase"
          />

          {description && (
            <p className="mt-6 max-w-[42rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}

          <div className="mt-8 flex items-center justify-center">
            <a href="#contact" className="btn-primary inline-flex h-11 items-center px-6 rounded-[var(--radius-button)] text-[length:var(--text-small)]">
              START A BRIEF
            </a>
          </div>
        </div>
      </AppearOnScroll>
    </section>
  );
}
