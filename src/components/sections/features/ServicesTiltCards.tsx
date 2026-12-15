"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ServiceItem = {
  title: string;
  description?: string;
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
    imageSrc: "https://img.b2bpic.net/free-photo/qwerty-word-gradient-corporate-visiting-cards_23-2148500435.jpg",
    imageAlt: "Qwerty word and gradient corporate visiting cards",
    href: "#contact",
  },
  {
    title: "PUBLICITY & FILM PR",
    description: "Strategic press launches, red-carpet media PR, film campaign rollouts, and influencer media relations.",
    imageSrc: "https://img.b2bpic.net/free-photo/couple-posing-looking-each-other-new-chinese-year_23-2148357385.jpg",
    imageAlt: "Couple posing looking at each other for new chinese year",
    href: "#contact",
  },
  {
    title: "COMMERCIAL & BRAND FILMS",
    description: "Cinematic commercial films and brand stories crafted with cinema-grade production, precision editing, and intent.",
    imageSrc: "https://img.b2bpic.net/free-photo/man-filming-with-professional-camera_23-2149066314.jpg",
    imageAlt: "Man filming with a professional camera",
    href: "#contact",
  },
  {
    title: "CREATIVE & SHORT-FORM",
    description: "From concept to final frame, we craft creative short-form contents, social activations, and digital experiences.",
    imageSrc: "https://img.b2bpic.net/free-photo/skilled-filmmakers-editing-footage_482257-121471.jpg",
    imageAlt: "Skilled filmmakers editing footage",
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
        className="kit-card relative grid w-full origin-top grid-cols-1 gap-4 p-4 will-change-transform lg:h-[min(72svh,36rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-6 lg:p-6"
      >
        <div className="kit-card relative aspect-[16/10] overflow-hidden rounded-[var(--radius-image)] lg:aspect-auto lg:h-full">
          {item.imageSrc && (
            <Media src={item.imageSrc} alt={item.imageAlt ?? item.title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          )}
        </div>
        <div className="flex min-w-0 flex-col justify-between gap-6 p-2 lg:p-4">
          <p aria-hidden="true" className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-medium">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
          <div className="flex flex-col items-start gap-4">
            <h3 className="text-balance text-[length:var(--text-h2)] font-medium leading-[1.1] tracking-[var(--heading-tracking)] text-foreground uppercase">{item.title}</h3>
            {item.description && (
              <p className="max-w-[28rem] text-pretty text-[length:var(--text-body)] leading-relaxed text-muted-foreground">{item.description}</p>
            )}
            <a href={item.href ?? "#contact"} className="btn-secondary mt-2 inline-flex h-11 items-center justify-center rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]">
              {linkText}
            </a>
          </div>
        </div>
        {!still && <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 rounded-[inherit] bg-black" />}
      </motion.article>
    </li>
  );
};

export default function ServicesTiltCards({
  tag = "SERVICES",
  title = "MAD PARROT CAPABILITIES",
  description = "Crafting cinema-grade visuals and strategic brand experiences designed to elevate modern businesses.",
  items = defaultServices,
  linkText = "VIEW MORE",
  ariaLabel,
  className = "",
}: ServicesTiltCardsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.0005 });
  const serviceList = items.length > 0 ? items : defaultServices;

  return (
    <section id="services" data-scene aria-label={ariaLabel ?? tag ?? title} className={cn("relative overflow-x-clip py-[var(--section-space)]", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-4 text-left">
          {tag && (
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-medium">{tag}</p>
            </div>
          )}
          <TwoToneSweepTitle title={title} muted={description} className="text-[length:var(--text-h1)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] uppercase" />
        </div>
        <ul ref={listRef} className="mt-[clamp(2.5rem,4vw,4rem)] flex flex-col gap-[10svh]">
          {serviceList.map((item, index) => (
            <StackedCard key={index} item={item} index={index} total={serviceList.length} progress={progress} linkText={linkText} />
          ))}
        </ul>
      </div>
    </section>
  );
}
