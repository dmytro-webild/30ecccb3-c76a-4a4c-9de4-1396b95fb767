"use client";

import { useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TextColorFillOnScroll from "@/components/animation/TextColorFillOnScroll";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type StatementStarPassageProps = {
  label?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const partners = [
  "HORIZON FILMS",
  "VELO GLOBAL",
  "STUDIO X",
  "METRO PR",
  "APEX MEDIA",
  "NEXTGEN CINEMA",
  "AURORA PRODUCTIONS",
];

export default function StatementStarPassage({
  label = "OUR APPROACH",
  title = "GROUNDED IN INTENTIONAL STORYTELLING",
  description = "Our approach is grounded in intentional storytelling — blending clean composition, natural motion, and a cinematic eye for detail to create work that feels polished, immersive, and memorable. Whether crafting brand content, producing film PR campaigns, or creating short-form visuals, every frame is shaped with precision and purpose.",
  ariaLabel,
  className = "",
}: StatementStarPassageProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="kit-card flex flex-col gap-10 rounded-[var(--radius-card)] p-[clamp(1.5rem,4vw,3.5rem)] shadow-sm">
          <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
            {label && (
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground lg:col-span-3 lg:pt-[0.55em]">
                [ 02 / {label} ]
              </p>
            )}
            <div className="flex flex-col gap-6 lg:col-span-9 lg:col-start-4">
              <TextColorFillOnScroll
                tag="h2"
                text={title}
                dimmed={reduce ? 1 : 0.25}
                className="text-balance text-[length:var(--text-h1)] font-normal leading-[1] uppercase tracking-[-0.025em] text-foreground"
              />
              {description && (
                <p className="max-w-[42rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
                  {description}
                </p>
              )}
              <div className="pt-2">
                <a href="#contact" className="btn-arrow">
                  <span>START A BRIEF</span>
                  <div aria-hidden="true" className="btn-arrow-dot">
                    <svg viewBox="0 0 14 14" className="size-3.5">
                      <path d="M1 13L13 1M13 1H3M13 1V11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-[color-mix(in_srgb,var(--foreground)_12%,transparent)]" />

          {/* Client / Partner List */}
          <div className="flex flex-col gap-4">
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground">
              [ TRUSTED BY CREATIVE LEADERS & STUDIOS ]
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[length:var(--text-small)] font-medium uppercase tracking-widest text-foreground/80">
              {partners.map((partner, i) => (
                <span key={`${partner}-${i}`} className="transition-colors hover:text-foreground">
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
