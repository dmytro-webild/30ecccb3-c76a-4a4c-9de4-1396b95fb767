"use client";

import { useEffect, useRef, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import { useDriftStats, type DriftStats } from "@/components/kit/driftStats";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Live = keyof DriftStats;

export type MetricItem = { value: string; label: string; live?: Live };

export type MetricsLiveReadoutProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: MetricItem[];
  ariaLabel?: string;
  className?: string;
};

const FORMAT: Record<Live, (n: number) => string> = {
  count: (n) => (n >= 1000 ? `${Math.round(n / 1000)}k` : String(n)),
  frameMs: (n) => n.toFixed(1),
  firstFrame: (n) => n.toFixed(1),
  fps: (n) => String(Math.round(n)),
};

const defaultMetrics: MetricItem[] = [
  { value: "100+", label: "360° CAMPAIGNS DELIVERED" },
  { value: "3.5x", label: "AVERAGE BRAND LIFT" },
  { value: "60+", label: "FILM PR ROLLOUTS" },
  { value: "99.4%", label: "CLIENT RETENTION" },
];

function PopStatCard({ item, index, show }: { item: MetricItem; index: number; show: (item: MetricItem) => string }) {
  const ref = useRef<HTMLLIElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      style={{ transitionDelay: `${index * 120}ms` }}
      className={cn(
        "kit-card flex flex-col justify-between gap-4 p-6 transition-all duration-700 hover:border-accent/50",
        isVisible ? "translate-y-0 scale-100 opacity-100" : "translate-y-8 scale-95 opacity-0"
      )}
    >
      {item.live && <p className="sr-only">{item.value}</p>}
      <div className="flex items-baseline justify-between border-b border-border/60 pb-3">
        <p
          aria-hidden={item.live ? true : undefined}
          className="font-mono text-[length:var(--text-display)] font-light leading-none tracking-tight text-foreground transition-colors group-hover:text-accent"
        >
          {show(item)}
        </p>
        <span className="font-mono text-[10px] text-accent uppercase tracking-widest font-semibold">
          0{index + 1}
        </span>
      </div>
      <p className="font-mono text-[length:var(--text-small)] leading-[1.4] uppercase text-muted-foreground tracking-wider">
        {item.label}
      </p>
    </li>
  );
}

export default function MetricsLiveReadout({
  note = "PROVEN IMPACT",
  title = "MEASURABLE CREATIVE RESULTS",
  description = "We measure success through expanded audience reach, press coverage, and conversion-focused growth.",
  items = defaultMetrics,
  ariaLabel,
  className,
}: MetricsLiveReadoutProps) {
  const stats = useDriftStats();
  const itemList = items.length > 0 ? items : defaultMetrics;
  const show = (item: MetricItem) => (item.live && stats[item.live] > 0 ? FORMAT[item.live](stats[item.live]) : item.value);

  return (
    <section
      id="galaxy"
      data-drift="galaxy"
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-x-clip", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Title Glass Panel */}
        <div className="kit-glass flex flex-col gap-4 p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)] text-center items-center">
          {note && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
              {note}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light leading-[1.05] uppercase tracking-tight" />
          {description && (
            <BlurReveal as="p" delay={0.1} className="max-w-[32rem] text-balance text-center text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        {/* Minimal Pop-up Statistics Grid */}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {itemList.map((item, i) => (
            <PopStatCard key={i} item={item} index={i} show={show} />
          ))}
        </ul>
      </div>
    </section>
  );
}
