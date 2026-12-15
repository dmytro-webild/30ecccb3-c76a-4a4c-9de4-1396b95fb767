"use client";

import { type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import MakroCounter from "@/components/kit/MakroCounter";
import MakroTitle from "@/components/kit/MakroTitle";
import { MadParrotIcon } from "@/components/kit/MadParrotSvg";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type MetricItem = { value: string; label: string };

type MetricsLiveReadoutProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: MetricItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultMetrics: MetricItem[] = [
  { value: "100+", label: "360° CAMPAIGNS DELIVERED" },
  { value: "3.5x", label: "AVERAGE BRAND LIFT" },
  { value: "60+", label: "FILM PR ROLLOUTS" },
  { value: "99.4%", label: "CLIENT RETENTION" },
];

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function MetricsLiveReadout({
  note = "PROVEN IMPACT",
  title = "MEASURABLE CREATIVE RESULTS",
  description = "We measure success through expanded audience reach, press coverage, and conversion-focused growth.",
  items = defaultMetrics,
  ariaLabel,
  className = "",
}: MetricsLiveReadoutProps) {
  const reduce = useReducedMotion();
  const list = items.length > 0 ? items : defaultMetrics;
  const count = list.length;
  const columns = count <= 4 ? count : 4;
  const chars = Math.max(3, ...list.map((item) => item.value.length));

  return (
    <section id="galaxy" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4rem)]">
        {(note || title || description) && (
          <div className="flex flex-col items-center gap-5 text-center">
            {note && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={SPRING}
                className="flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em] text-foreground shadow-sm"
              >
                <MadParrotIcon className="size-4 shrink-0 text-primary" />
                <p className="whitespace-nowrap">05 {note}</p>
              </motion.div>
            )}
            {title && (
              <MakroTitle text={title} className="max-w-[18ch] text-[length:var(--text-h1)] leading-[1.1] uppercase font-light" />
            )}
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={SPRING}
                className="max-w-[36em] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
          </div>
        )}
        <ul
          style={{ "--cols": columns, "--chars": chars } as CSSProperties}
          className={cn(
            "grid gap-[clamp(0.75rem,1.2vw,1rem)] lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]",
            count > 1 && "grid-cols-2",
          )}
        >
          {list.map((item, index) => (
            <motion.li
              key={index}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...SPRING, delay: (index % columns) * 0.1 }}
              className={cn(
                "relative isolate flex min-w-0 flex-col justify-between gap-[clamp(2rem,5vw,4rem)] overflow-hidden rounded-[var(--radius-card)] border border-border p-[clamp(1.25rem,2.5vw,2rem)] [container-type:inline-size]",
                index % 2 === 1 ? "bg-deep text-deep-foreground" : "bg-card text-card-foreground shadow-sm",
              )}
            >
              <MakroCounter
                value={item.value}
                className="whitespace-nowrap text-[length:min(var(--text-h1)*1.15,calc(100cqi/var(--chars)/0.62))] leading-none tracking-[-0.04em] tabular-nums font-light"
              />
              <p className={cn("text-[length:var(--text-small)] font-medium uppercase tracking-[0.12em]", index % 2 === 1 ? "text-deep-foreground/75" : "text-muted-foreground")}>{item.label}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
