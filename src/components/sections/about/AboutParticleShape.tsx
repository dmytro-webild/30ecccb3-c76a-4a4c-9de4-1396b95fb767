"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutParticleShapeProps = {
  tag?: string;
  title?: string;
  description?: string;
  note?: string;
  primaryButton?: { text: string; href?: string };
  skills?: string[];
  ariaLabel?: string;
  className?: string;
};

export default function AboutParticleShape({
  tag = "ABOUT MAD PARROT",
  title = "BUILT ON PASSION FOR VISUAL STORYTELLING",
  description = "Mad Parrot was founded to create visuals that do more than showcase a service or brand — we tell a story. From residential and commercial cinematography to full-scale brand architecture and film PR, every project is shaped with intent.",
  note = "With sharp creative direction and meticulous attention to detail, we ensure every campaign feels intentional, distinctive, and unmistakably premium.",
  primaryButton = { text: "START YOUR CAMPAIGN", href: "#contact" },
  skills = ["BRAND ARCHITECTURE", "PUBLICITY & FILM PR", "SOCIAL & CAMPAIGNS", "360° CREATIVE PRODUCTION"],
  ariaLabel,
  className = "",
}: AboutParticleShapeProps) {
  return (
    <section id="model" aria-label={ariaLabel ?? tag ?? "About"} className={cn("relative py-[var(--section-space)]", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Column: Media Glass Card */}
          <AppearOnScroll variant="fade" className="h-full">
            <div className="kit-card relative aspect-[4/3] h-full w-full overflow-hidden rounded-[var(--radius-card)] p-2 min-h-[22rem]">
              <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--radius-card)*0.85)]">
                <Media
                  src="photo://creative agency team meeting film studio production office"
                  alt="Mad Parrot creative agency team"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </AppearOnScroll>

          {/* Right Column: Copy & Skills */}
          <AppearOnScroll variant="fade" delay={0.08} className="flex flex-col items-start">
            {tag && (
              <div className="flex items-center gap-2 mb-3">
                <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
                <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">{tag}</p>
              </div>
            )}

            <TwoToneSweepTitle
              title={title}
              className="text-[length:var(--text-h2)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium uppercase"
            />

            {description && (
              <p className="mt-4 text-[length:var(--text-body-lg)] leading-relaxed text-foreground/85">
                {description}
              </p>
            )}

            {note && (
              <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                {note}
              </p>
            )}

            {skills && skills.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="kit-chip rounded-full px-3 py-1 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}

            {primaryButton && (
              <div className="mt-8">
                <a href={primaryButton.href ?? "#contact"} className="btn-primary inline-flex h-11 items-center px-6 rounded-[var(--radius-button)] text-[length:var(--text-small)]">
                  {primaryButton.text}
                </a>
              </div>
            )}
          </AppearOnScroll>
        </div>
      </div>
    </section>
  );
}
