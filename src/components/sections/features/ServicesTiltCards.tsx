"use client";

import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { MadParrotIcon } from "@/components/kit/MadParrotSvg";
import LiquidGlassCarousel, { type LiquidGlassItem } from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ServiceItem = {
  title: string;
  description?: string;
  deliverables?: string[];
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
};

export type ServicesTiltCardsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: ServiceItem[];
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultServices: ServiceItem[] = [
  {
    title: "BRANDING & VISUAL IDENTITY",
    description: "Comprehensive brand positioning, visual architecture, custom typography systems, and high-impact identity design.",
    deliverables: ["BRAND POSITIONING", "VISUAL SYSTEMS", "CUSTOM TYPOGRAPHY", "BRAND GUIDELINES"],
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-measuring-tools-desk_23-2150440915.jpg",
    imageAlt: "High angle measuring tools on desk",
    href: "#contact",
  },
  {
    title: "PUBLICITY & FILM PR",
    description: "Strategic press launches, red-carpet media PR, film campaign rollouts, and influencer media relations.",
    deliverables: ["PRESS LAUNCHES", "RED-CARPET MEDIA", "FILM ROLLOUTS", "MEDIA RELATIONS"],
    imageSrc: "https://img.b2bpic.net/free-photo/professional-movie-camera-lens-movie-set_1268-15950.jpg?_wi=2",
    imageAlt: "Professional movie camera lens on a movie set",
    href: "#contact",
  },
  {
    title: "COMMERCIAL & BRAND FILMS",
    description: "Cinematic commercial films and brand stories crafted with cinema-grade production, precision editing, and intent.",
    deliverables: ["COMMERCIAL PRODUCTION", "NARRATIVE DIRECTION", "POST-PRODUCTION", "COLOR GRADING"],
    imageSrc: "https://img.b2bpic.net/free-photo/woman-placing-bowl-food-movie-team_23-2149066392.jpg",
    imageAlt: "Woman placing a bowl of food for the movie team",
    href: "#contact",
  },
  {
    title: "CREATIVE & SHORT-FORM",
    description: "From concept to final frame, we craft creative short-form contents, social activations, and digital experiences.",
    deliverables: ["SHORT-FORM REELS", "SOCIAL ACTIVATIONS", "CREATIVE DIRECTION", "MOTION GRAPHICS"],
    imageSrc: "https://img.b2bpic.net/free-photo/freelancer-asian-woman-video-creator-works-movie-project_482257-124393.jpg",
    imageAlt: "Freelancer asian woman video creator works on a movie project",
    href: "#contact",
  },
  {
    title: "CINEMATOGRAPHY & DIRECTION",
    description: "Full-scale film production, aerial cinematography, sound architecture, and master color grading.",
    deliverables: ["AERIAL CINEMATOGRAPHY", "SOUND ARCHITECTURE", "MASTER COLOR", "DIRECTORIAL CUT"],
    imageSrc: "https://img.b2bpic.net/free-photo/ruler-plans_23-2147785546.jpg",
    imageAlt: "Ruler and plans for film setup",
    href: "#contact",
  },
  {
    title: "DIGITAL & INTERACTIVE",
    description: "Immersive web experiences, interactive digital campaigns, and experimental brand installations.",
    deliverables: ["WEB EXPERIENCES", "INTERACTIVE CAMPAIGNS", "3D BRAND ASSETS", "DIGITAL INSTALLATIONS"],
    imageSrc: "https://img.b2bpic.net/free-photo/people-working-with-professional-radio-equipment_23-2148815380.jpg",
    imageAlt: "People working with professional equipment",
    href: "#contact",
  },
];

const defaultDeliverablesMap: Record<string, string[]> = {
  "BRANDING & VISUAL IDENTITY": ["BRAND POSITIONING", "VISUAL SYSTEMS", "CUSTOM TYPOGRAPHY", "BRAND GUIDELINES"],
  "PUBLICITY & FILM PR": ["PRESS LAUNCHES", "RED-CARPET MEDIA", "FILM ROLLOUTS", "MEDIA RELATIONS"],
  "COMMERCIAL & BRAND FILMS": ["COMMERCIAL PRODUCTION", "NARRATIVE DIRECTION", "POST-PRODUCTION", "COLOR GRADING"],
  "CREATIVE & SHORT-FORM": ["SHORT-FORM REELS", "SOCIAL ACTIVATIONS", "CREATIVE DIRECTION", "MOTION GRAPHICS"],
  "CINEMATOGRAPHY & DIRECTION": ["AERIAL CINEMATOGRAPHY", "SOUND ARCHITECTURE", "MASTER COLOR", "DIRECTORIAL CUT"],
  "DIGITAL & INTERACTIVE": ["WEB EXPERIENCES", "INTERACTIVE CAMPAIGNS", "3D BRAND ASSETS", "DIGITAL INSTALLATIONS"],
};

const reveal = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function ServicesTiltCards({
  tag = "SERVICES",
  title = "MAD PARROT CAPABILITIES",
  description = "Crafting cinema-grade visuals and strategic brand experiences designed to elevate modern businesses.",
  items = defaultServices,
  linkText = "START A BRIEF",
  ariaLabel,
  className = "",
}: ServicesTiltCardsProps) {
  const reduceMotion = useReducedMotion();
  const serviceList = items.length > 0 ? items : defaultServices;

  const glassItems: LiquidGlassItem[] = serviceList.map((s) => ({
    image: s.imageSrc || "https://img.b2bpic.net/free-photo/high-angle-measuring-tools-desk_23-2150440915.jpg",
    title: s.title,
    subtitle: s.description,
    alt: s.imageAlt || s.title,
    href: s.href || "#contact",
  }));

  return (
    <section
      id="services"
      data-scene
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground bg-background", className)}
    >
      <div className="mx-auto mb-[clamp(2rem,4vw,3.5rem)] flex w-[var(--container)] flex-col items-center text-center">
        {tag && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={reveal}
            className="mb-[20px] flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-[14px] py-[6px] text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em] text-foreground shadow-sm"
          >
            <MadParrotIcon className="size-4 shrink-0 text-foreground" />
            <span>03 / {tag}</span>
          </motion.div>
        )}
        <MakroTitle text={title} className="max-w-[20ch] text-[length:var(--text-h1)] leading-[1.1] uppercase font-light" />
        {description && (
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={reveal}
            className="mt-[16px] max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.5] text-balance text-muted-foreground"
          >
            {description}
          </motion.p>
        )}
      </div>

      <div className="w-full">
        <LiquidGlassCarousel items={glassItems} />
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={reveal}
        className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] w-[var(--container)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceList.map((item, idx) => {
            const delivs = item.deliverables ?? defaultDeliverablesMap[item.title.toUpperCase()] ?? ["CREATIVE DIRECTION", "PRODUCTION", "STRATEGY"];
            return (
              <div
                key={`${item.title}-${idx}`}
                className="group flex flex-col justify-between rounded-[var(--radius-card)] border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono text-muted-foreground tracking-widest">0{idx + 1} // CAPABILITY</span>
                    <MadParrotIcon className="size-4 opacity-40 transition-opacity group-hover:opacity-100" />
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-medium uppercase tracking-tight text-foreground mb-2">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-[length:var(--text-small)] leading-relaxed text-muted-foreground mb-4">
                      {item.description}
                    </p>
                  )}
                </div>

                {delivs.length > 0 && (
                  <div className="pt-4 border-t border-border/60 flex flex-wrap gap-1.5">
                    {delivs.map((d, dIdx) => (
                      <span
                        key={dIdx}
                        className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-foreground/80"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <a href="#contact" className="btn-primary btn-lg inline-flex">
            {linkText}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
