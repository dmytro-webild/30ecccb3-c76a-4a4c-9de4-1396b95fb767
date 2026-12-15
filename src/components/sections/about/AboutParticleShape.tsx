"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import TextColorFillOnScroll from "@/components/animation/TextColorFillOnScroll";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutParticleShapeProps = {
  tag?: string;
  title?: string;
  description?: string;
  note?: string;
  primaryButton?: { text: string; href: string };
  skills?: string[];
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultSkills = [
  "BRAND ARCHITECTURE",
  "PUBLICITY & FILM PR",
  "SOCIAL & CAMPAIGNS",
  "360° CREATIVE PRODUCTION",
];

export default function AboutParticleShape({
  tag = "ABOUT MAD PARROT",
  title = "BUILT ON PASSION FOR VISUAL STORYTELLING",
  description = "Mad Parrot was founded to create visuals that do more than showcase a service or brand — we tell a story. From residential and commercial cinematography to full-scale brand architecture and film PR, every project is shaped with intent.",
  note = "With sharp creative direction and meticulous attention to detail, we ensure every campaign feels intentional, distinctive, and unmistakably premium.",
  primaryButton = { text: "START YOUR CAMPAIGN", href: "#contact" },
  skills = defaultSkills,
  imageSrc = "https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?auto=compress&w=1000",
  imageAlt = "Sketches and creative media gear on a desk",
  ariaLabel,
  className = "",
}: AboutParticleShapeProps) {
  const reduce = useReducedMotion();

  return (
    <section id="model" aria-label={ariaLabel ?? tag ?? "About"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="relative flex flex-col gap-y-4">
          {tag && (
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground lg:absolute lg:left-0 lg:top-[0.75em]">
              [ 04 / {tag} ]
            </p>
          )}
          <TextColorFillOnScroll
            tag="h2"
            text={title}
            dimmed={reduce ? 1 : 0.25}
            className={cn("text-balance text-[length:var(--text-h2)] font-normal leading-[1.08] uppercase tracking-[-0.025em]", tag && "lg:indent-[calc(25%+var(--gap)/4)]")}
          />
        </div>

        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[clamp(1.5rem,3vw,3rem)] h-px origin-left bg-border"
        />

        <div className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          {imageSrc && (
            <div className="lg:col-span-5">
              <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.12} className="aspect-[4/3] rounded-[var(--radius-image)] shadow-sm" />
            </div>
          )}

          <div className={cn("flex flex-col gap-8 lg:justify-between", imageSrc ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-9 lg:col-start-4")}>
            <div className="flex flex-col gap-4">
              {description && (
                <p className="text-balance text-[length:var(--text-body-lg)] leading-relaxed text-foreground/90">
                  {description}
                </p>
              )}
              {note && (
                <p className="text-balance text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                  {note}
                </p>
              )}
            </div>

            {skills && skills.length > 0 && (
              <ul className="grid grid-cols-1 gap-x-[var(--gap)] gap-y-4 sm:grid-cols-2">
                {skills.map((skill, index) => (
                  <BlurReveal as="li" key={`${skill}-${index}`} delay={(index % 2) * 0.08} margin="0px" duration={0.8} className="flex flex-col gap-2 border-t border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] pt-4">
                    <p className="text-[length:var(--text-label)] font-medium text-muted-foreground">0{index + 1}</p>
                    <h3 className="text-balance text-[length:var(--text-h3)] font-medium uppercase tracking-wide text-foreground">{skill}</h3>
                  </BlurReveal>
                ))}
              </ul>
            )}

            {primaryButton && (
              <BlurReveal delay={0.16} className="pt-2">
                <a href={primaryButton.href} className="btn-arrow">
                  <span>{primaryButton.text}</span>
                  <div aria-hidden="true" className="btn-arrow-dot">
                    <svg viewBox="0 0 14 14" className="size-3.5">
                      <path d="M1 13L13 1M13 1H3M13 1V11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </a>
              </BlurReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
