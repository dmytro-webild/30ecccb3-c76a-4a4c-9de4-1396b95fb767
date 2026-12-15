"use client";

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
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8 text-center items-center">
          {note && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {note}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light leading-[1.1] uppercase" />
        </div>

        {/* Metrics Readout & Description Glass Panel */}
        <div className="flex flex-col items-center gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          {description && (
            <BlurReveal as="p" delay={0.1} className="max-w-[32rem] text-balance text-center text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
              {description}
            </BlurReveal>
          )}

          <div className="w-full overflow-hidden border-t border-border">
            <ul className="-mb-px -ml-px grid grid-cols-2 lg:grid-cols-4">
              {itemList.map((item, i) => (
                <li key={i} className="flex flex-col gap-2 border-b border-l border-border px-4 py-6 lg:px-[var(--gutter)] lg:pt-[2.5rem] lg:pb-[2.75rem]">
                  {item.live && <p className="sr-only">{item.value}</p>}
                  <p aria-hidden={item.live ? true : undefined} className="whitespace-nowrap border-l-2 border-primary pl-3.5 text-[length:var(--text-h1)] font-light leading-[1.1] tabular-nums tracking-[-0.03em]">
                    {show(item)}
                  </p>
                  <p className="pl-[0.9375rem] font-mono text-[length:var(--text-small)] leading-[1.35] uppercase text-muted-foreground">
                    {item.label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
