import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

type HeroDriftProps = {
  title?: string;
  description?: string;
  tags?: string[];
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  introDelay?: number;
  className?: string;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HeroDrift({
  title = "Mad Parrot: 360° Creative Solutions",
  description = "High-impact Branding, Publicity, Film PR, and Social Media campaigns engineered to transform brands.",
  tags = ["Brand Architecture", "Publicity & Film PR", "Social & Campaigns", "360° Creative"],
  primaryButton = { text: "Start a Brief", href: "#contact" },
  secondaryButton,
  introDelay = 0,
  className,
}: HeroDriftProps) {
  const reduce = useReducedMotion();

  const fade = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay: introDelay + 0.3 + i * 0.1, ease: EASE },
        };

  return (
    <section aria-label="Introduction" className={`relative isolate flex min-h-svh flex-col overflow-clip text-foreground lg:h-svh lg:min-h-[35rem] ${className ?? ""}`}>
      <div className="pointer-events-none relative z-[5] mx-auto flex w-[var(--container)] flex-1 flex-col pb-[clamp(1.5rem,4vh,2.5rem)] pt-[5.5rem] lg:pt-[clamp(5.5rem,13vh,7.5rem)]">
        <div className="flex flex-1 flex-col gap-y-8 lg:grid lg:grid-cols-12 lg:gap-x-[var(--gap)] lg:gap-y-0">
          <div className="lg:col-span-6 lg:row-start-1 lg:self-center">
            <MaskedLineReveal
              text={title}
              tag="h1"
              delay={introDelay}
              stagger={0.08}
              duration={1.0}
              ease={EASE}
              className="pointer-events-auto text-balance text-[length:var(--text-h1)] leading-[0.95] tracking-[-0.035em] font-normal"
            />
            <div className="pointer-events-auto mt-[clamp(1.5rem,5vh,3rem)] flex flex-wrap items-center gap-4">
              {primaryButton && (
                <motion.a {...fade(0)} href={primaryButton.href} className="btn-arrow pointer-events-auto">
                  <p>{primaryButton.text}</p>
                  <div aria-hidden="true" className="btn-arrow-dot">
                    <svg viewBox="0 0 14 14" className="size-3.5">
                      <path d="M 2 7 L 12 7 M 7 2 L 12 7 L 7 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </motion.a>
              )}
              {secondaryButton && (
                <motion.a {...fade(0.1)} href={secondaryButton.href} className="btn-secondary pointer-events-auto">
                  {secondaryButton.text}
                </motion.a>
              )}
            </div>
          </div>
          <div className="relative min-h-[14rem] flex-1 lg:col-span-3 lg:col-start-7 lg:row-start-1 lg:min-h-0" />
          {tags.length > 0 && (
            <motion.div {...fade(1)} className="pointer-events-auto hidden justify-items-start gap-3 lg:grid lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:self-end lg:pb-[clamp(1rem,6vh,4rem)]">
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="whitespace-nowrap rounded-full border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] px-4 py-1.5 text-[length:var(--text-small)] leading-[1.2] text-[color-mix(in_srgb,var(--foreground)_72%,transparent)]">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </div>
        {description && (
          <motion.div {...fade(2)} className="pointer-events-auto mt-8 border-t border-[color-mix(in_srgb,var(--foreground)_13%,transparent)] pt-6 lg:mt-[clamp(1.5rem,4vh,3rem)] lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-[var(--gap)]">
            <p className="max-w-[42rem] text-balance text-[length:var(--text-h3)] leading-[1.25] text-[color-mix(in_srgb,var(--foreground)_62%,transparent)] lg:col-span-8">
              {description}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}