"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href?: string };

type HeroDriftProps = {
  title?: string;
  subtitle?: string;
  description?: string;
  primaryButton?: Cta;
  introDelay?: number;
  className?: string;
};

export default function HeroDrift({
  title = "MADE TO BE SEEN",
  subtitle = "360° CREATIVE DIRECTION & PRODUCTION",
  description = "Mad Parrot is a high-impact creative agency, devoted to the craft of visual storytelling. From brand films and film PR to short-form contents, we create visuals that feel considered, composed, and authentic — cinema-grade production, shaped with precision and delivered with intent.",
  primaryButton = { text: "START A BRIEF", href: "#contact" },
  introDelay = 0.2,
  className = "",
}: HeroDriftProps) {
  const reduce = useReducedMotion();
  const fade = (step: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] as const, delay: introDelay + step * 0.12 },
        };

  return (
    <section id="home" aria-label={title} className={cn("relative flex flex-col overflow-x-clip pt-28 lg:pt-32 pb-[var(--section-space)]", className)}>
      <div className="relative z-10 mx-auto flex w-[min(var(--container),44rem)] flex-col items-center text-center">
        {subtitle && (
          <motion.a
            href="#services"
            {...fade(0)}
            className="flex max-w-full items-center gap-2 rounded-full bg-background/40 py-1.5 pl-1.5 pr-3 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_10%,transparent)]"
          >
            <div className="kit-chip shrink-0 rounded-full px-2.5 py-0.5">
              <p className="text-[length:var(--text-label)] uppercase leading-tight tracking-[var(--label-tracking)] font-medium">MAD PARROT</p>
            </div>
            <p className="min-w-0 truncate text-[length:var(--text-small)] leading-tight text-foreground/90">{subtitle}</p>
            <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-3.5 shrink-0 text-foreground/80" />
          </motion.a>
        )}

        <TwoToneSweepTitle
          tag="h1"
          title={title}
          delay={introDelay}
          className="mt-6 w-full text-[length:var(--text-display)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] uppercase"
        />

        {description && (
          <motion.p {...fade(1)} className="mt-6 max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-foreground/85">
            {description}
          </motion.p>
        )}

        {primaryButton && (
          <motion.div {...fade(2)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={primaryButton.href ?? "#contact"} className="btn-primary inline-flex h-11 items-center px-5 rounded-[var(--radius-button)] text-[length:var(--text-small)]">
              {primaryButton.text}
            </a>
            <a href="#services" className="btn-secondary inline-flex h-11 items-center px-5 rounded-[var(--radius-button)] text-[length:var(--text-small)]">
              OUR SERVICES
            </a>
          </motion.div>
        )}
      </div>

      {/* Cinematic Showcase Media Frame */}
      <motion.div
        {...(reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.1, ease: [0.33, 1, 0.68, 1] as const, delay: introDelay + 0.3 } })}
        className="mx-auto mt-12 w-[var(--container)]"
      >
        <div className="kit-card relative aspect-[16/9] md:aspect-[21/9] max-h-[60vh] w-full overflow-hidden rounded-[var(--radius-card)] p-2">
          <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--radius-card)*0.8)]">
            <Media
              src="https://videos.pexels.com/video-files/6561920/6561920-hd_1280_720_25fps.mp4"
              alt="Mad Parrot Studio Reel"
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-white/90">
              <span>MAD PARROT REEL</span>
              <span>2026 EDITION</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
