"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";
import { MadParrotIcon, MadParrotLogo } from "@/components/kit/MadParrotSvg";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href?: string };

type HeroDriftProps = {
  title?: string;
  subtitle?: string;
  description?: string;
  primaryButton?: Cta;
  secondaryButton?: Cta;
  introDelay?: number;
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;
const calm = { duration: 1.4, ease: [0.22, 1, 0.36, 1] } as const;
const BOARD_AT = 0.8;

const defaultKpis = [
  { label: "CAMPAIGNS DELIVERED", value: "100+", delta: "100% CINEMATIC" },
  { label: "AVERAGE BRAND LIFT", value: "3.5x", delta: "HIGH IMPACT" },
  { label: "FILM PR ROLLOUTS", value: "60+", delta: "NATIONWIDE" },
];

const SLOTS = [
  { place: "-left-[1.5%] top-[10%]", depth: -120 },
  { place: "-right-[1.5%] top-[34%]", depth: -60 },
  { place: "left-[14%] -bottom-[5%] hidden sm:block", depth: -180 },
];

const KpiCard = ({ kpi, index, progress, delay }: { kpi: typeof defaultKpis[0]; index: number; progress: MotionValue<number>; delay: number }) => {
  const reduce = useReducedMotion();
  const slot = SLOTS[index % SLOTS.length];
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : slot.depth]);
  return (
    <motion.div style={{ y }} className={cn("absolute z-10 w-[clamp(8.5rem,17vw,13.5rem)]", slot.place)}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 32, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...spring, delay }}
        className="flex flex-col gap-[clamp(0.375rem,0.8vw,0.625rem)] rounded-[var(--radius-image)] bg-card/90 p-[clamp(0.75rem,1.2vw,1.125rem)] text-card-foreground shadow-lg border border-border/80 backdrop-blur-xl"
      >
        <p className="text-[length:var(--text-small)] leading-[1.3] text-muted-foreground uppercase tracking-wider">{kpi.label}</p>
        <div className="flex flex-wrap items-center gap-x-[0.5rem] gap-y-[0.25rem]">
          <p className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:clamp(1.25rem,2.4vw,2rem)] leading-[1.1] tracking-[var(--heading-tracking)]">{kpi.value}</p>
          {kpi.delta && <p className="shrink-0 rounded-full bg-foreground px-[0.5rem] py-[0.0625rem] text-[length:0.75rem] leading-[1.5] text-background font-medium">{kpi.delta}</p>}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function HeroDrift({
  title = "MADE TO BE SEEN",
  subtitle = "360° CREATIVE DIRECTION & PRODUCTION",
  description = "Mad Parrot is a high-impact creative agency, devoted to the craft of visual storytelling. From brand films and film PR to short-form contents, we create visuals that feel considered, composed, and authentic — cinema-grade production, shaped with precision and delivered with intent.",
  primaryButton = { text: "START A BRIEF", href: "#contact" },
  secondaryButton,
  introDelay = 0.2,
  className = "",
}: HeroDriftProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.6 });
  const imageY = useTransform(progress, [0, 1], ["0%", reduce ? "0%" : "5%"]);

  const appear = (y: number, delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { ...spring, delay: delay + introDelay } };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label={title}
      className={cn("relative isolate overflow-hidden bg-background pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)] text-foreground", className)}
    >
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {subtitle && (
          <motion.div {...appear(24, 0)} className="flex max-w-full items-center gap-[0.5rem] rounded-full border border-border bg-card px-[0.875rem] py-[0.375rem] text-card-foreground">
            <MadParrotIcon className="size-4 shrink-0 text-foreground" />
            <p className="truncate text-[length:var(--text-label)] leading-[1.5] uppercase tracking-[0.12em] font-medium">[ 01 / CREATIVE STUDIO ] — {subtitle}</p>
          </motion.div>
        )}

        <MakroTitle
          tag="h1"
          text={title}
          immediate
          byLine
          delay={introDelay + 0.12}
          className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[14em] text-[length:var(--text-display)] leading-[1.05] tracking-[var(--heading-tracking)] uppercase font-light"
        />

        {description && (
          <motion.p {...appear(48, 0.45)} className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
            {description}
          </motion.p>
        )}

        {(primaryButton || secondaryButton) && (
          <motion.div {...appear(48, 0.6)} className="mt-[clamp(1.75rem,3.4vw,3rem)] flex flex-wrap items-center justify-center gap-x-[1rem] gap-y-[1.25rem]">
            {primaryButton && (
              <a href={primaryButton.href ?? "#contact"} className="btn-primary btn-lg">
                {primaryButton.text}
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href ?? "#services"} className="btn-secondary btn-lg">
                {secondaryButton.text}
              </a>
            )}
          </motion.div>
        )}
      </div>

      <div className="relative mx-auto mt-[clamp(3rem,6vw,5.5rem)] w-[var(--container)]">
        <motion.div
          data-hero-board
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.01, delay: introDelay + BOARD_AT }}
          className="rounded-[var(--radius-card)] bg-card p-[clamp(0.375rem,1vw,0.75rem)] border border-border shadow-sm"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, clipPath: "inset(6% 6% 6% 6% round 16px)" }}
            animate={{ opacity: 1, clipPath: "" }}
            transition={{ ...calm, delay: introDelay + BOARD_AT }}
            className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-image)] bg-neutral-900"
          >
            <MotionMedia
              src="https://images.pexels.com/photos/6153355/pexels-photo-6153355.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=6153355"
              alt="Mad Parrot Studio Reel"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              style={{ y: imageY, scale: 1.12 }}
              className="size-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="pointer-events-none absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs font-medium uppercase tracking-[0.15em] text-white/90">
              <div className="flex items-center gap-2.5">
                <MadParrotIcon className="size-4 text-white" />
                <MadParrotLogo className="h-3.5 w-auto text-white" />
              </div>
              <span className="hidden sm:inline-block text-white/70">360° CREATIVE DIRECTION</span>
            </div>
          </motion.div>
        </motion.div>

        {defaultKpis.map((kpi, i) => (
          <KpiCard key={`${i}-${kpi.label}`} kpi={kpi} index={i} progress={progress} delay={introDelay + BOARD_AT + 0.4 + i * 0.12} />
        ))}
      </div>
    </section>
  );
}
