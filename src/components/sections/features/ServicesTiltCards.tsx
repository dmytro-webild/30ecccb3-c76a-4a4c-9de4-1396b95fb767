"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import IndentTitle from "@/components/kit/IndentTitle";
import BlurReveal from "@/components/kit/BlurReveal";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ServiceItem = {
  title: string;
  description?: string;
  deliverables?: string[];
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
};

type ServicesTiltCardsProps = {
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
    imageSrc: "https://img.b2bpic.net/free-photo/professional-movie-camera-lens-movie-set_1268-15950.jpg",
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
];

const SHRINK = 0.05;
const TILT = 8;
const PEEK = 14;

type CardProps = { item: ServiceItem; index: number; total: number; progress: MotionValue<number>; linkText: string };

const StackedCard = ({ item, index, total, progress, linkText }: CardProps) => {
  const reduce = useReducedMotion();
  const lastIndex = total - 1;
  const segment = 1 / Math.max(lastIndex, 1);
  const start = Math.min(index * segment, 0.999);
  const behind = lastIndex - index;
  const scale = useTransform(progress, [start, 1], [1, 1 - behind * SHRINK]);
  const rotateX = useTransform(progress, [start, Math.min(start + segment, 1)], [0, behind ? TILT : 0]);
  const dim = useTransform(progress, [start, 1], [0, Math.min(behind * 0.16, 0.5)]);
  const still = reduce || !behind;

  return (
    <li className="sticky [perspective:1600px]" style={{ top: `calc(clamp(4.5rem, 10svh, 7rem) + ${index * PEEK}px)` }}>
      <motion.article
        style={still ? undefined : { scale, rotateX }}
        className="group kit-card relative grid w-full origin-top grid-cols-1 gap-y-[clamp(1.25rem,3vw,2rem)] overflow-hidden rounded-[var(--radius-card)] p-[clamp(0.75rem,1.2vw,1rem)] will-change-transform lg:grid-cols-12 lg:gap-x-[var(--gap)] shadow-sm"
      >
        {item.imageSrc && (
          <ImageScrollParallax
            imageSrc={item.imageSrc}
            imageAlt={item.imageAlt ?? item.title}
            strength={0.12 + (index % 3) * 0.04}
            className="aspect-[4/3] rounded-[var(--radius-image)] lg:col-span-7 lg:aspect-[3/2] lg:max-h-[min(62svh,36rem)]"
          />
        )}
        <div className={cn("flex min-w-0 flex-col justify-between gap-[clamp(1.5rem,4vw,2.5rem)] px-[clamp(0.25rem,1vw,0.75rem)] pb-[clamp(0.25rem,1vw,0.75rem)] lg:py-[clamp(0.5rem,1.4vw,1.25rem)] lg:px-[clamp(0.5rem,1.6vw,1.5rem)]", item.imageSrc ? "lg:col-span-5" : "lg:col-span-12")}>
          <div className="flex items-baseline justify-between gap-4 border-b border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] pb-[0.9rem] text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground">
            <p aria-hidden="true">[ CAPABILITY 0{index + 1} ]</p>
            <p aria-hidden="true">0{index + 1} / 0{total}</p>
          </div>
          <div className="flex flex-col gap-[clamp(0.75rem,1.6vw,1.25rem)]">
            <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <h3 className="text-balance text-[length:var(--text-h2)] font-normal leading-[1] uppercase tracking-[-0.025em] text-foreground">
                {item.title}
              </h3>
            </div>
            <BlurReveal delay={0.1} className="flex flex-col items-start gap-4">
              {item.description && (
                <p className="max-w-[26rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                  {item.description}
                </p>
              )}

              {item.deliverables && item.deliverables.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.deliverables.map((d, dIdx) => (
                    <span key={`${d}-${dIdx}`} className="rounded-full border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)] px-3 py-1 text-[length:var(--text-label)] font-medium uppercase tracking-wider text-foreground/80">
                      {d}
                    </span>
                  ))}
                </div>
              )}

              {item.href && (
                <a href={item.href} className="btn-link mt-2">
                  <span>{linkText}</span>
                  <svg viewBox="0 0 12 12" aria-hidden="true" className="size-2.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <path d="M1 11L11 1M11 1H3M11 1V9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              )}
            </BlurReveal>
          </div>
        </div>
        {!still && <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />}
      </motion.article>
    </li>
  );
};

export default function ServicesTiltCards({
  tag = "CAPABILITIES",
  title = "MAD PARROT CAPABILITIES",
  description = "Crafting cinema-grade visuals and strategic brand experiences designed to elevate modern businesses.",
  items = defaultServices,
  linkText = "VIEW MORE",
  ariaLabel,
  className = "",
}: ServicesTiltCardsProps) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.0005 });
  const serviceList = items.length > 0 ? items : defaultServices;

  return (
    <section id="services" aria-label={ariaLabel ?? tag ?? title} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          {tag && (
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground lg:col-span-3 lg:pt-[0.55em]">
              [ 03 / {tag} ]
            </p>
          )}
          <IndentTitle text={title} className="text-[length:var(--text-h1)] uppercase font-normal leading-[1] tracking-[-0.025em] lg:col-span-5 lg:col-start-4" />
          {description && (
            <p className="max-w-[24rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:col-span-3 lg:col-start-10 lg:self-end">
              {description}
            </p>
          )}
        </div>
        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[clamp(1.5rem,3vw,3rem)] h-px origin-left bg-border"
        />
        <ul ref={listRef} className="mt-[clamp(1.5rem,3vw,3rem)] flex flex-col gap-[12svh]">
          {serviceList.map((item, index) => (
            <StackedCard key={index} item={item} index={index} total={serviceList.length} progress={progress} linkText={linkText} />
          ))}
        </ul>
      </div>
    </section>
  );
}
