"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import SpinningPhotoRing, { type RingItem } from "@/components/animation/SpinningPhotoRing";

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
  tag = "CAPABILITIES",
  title = "TURNING PHOTO RING CAPABILITIES",
  description = "Drag or scroll to rotate through our portfolio of cinema-grade visuals, brand architecture, and campaign rollouts.",
  items = [],
  linkText = "START A BRIEF",
  ariaLabel,
  className,
}: ServicesTiltCardsProps) {
  const serviceList = items.length > 0 ? items : [
    {
      title: "BRANDING & VISUAL IDENTITY",
      description: "Comprehensive brand positioning, visual architecture, custom typography systems, and high-impact identity design.",
      imageSrc: "https://img.b2bpic.net/free-photo/high-angle-measuring-tools-desk_23-2150440915.jpg?_wi=1",
      href: "#contact"
    },
    {
      title: "PUBLICITY & FILM PR",
      description: "Strategic press launches, red-carpet media PR, film campaign rollouts, and influencer media relations.",
      imageSrc: "https://img.b2bpic.net/free-photo/professional-movie-camera-lens-movie-set_1268-15950.jpg?_wi=2",
      href: "#contact"
    },
    {
      title: "COMMERCIAL & BRAND FILMS",
      description: "Cinematic commercial films and brand stories crafted with cinema-grade production, precision editing, and intent.",
      imageSrc: "https://img.b2bpic.net/free-photo/woman-placing-bowl-food-movie-team_23-2149066392.jpg?_wi=1",
      href: "#contact"
    },
    {
      title: "CREATIVE & SHORT-FORM",
      description: "From concept to final frame, we craft creative short-form contents, social activations, and digital experiences.",
      imageSrc: "https://img.b2bpic.net/free-photo/freelancer-asian-woman-video-creator-works-movie-project_482257-124393.jpg?_wi=1",
      href: "#contact"
    }
  ];

  const ringItems: RingItem[] = serviceList.map((item, idx) => ({
    title: item.title,
    category: `CAPABILITY ${pad(idx + 1)}`,
    imageSrc: item.imageSrc || "https://images.pexels.com/photos/6153355/pexels-photo-6153355.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=6153355",
  }));

  return (
    <section id="services" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground overflow-x-clip", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Main Glass Header Panel */}
        <div className="kit-glass flex flex-col gap-4 p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light leading-[1.05] uppercase tracking-tight" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        {/* 3D Turning Photo Ring Carousel */}
        <div className="kit-glass relative overflow-hidden">
          <SpinningPhotoRing items={ringItems} />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none font-mono text-[11px] uppercase tracking-widest text-muted-foreground bg-background/80 px-4 py-1.5 border border-border rounded-full backdrop-blur-md">
            ↔ Drag horizontally or scroll to rotate ring
          </div>
        </div>

        {/* Capability Overview Cards Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {serviceList.map((item, index) => (
            <BlurReveal
              key={`${item.title}-${index}`}
              as="article"
              delay={(index % 4) * 0.08}
              className="kit-card flex flex-col justify-between gap-6 p-[1.375rem]"
            >
              <div className="flex flex-col gap-3">
                <span className="font-mono text-[length:var(--text-small)] text-accent font-semibold">
                  {`[ ${pad(index + 1)} ]`}
                </span>
                <h3 className="text-balance text-[length:var(--text-h3)] font-light uppercase leading-[1.1]">{item.title}</h3>
                {item.description && (
                  <p className="text-balance text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">{item.description}</p>
                )}
              </div>

              {item.href && (
                <a href={item.href} className="btn-link pt-2 text-[length:var(--text-label)] font-mono uppercase text-accent hover:text-accent/80">
                  {linkText} →
                </a>
              )}
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
