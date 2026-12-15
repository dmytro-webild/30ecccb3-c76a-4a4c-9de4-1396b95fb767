"use client";

import { useEffect, useRef, useState } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href: string };

type AboutParticleShapeProps = {
  tag?: string;
  title?: string;
  description?: string;
  note?: string;
  hint?: string;
  touchHint?: string;
  primaryButton?: Cta;
  skills?: string[];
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
  hint = "",
  touchHint = "",
  primaryButton = { text: "START YOUR CAMPAIGN", href: "#contact" },
  skills = defaultSkills,
  ariaLabel,
  className = "",
}: AboutParticleShapeProps) {
  const hintRef = useRef<HTMLParagraphElement>(null);
  const [touch, setTouch] = useState(false);
  const skillList = skills.length > 0 ? skills : defaultSkills;

  useEffect(() => {
    setTouch(matchMedia("(hover: none)").matches);
    const hide = () => {
      if (hintRef.current) hintRef.current.style.opacity = "0";
    };
    addEventListener("pointermove", hide, { once: true });
    return () => removeEventListener("pointermove", hide);
  }, []);

  return (
    <section
      id="model"
      data-drift="model"
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-x-clip", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
        {/* Top Header Glass Panel */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light leading-[1.1] uppercase" />
        </div>

        {/* Description & Note Glass Panels */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {description && (
            <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:col-span-7 lg:p-8">
              <BlurReveal as="p" className="text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
                {description}
              </BlurReveal>
            </div>
          )}

          {note && (
            <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:col-span-5 lg:p-8">
              <BlurReveal as="p" delay={0.1} className="font-mono text-[length:var(--text-label)] uppercase leading-[1.4] text-muted-foreground">
                "{note}"
              </BlurReveal>
            </div>
          )}
        </div>

        {/* Pillars / Skills & CTA Glass Panel */}
        <div className="flex flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:flex-row lg:items-end lg:justify-between lg:p-8">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.15em] text-muted-foreground">
              CORE PILLARS
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[length:var(--text-small)] text-foreground">
              {skillList.map((skill, index) => (
                <div key={`${skill}-${index}`} className="flex items-center gap-6">
                  {index > 0 && <span aria-hidden="true" className="text-muted-foreground/40">·</span>}
                  <span className="whitespace-nowrap uppercase">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {primaryButton && (
            <BlurReveal delay={0.2} className="shrink-0 pt-4 lg:pt-0">
              <StarButton text={primaryButton.text} href={primaryButton.href} />
            </BlurReveal>
          )}
        </div>

        {hint && (
          <p ref={hintRef} className="mx-auto w-fit border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] px-3.5 py-2 backdrop-blur-[14px] text-[length:var(--text-label)] font-mono uppercase tracking-[0.2em] text-muted-foreground transition-opacity duration-[var(--dur-base)]">
            {touch ? touchHint : hint}
          </p>
        )}
      </div>
    </section>
  );
}
