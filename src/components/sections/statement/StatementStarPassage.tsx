"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type StatementStarPassageProps = {
  label?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultPartners = [
  "SONY MUSIC",
  "ROYAL SHAKESPEARE COMPANY",
  "UNIVERSAL MUSIC",
  "NETFLIX",
  "APEX MEDIA",
  "SMC LIVING",
];

export default function StatementStarPassage({
  label = "OUR APPROACH",
  title = "GROUNDED IN INTENTIONAL STORYTELLING",
  description = "Our approach is grounded in intentional storytelling — blending clean composition, natural motion, and a cinematic eye for detail to create work that feels polished, immersive, and memorable. Whether crafting brand content, producing film PR campaigns, or creating short-form visuals, every frame is shaped with precision and purpose.",
  ariaLabel,
  className = "",
}: StatementStarPassageProps) {
  const bandRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-33.333%"]);
  const words = title.split(" ");

  return (
    <section
      data-drift="stars"
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-x-clip", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-8">
        {/* Main Glass Panel */}
        <div className="kit-glass flex flex-col gap-6 p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
          {label && (
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
              {label}
            </p>
          )}

          <motion.h2
            aria-label={title}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.04, delayChildren: 0.15 }}
            className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light leading-[1.05] uppercase tracking-tight"
          >
            {words.map((word, index) => (
              <div key={index} aria-hidden="true" className={cn("-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top", index < words.length - 1 && "mr-[0.25em]")}>
                <motion.div
                  variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
                  transition={{ duration: slow, ease }}
                  className="inline-block"
                >
                  {word}
                </motion.div>
              </div>
            ))}
          </motion.h2>

          {description && (
            <BlurReveal
              as="p"
              delay={0.15}
              className="max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground lg:ml-auto"
            >
              {description}
            </BlurReveal>
          )}

          <div className="flex justify-end pt-4 border-t border-border mt-2">
            <a href="#contact" className="btn-primary">
              <span className="btn-label">START A BRIEF</span>
            </a>
          </div>
        </div>

        {/* Moving Marquee Band of Trusted Partners */}
        <div ref={bandRef} className="kit-glass flex flex-col gap-4 p-4 lg:p-6 overflow-hidden">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.15em] text-muted-foreground text-center">
            TRUSTED BY CREATIVE LEADERS & STUDIOS
          </p>

          <div
            aria-label={defaultPartners.join(", ")}
            role="img"
            className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]"
          >
            <motion.div style={reduce ? undefined : { x }} className="flex w-max items-center">
              {[0, 1, 2].map((copy) =>
                defaultPartners.map((partner, index) => (
                  <div key={`${copy}-${index}`} aria-hidden="true" className="flex shrink-0 items-center">
                    <p className="whitespace-nowrap px-6 font-mono text-[length:var(--text-small)] uppercase text-foreground/90">
                      {partner}
                    </p>
                    <span aria-hidden="true" className="text-accent">•</span>
                  </div>
                )),
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
