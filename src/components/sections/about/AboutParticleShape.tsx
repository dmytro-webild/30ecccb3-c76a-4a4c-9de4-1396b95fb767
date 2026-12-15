"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import NudgeFrame from "@/components/kit/NudgeFrame";
import NudgeHeader from "@/components/kit/NudgeHeader";

type AboutParticleShapeProps = {
  tag?: string;
  title?: string;
  description?: string;
  note?: string;
  primaryButton?: { text: string; href?: string };
  skills?: string[];
  ariaLabel?: string;
  className?: string;
};

const BLOCKS = [
  "bg-secondary text-secondary-foreground",
  "bg-card text-foreground border border-border",
  "bg-muted text-foreground",
  "bg-secondary text-secondary-foreground",
];

const Glyph = ({ index }: { index: number }) => {
  const kind = index % 4;
  if (kind === 0)
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true" className="size-[58%] fill-current">
        <rect x="16" y="2" width="8" height="8" />
        <rect x="16" y="30" width="8" height="8" />
        <rect x="2" y="16" width="8" height="8" />
        <rect x="30" y="16" width="8" height="8" />
      </svg>
    );
  if (kind === 1)
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true" className="size-[62%] fill-current">
        <circle cx="20" cy="20" r="8" />
      </svg>
    );
  if (kind === 2)
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true" className="size-[62%] fill-current">
        <circle cx="20" cy="20" r="3.5" />
      </svg>
    );
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="size-[62%] fill-current">
      <circle cx="9" cy="9" r="4" />
      <circle cx="30" cy="12" r="2.5" />
      <circle cx="12" cy="30" r="2.5" />
      <circle cx="31" cy="31" r="4" />
    </svg>
  );
};

export default function AboutParticleShape({
  tag = "Creative Direction",
  title = "Full-Spectrum Agency Architecture",
  description = "We engineer high-impact visual identities, film PR campaigns, and conversion-driven digital environments that define market leadership.",
  note = "From strategic brand architecture to red-carpet press rollouts, Mad Parrot delivers end-to-end creative solutions tailored for modern culture.",
  primaryButton = { text: "Start Your Campaign", href: "#contact" },
  skills = ["Brand Architecture", "Publicity & Film PR", "Social Media Growth", "Digital Transformation"],
  ariaLabel,
  className = "",
}: AboutParticleShapeProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { ease, base } = useKitMotion();

  const pop = (rest: number, index: number) => ({
    hidden: { scale: 0.6, rotate: rest + (rest < 0 ? -8 : 8), opacity: 0 },
    shown: {
      scale: 1,
      rotate: rest,
      opacity: 1,
      transition: reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 420, damping: 17, delay: index * 0.06 },
    },
  });

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? tag ?? "About"}
      className={`relative z-10 flex flex-col overflow-x-clip bg-background pb-[var(--section-space)] pt-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(2rem,4vw,3.5rem)] text-center">
        {tag && (
          <NudgeFrame tone="foreground">
            <p className="px-[0.5rem] py-[0.25rem] font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.2] tracking-[-0.03em] whitespace-nowrap text-foreground">{tag}</p>
          </NudgeFrame>
        )}

        <NudgeHeader title={title} description={description} align="center" />

        {note && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: base, ease, delay: 0.2 }}
            className="max-w-[32rem] text-center font-[family-name:var(--font-script,var(--font-heading))] text-[length:var(--text-h3)] leading-[1.2] text-muted-foreground"
          >
            {note}
          </motion.p>
        )}

        {primaryButton && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: base, ease, delay: 0.3 }}
            className="mt-2"
          >
            <a href={primaryButton.href ?? "#contact"} className="btn-primary min-h-[3rem] px-[2rem]">
              <p className="btn-label">{primaryButton.text}</p>
            </a>
          </motion.div>
        )}

        {skills && skills.length > 0 && (
          <motion.ul
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: "" }}
            className="mt-[clamp(2rem,5vw,4rem)] flex flex-wrap justify-center gap-[0.75rem]"
          >
            {skills.map((skill, index) => {
              const block = BLOCKS[index % BLOCKS.length];
              return (
                <motion.li key={`${skill}-${index}`} variants={pop(0, index)} className="flex max-w-full gap-[0.5rem]">
                  <p className={`min-w-0 px-[1rem] py-[0.5rem] font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase leading-[1.2] tracking-[-0.03em] ${block}`}>{skill}</p>
                  <div aria-hidden="true" className={`flex size-[2.25rem] shrink-0 items-center justify-center ${block}`}>
                    <Glyph index={index} />
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </div>
    </section>
  );
}
