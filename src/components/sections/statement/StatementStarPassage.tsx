"use client";

import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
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

const defaultPartners = [
  "SONY MUSIC",
  "ROYAL SHAKESPEAR COMPANY",
  "UNIVERSAL MUSIC",
  "NETFLIX",
  "APEX MEDIA",
  "SMC LIVING",
];

export default function StatementStarPassage({
  label = "OUR APPROACH",
  title = "GROUNDED IN INTENTIONAL STORYTELLING",
  description = "Our approach is grounded in intentional storytelling — blending clean composition, natural motion, and a cinematic eye for detail to create work that feels polished, immersive, and memorable. Whether crafting brand content, producing film PR campaigns, or creating short-form visuals, every frame is shaped with precision and purpose.",
  ariaLabel,
  className = "",
}: StatementStarPassageProps) {
  return (
    <section
      data-drift="stars"
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-x-clip", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-4">
        {/* Main Glass Panel Container */}
        <div className="flex flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            {label && (
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                {label}
              </p>
            )}
            <BlurReveal
              as="h2"
              words={title}
              delay={0.05}
              className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light leading-[1.1] uppercase"
            />
          </div>

          {description && (
            <BlurReveal
              as="p"
              delay={0.15}
              className="max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground lg:ml-auto"
            >
              {description}
            </BlurReveal>
          )}

          <div className="flex justify-end pt-2">
            <StarButton text="START A BRIEF" href="#contact" />
          </div>

          {/* Trusted Partners Rule */}
          <div className="flex flex-col gap-3 border-t border-border pt-6 mt-2">
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.15em] text-muted-foreground">
              TRUSTED BY CREATIVE LEADERS & STUDIOS
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[length:var(--text-small)] text-foreground/80">
              {defaultPartners.map((partner, i) => (
                <div key={`${partner}-${i}`} className="flex items-center gap-6">
                  {i > 0 && <span aria-hidden="true" className="text-muted-foreground/40">·</span>}
                  <span className="whitespace-nowrap uppercase">{partner}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
