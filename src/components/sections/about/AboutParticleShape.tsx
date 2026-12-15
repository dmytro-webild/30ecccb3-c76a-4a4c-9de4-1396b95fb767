"use client";

import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { MadParrotIcon } from "@/components/kit/MadParrotSvg";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href?: string };

type AboutParticleShapeProps = {
  tag?: string;
  title?: string;
  description?: string;
  note?: string;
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

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function AboutParticleShape({
  tag = "ABOUT MAD PARROT",
  title = "BUILT ON PASSION FOR VISUAL STORYTELLING",
  description = "Mad Parrot was founded to create visuals that do more than showcase a service or brand — we tell a story. From residential and commercial cinematography to full-scale brand architecture and film PR, every project is shaped with intent.",
  note = "With sharp creative direction and meticulous attention to detail, we ensure every campaign feels intentional, distinctive, and unmistakably premium.",
  primaryButton = { text: "START YOUR CAMPAIGN", href: "#contact" },
  skills = defaultSkills,
  ariaLabel,
  className = "",
}: AboutParticleShapeProps) {
  const reduce = useReducedMotion();
  const skillList = skills.length > 0 ? skills : defaultSkills;

  return (
    <section id="model" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4rem)]">
        <div className="flex flex-col items-center text-center">
          {tag && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={spring}
              className="mb-[20px] flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-[14px] py-[6px] text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em] text-foreground"
            >
              <MadParrotIcon className="size-4 shrink-0 text-foreground" />
              <span>[ 04 / {tag} ]</span>
            </motion.div>
          )}

          <MakroTitle text={title} className="max-w-[20ch] text-[length:var(--text-h1)] leading-[1.1] uppercase font-light" />

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...spring, delay: 0.15 }}
              className="mt-[20px] max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground text-balance"
            >
              {description}
            </motion.p>
          )}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...spring, delay: 0.2 }}
          className="grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-border bg-deep p-[clamp(1.5rem,3vw,2.5rem)] text-deep-foreground lg:col-span-7">
            <div className="flex flex-col gap-4">
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.15em] opacity-70">
                [ STUDIO PHILOSOPHY ]
              </p>
              <p className="text-[length:var(--text-h3)] font-light leading-[1.3] text-balance">
                "{note}"
              </p>
            </div>
            {primaryButton && (
              <div>
                <a href={primaryButton.href ?? "#contact"} className="btn-primary btn-lg inline-flex">
                  {primaryButton.text}
                </a>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-border bg-card p-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground lg:col-span-5">
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.15em] text-muted-foreground">
              [ CORE PILLARS ]
            </p>
            <ul className="flex flex-col gap-3">
              {skillList.map((skill, index) => (
                <li key={`${skill}-${index}`} className="flex items-center gap-3 border-b border-border/60 pb-3 text-[length:var(--text-body-lg)] font-medium uppercase tracking-[0.1em]">
                  <MadParrotIcon className="size-4 shrink-0 text-foreground" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
