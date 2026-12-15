"use client";

import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import NudgeHeader from "@/components/kit/NudgeHeader";
import Media from "@/components/kit/Media";

type ServiceItem = {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
  tags?: string[];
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

const FOLDERS = [
  "bg-secondary text-secondary-foreground",
  "bg-card text-foreground border border-border",
  "bg-muted text-foreground",
  "bg-secondary text-secondary-foreground",
];

const ServicesTiltCards = ({
  tag = "Capabilities",
  title = "Capabilities engineered for brand leadership",
  description = "",
  items = [],
  linkText = "Explore solution",
  ariaLabel,
  className = "",
}: ServicesTiltCardsProps) => {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const line = reduce ? { duration: 0 } : { duration: base * 1.4, ease };
  const pop = (rest: number, index: number) => ({
    hidden: { scale: 0.6, rotate: rest + (rest < 0 ? -8 : 8), opacity: 0 },
    shown: {
      scale: 1,
      rotate: rest,
      opacity: 1,
      transition: reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 420, damping: 17, delay: 0.1 + index * 0.06 },
    },
  });

  return (
    <section aria-label={ariaLabel ?? title ?? "Services"} className={`relative py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <NudgeHeader note={tag} title={title} description={description} />
        <motion.div
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, margin: "" }}
          className="relative mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-1 lg:grid-cols-2"
        >
          {items.map((item, index) => {
            const tone = index % FOLDERS.length;
            return (
              <motion.div
                key={`${item.title}-${index}`}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, margin: "" }}
                className="relative flex flex-col gap-[1.5rem] px-0 py-[clamp(2rem,4vw,3.5rem)] lg:px-[clamp(1.5rem,4vw,3.5rem)]"
              >
                {index > 0 && (
                  <motion.div
                    aria-hidden="true"
                    variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
                    transition={line}
                    className={`absolute inset-x-0 top-0 h-px origin-center bg-border ${index < 2 ? "lg:hidden" : ""}`}
                  />
                )}
                {index % 2 === 1 && (
                  <motion.div
                    aria-hidden="true"
                    variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1 } }}
                    transition={line}
                    className="absolute inset-y-0 left-0 hidden w-px origin-center bg-border lg:block"
                  />
                )}
                <motion.div variants={pop(0, 0)} className="flex flex-col items-start self-start">
                  <div aria-hidden="true" className={`ml-[0.5rem] h-[0.625rem] w-[2.25rem] [clip-path:polygon(0_100%,0.625rem_0,calc(100%-0.625rem)_0,100%_100%)] ${FOLDERS[tone]}`} />
                  <h3 className={`px-[0.5rem] py-[0.375rem] font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-medium uppercase leading-none tracking-[-0.03em] whitespace-nowrap ${FOLDERS[tone]}`}>{item.title}</h3>
                </motion.div>
                {item.imageSrc && (
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-card">
                    <Media src={item.imageSrc} alt={item.imageAlt ?? item.title} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </div>
                )}
                {item.description && <p className="max-w-[32rem] text-[length:var(--text-body)] leading-[1.5] text-balance text-muted-foreground">{item.description}</p>}
                {(item.href || linkText) && (
                  <a href={item.href ?? "#contact"} className="btn-link self-start">
                    {linkText}
                    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[0.875rem]" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M 1 8 H 15 M 8 1 L 15 8 L 8 15" />
                    </svg>
                  </a>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesTiltCards;
