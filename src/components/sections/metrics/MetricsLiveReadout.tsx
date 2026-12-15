"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import MakroCounter from "@/components/kit/MakroCounter";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type MetricItem = {
  value: string | number;
  label: string;
};

type MetricsLiveReadoutProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: MetricItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultMetrics: MetricItem[] = [
  { value: "250+", label: "360° CAMPAIGNS DELIVERED" },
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
  className = "",
}: MetricsLiveReadoutProps) {
  const metricList = items.length > 0 ? items : defaultMetrics;

  return (
    <section id="galaxy" aria-label={ariaLabel ?? note ?? "Metrics"} className={cn("relative py-[var(--section-space)]", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          {note && (
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">{note}</p>
            </div>
          )}
          <TwoToneSweepTitle title={title} className="mt-4 text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium uppercase" />
          {description && <p className="mt-4 max-w-[34rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground">{description}</p>}
        </div>
        <AppearOnScroll variant="fade" className="mt-[clamp(2.5rem,4vw,4rem)]">
          <ul className="kit-card flex flex-col divide-y divide-foreground/10 px-6 lg:flex-row lg:divide-x lg:divide-y-0 lg:px-0 lg:py-6">
            {metricList.map((item, i) => (
              <li key={`${item.label}-${i}`} className="flex min-w-0 flex-1 flex-col items-center gap-3 py-8 text-center lg:px-6 lg:py-4">
                <MakroCounter value={String(item.value)} className="whitespace-nowrap text-[length:var(--text-display)] font-medium leading-none tracking-[var(--heading-tracking)] tabular-nums text-foreground uppercase" />
                <p className="text-balance text-[length:var(--text-small)] text-muted-foreground uppercase tracking-[var(--label-tracking)]">{item.label}</p>
              </li>
            ))}
          </ul>
        </AppearOnScroll>
      </div>
    </section>
  );
}
