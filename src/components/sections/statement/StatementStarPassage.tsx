"use client";

import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { MadParrotIcon } from "@/components/kit/MadParrotSvg";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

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

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function StatementStarPassage({
  label = "OUR APPROACH",
  title = "GROUNDED IN INTENTIONAL STORYTELLING",
  description = "Our approach is grounded in intentional storytelling — blending clean composition, natural motion, and a cinematic eye for detail to create work that feels polished, immersive, and memorable. Whether crafting brand content, producing film PR campaigns, or creating short-form visuals, every frame is shaped with precision and purpose.",
  ariaLabel,
  className = "",
}: StatementStarPassageProps) {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground bg-background", className)}>
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring}
          className="flex flex-col gap-10 rounded-[var(--radius-card)] border border-border bg-card p-[clamp(1.5rem,4vw,3.5rem)] text-card-foreground shadow-sm"
        >
          <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-8">
            {label && (
              <div className="flex items-center gap-2 text-[length:var(--text-label)] font-medium uppercase tracking-[0.15em] text-muted-foreground lg:col-span-4 lg:pt-2">
                <MadParrotIcon className="size-4 text-foreground shrink-0" />
                <span>[ 02 / {label} ]</span>
              </div>
            )}
            <div className="flex flex-col gap-6 lg:col-span-8">
              <MakroTitle
                tag="h2"
                text={title}
                className="text-balance text-[length:var(--text-h1)] leading-[1.1] uppercase tracking-[-0.03em] text-foreground font-light"
              />
              {description && (
                <p className="max-w-[42rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
                  {description}
                </p>
              )}
              <div className="pt-2">
                <a href="#contact" className="btn-primary btn-lg inline-flex">
                  START A BRIEF
                </a>
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-border" />

          <div className="flex flex-col gap-4">
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.15em] text-muted-foreground">
              [ TRUSTED BY CREATIVE LEADERS & STUDIOS ]
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[length:var(--text-small)] font-medium uppercase tracking-[0.15em] text-foreground/80">
              {partners.map((partner, i) => (
                <span key={`${partner}-${i}`} className="transition-colors hover:text-foreground">
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
