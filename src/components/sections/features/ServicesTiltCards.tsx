"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

export type ServiceItem = {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
  linkText?: string;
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

export default function ServicesTiltCards({
  tag = "SERVICES",
  title = "MAD PARROT CAPABILITIES",
  description = "Crafting cinema-grade visuals and strategic brand experiences designed to elevate modern businesses.",
  items = [],
  linkText = "VIEW MORE",
  ariaLabel,
  className,
}: ServicesTiltCardsProps) {
  const serviceList = items;
  const withImages = serviceList.some((item) => item.imageSrc);

  return (
    <section id="services" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground overflow-x-clip", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Main Glass Header Panel */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light leading-[1.1] uppercase" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[32rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        {/* Tilt Cards Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {serviceList.map((item, index) => (
            <DepthTiltCard key={`${item.title}-${index}`} maxTilt={6} className="h-full">
              <BlurReveal
                as="article"
                delay={(index % 3) * 0.1}
                className="kit-card flex h-full flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8"
              >
                <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-muted-foreground">{`[ ${pad(index + 1)} ]`}</p>

                {withImages && (
                  <div className="relative isolate aspect-[4/3] w-full overflow-hidden border border-border bg-card">
                    {item.imageSrc && (
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt ?? item.title}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 size-full object-cover"
                      />
                    )}
                  </div>
                )}

                <div className="mt-auto flex flex-col gap-3">
                  <h3 className="text-balance text-[length:var(--text-h3)] font-light uppercase [overflow-wrap:anywhere]">{item.title}</h3>
                  {item.description && (
                    <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>
                  )}
                </div>

                {item.href && (
                  <a href={item.href} className="btn-link self-start border-t border-border pt-4 text-[length:var(--text-small)] font-mono uppercase">
                    {item.linkText ?? linkText}
                  </a>
                )}
              </BlurReveal>
            </DepthTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
