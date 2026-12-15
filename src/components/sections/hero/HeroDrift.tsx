"use client";

import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
import Media from "@/components/kit/Media";
import { MadParrotIcon } from "@/components/kit/MadParrotSvg";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href: string };

type HeroDriftProps = {
  title?: string;
  subtitle?: string;
  description?: string;
  tags?: string[];
  primaryButton?: Cta;
  secondaryButton?: Cta;
  introDelay?: number;
  className?: string;
};

export default function HeroDrift({
  title = "",
  subtitle = "360° CREATIVE CONSULTANCY",
  description = "Mad Parrot is a high-impact creative agency, devoted to the craft of visual storytelling. From brand films and film PR to short-form contents, we create visuals that feel considered, composed, and authentic — cinema-grade production, shaped with precision and delivered with intent.",
  tags = ["360° CREATIVE PRODUCTION", "PUBLICITY & FILM PR", "BRAND FILMS"],
  primaryButton = { text: "START A BRIEF", href: "#contact" },
  secondaryButton,
  introDelay = 0.2,
  className = "",
}: HeroDriftProps) {
  const displayTitle = title.trim() ? title : "MADE TO BE SEEN";

  return (
    <section
      id="home"
      aria-label="Introduction"
      data-drift="hero"
      className={cn("relative py-[var(--section-space)] text-foreground overflow-x-clip", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] pt-[clamp(1rem,3vw,2rem)]">
        {/* Main Glass Panel for Content */}
        <div className="flex flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          {subtitle && (
            <BlurReveal delay={introDelay} className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] text-muted-foreground">
              <MadParrotIcon className="size-4 shrink-0 text-primary" />
              <span>{subtitle}</span>
            </BlurReveal>
          )}

          <BlurReveal
            as="h1"
            words={displayTitle}
            delay={introDelay + 0.1}
            className="max-w-[14ch] text-balance text-[length:var(--text-display)] font-light uppercase leading-[1.05]"
          />

          {description && (
            <BlurReveal
              as="p"
              delay={introDelay + 0.2}
              className="max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
            >
              {description}
            </BlurReveal>
          )}

          <div className="flex flex-col gap-5 border-t border-border pt-6 lg:flex-row lg:items-end lg:justify-between">
            {tags.length > 0 && (
              <BlurReveal
                delay={introDelay + 0.3}
                className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[length:var(--text-label)] text-muted-foreground"
              >
                {tags.map((tag, i) => (
                  <div key={tag} className="flex items-center gap-4">
                    {i > 0 && <div aria-hidden="true" className="hidden size-1 rounded-full bg-current lg:block" />}
                    <p className="whitespace-nowrap uppercase">{tag}</p>
                  </div>
                ))}
              </BlurReveal>
            )}

            <BlurReveal delay={introDelay + 0.4} className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto">
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary">
                  <p className="btn-label">{secondaryButton.text}</p>
                </a>
              )}
              {primaryButton && (
                <StarButton text={primaryButton.text} href={primaryButton.href} className="w-full lg:w-auto" />
              )}
            </BlurReveal>
          </div>
        </div>

        {/* Framed Studio Media Reel */}
        <BlurReveal
          delay={introDelay + 0.45}
          className="relative aspect-[16/9] w-full overflow-hidden border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-2 backdrop-blur-[14px] lg:p-3"
        >
          <div className="relative size-full overflow-hidden">
            <Media
              src="https://images.pexels.com/photos/6153355/pexels-photo-6153355.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=6153355"
              alt="Mad Parrot Studio Reel"
              loading="eager"
              decoding="async"
              className="size-full object-cover"
            />
          </div>
        </BlurReveal>
      </div>
    </section>
  );
}
