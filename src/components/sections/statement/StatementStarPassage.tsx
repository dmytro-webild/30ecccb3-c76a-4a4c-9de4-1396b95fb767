"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ChevronsRight } from "lucide-react";
import NudgeHeader from "@/components/kit/NudgeHeader";
import { useKitMotion } from "@/components/kit/kitMotion";

type StatementStarPassageProps = {
  label?: string;
  title?: string;
  description?: string;
  primaryButton?: { text: string; href?: string };
  secondaryButton?: { text: string; href?: string };
  note?: string;
  ariaLabel?: string;
  className?: string;
};

export default function StatementStarPassage({
  label = "Agency Ethos",
  title = "Fearless creative direction backed by high-converting strategic execution.",
  description = "We merge high-end aesthetics with measurable commercial growth for modern category-defining brands.",
  primaryButton = { text: "Start a Project", href: "#contact" },
  secondaryButton = { text: "Explore Capabilities", href: "#services" },
  note = "Our Ethos",
  ariaLabel,
  className = "",
}: StatementStarPassageProps) {
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: grow } = useScroll({ target: panelRef, offset: ["start end", "end end"] });
  const clipPath = useTransform(grow, (value) => {
    const k = 1 - Math.min(1, Math.max(0, value));
    return `inset(${k * 6}% ${k * 12}% round var(--radius-card))`;
  });

  const pop = (delay: number) => (reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 420, damping: 17, delay });

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={`relative overflow-x-clip py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 items-center gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-2 lg:gap-[3.5rem]">
          <div className="flex flex-col items-start gap-[clamp(1.5rem,2.5vw,2rem)]">
            <NudgeHeader note={note} title={title} description={description} align="left" />
            {(primaryButton || secondaryButton) && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: base, ease, delay: 0.3 }}
                className="flex w-full flex-col gap-[0.75rem] sm:w-auto sm:flex-row"
              >
                {primaryButton && (
                  <a href={primaryButton.href ?? "#contact"} className="btn-primary pl-[0.5rem]">
                    <div aria-hidden="true" className="flex size-[1.875rem] items-center justify-center bg-secondary text-secondary-foreground">
                      <ChevronsRight className="size-[1.1rem]" strokeWidth={2.25} />
                    </div>
                    <p className="btn-label">{primaryButton.text}</p>
                  </a>
                )}
                {secondaryButton && (
                  <a href={secondaryButton.href ?? "#services"} className="btn-secondary">
                    <p className="btn-label">{secondaryButton.text}</p>
                  </a>
                )}
              </motion.div>
            )}
          </div>

          <div ref={panelRef} className="relative">
            <motion.div
              style={reduce ? undefined : { clipPath }}
              className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-[var(--radius-card)] border border-border bg-card p-[2rem] text-center"
            >
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--foreground)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_5%,transparent)_1px,transparent_1px)] bg-[length:3rem_3rem]" />
              <motion.div
                initial={reduce ? false : { scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={pop(0.2)}
                className="relative z-10 flex flex-col items-center gap-4"
              >
                <div className="flex size-16 items-center justify-center rounded-full border border-border bg-secondary text-secondary-foreground">
                  <ChevronsRight className="size-8" strokeWidth={2} />
                </div>
                <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[0.95] text-foreground">
                  {label}
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
