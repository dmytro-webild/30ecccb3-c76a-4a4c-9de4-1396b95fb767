"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import IndentTitle from "@/components/kit/IndentTitle";
import MakroCounter from "@/components/kit/MakroCounter";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = { value: string; label: string };

type MetricsLiveReadoutProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: Metric[];
  ariaLabel?: string;
  className?: string;
};

const defaultMetrics: Metric[] = [
  {
    value: "250+",
    label: "360° CAMPAIGNS DELIVERED",
  },
  {
    value: "3.5x",
    label: "AVERAGE BRAND LIFT",
  },
  {
    value: "60+",
    label: "FILM PR ROLLOUTS",
  },
  {
    value: "99.4%",
    label: "CLIENT RETENTION",
  },
];

export default function MetricsLiveReadout({
  note = "PROVEN IMPACT",
  title = "MEASURABLE CREATIVE RESULTS",
  description = "We measure success through expanded audience reach, press coverage, and conversion-focused growth.",
  items = defaultMetrics,
  ariaLabel,
  className = "",
}: MetricsLiveReadoutProps) {
  const reduce = useReducedMotion();
  const metricList = items.length > 0 ? items : defaultMetrics;

  return (
    <section id="galaxy" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          {note && (
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground lg:col-span-3 lg:pt-[0.55em]">
              [ 05 / {note} ]
            </p>
          )}
          <IndentTitle text={title} className="text-[length:var(--text-h1)] uppercase font-normal leading-[1] tracking-[-0.025em] lg:col-span-5 lg:col-start-4" />
          {description && (
            <p className="max-w-[24rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:col-span-3 lg:col-start-10 lg:self-end">
              {description}
            </p>
          )}
        </div>

        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[clamp(1.5rem,3vw,3rem)] h-px origin-left bg-border"
        />

        <ul className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-2 gap-x-[var(--gap)] gap-y-10 lg:grid-cols-4">
          {metricList.map((item, index) => (
            <motion.li
              key={`${item.label}-${index}`}
              initial={reduce ? "show" : "hide"}
              whileInView="show"
              viewport={{ once: true }}
              className="kit-card flex min-w-0 flex-col gap-4 rounded-[var(--radius-card)] p-6 shadow-sm"
            >
              <div className="overflow-hidden pb-[0.12em] -mb-[0.12em]">
                <motion.div
                  variants={{ hide: { y: "105%" }, show: { y: "0%" } }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.08 }}
                >
                  <MakroCounter value={item.value} className="whitespace-nowrap text-[length:calc(var(--text-h1)*1.15)] font-medium leading-[1] tracking-[-0.045em] tabular-nums text-foreground" />
                </motion.div>
              </div>
              <p className="max-w-[16rem] text-balance text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground">
                {item.label}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
