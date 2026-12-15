"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCoverNext } from "@/components/kit/sectionNeighbour";
import NickhoOdometer from "@/components/kit/NickhoOdometer";
import NudgeHeader from "@/components/kit/NudgeHeader";
import NudgeFrame from "@/components/kit/NudgeFrame";

type MetricItem = {
  value: string | number;
  label: string;
  prefix?: string;
  suffix?: string;
};

type MetricsLiveReadoutProps = {
  note?: string;
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  items?: MetricItem[];
  ariaLabel?: string;
  className?: string;
};

const BLOCKS = [
  "bg-secondary text-secondary-foreground",
  "bg-card text-foreground border border-border",
  "bg-muted text-foreground",
  "bg-secondary text-secondary-foreground",
];

const TILTS = [-2, 1.5, -1, 2];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const parseValue = (val: string | number) => {
  if (typeof val === "number") return { num: val, prefix: "", suffix: "" };
  const str = String(val).trim();
  const match = str.match(/^([^\d.]*)(\d+(?:\.\d+)?)([^\d.]*)$/);
  if (match) {
    return {
      num: parseFloat(match[2]),
      prefix: match[1],
      suffix: match[3],
    };
  }
  return { num: str, prefix: "", suffix: "" };
};

export default function MetricsLiveReadout({
  note = "Key Figures",
  title = "Measurable creative impact",
  description = "We measure success through expanded brand reach, viral audience engagement, and high revenue conversion.",
  items = [
    { value: "250+", label: "360° Campaigns Delivered" },
    { value: "3.5x", label: "Average Brand Reach Lift" },
    { value: "60+", label: "Film PR Campaigns" },
    { value: "99.4%", label: "Client Retention Rate" },
  ],
  ariaLabel,
  className = "",
}: MetricsLiveReadoutProps) {
  const ref = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  useCoverNext(ref);
  const reduce = !!useReducedMotion();
  const live = !reduce;
  const play = useInView(listRef, { once: true, amount: 0.3 });
  const { scrollYProgress: hold } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const shade = useTransform(hold, (p) => clamp01(p) * 0.45);
  const wide = items.length >= 4 ? "lg:grid-cols-4" : items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";

  return (
    <section
      ref={ref}
      data-scene
      aria-label={ariaLabel ?? title ?? "Key figures"}
      className={`${live ? "relative -mb-[100svh] h-[200svh]" : "relative h-svh"} text-foreground ${className}`}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-background">
        <div aria-hidden="true" className="pointer-events-none absolute inset-[clamp(0.75rem,2vw,1.5rem)]">
          <NudgeFrame tone="foreground" className="size-full" />
        </div>

        <div className="absolute inset-0 mx-auto flex w-[var(--container)] flex-col justify-between gap-[2rem] pb-[clamp(2rem,7svh,4.5rem)] pt-[clamp(5.5rem,14svh,8rem)]">
          <NudgeHeader note={note} title={title} description={description} align="left" />

          <ul ref={listRef} className={`grid grid-cols-2 gap-[0.75rem] lg:gap-[1rem] ${wide}`}>
            {items.map((item, index) => {
              const parsed = parseValue(item.value);
              return (
                <motion.li
                  key={index}
                  initial={live ? { scale: 0.6, rotate: TILTS[index % 4] + 8, opacity: 0 } : false}
                  animate={play || reduce ? { scale: 1, rotate: TILTS[index % 4], opacity: 1 } : undefined}
                  transition={live ? { type: "spring", stiffness: 440, damping: 17, delay: index * 0.06 } : { duration: 0 }}
                  className={`flex min-w-0 flex-col gap-[0.5rem] px-[clamp(0.875rem,1.6vw,1.25rem)] py-[clamp(0.875rem,1.6vw,1.25rem)] [container-type:inline-size] ${BLOCKS[index % 4]}`}
                >
                  <NickhoOdometer
                    value={parsed.num}
                    prefix={item.prefix ?? parsed.prefix}
                    suffix={item.suffix ?? parsed.suffix}
                    play={play || reduce}
                    duration={1.2}
                    delay={0.2 + index * 0.08}
                    className="font-mono text-[length:min(var(--text-h2),22cqi)] leading-none tracking-[-0.03em]"
                  />
                  <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.25] tracking-[var(--label-tracking)] text-balance opacity-90">{item.label}</p>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {live && <motion.div aria-hidden="true" style={{ opacity: shade }} className="pointer-events-none absolute inset-0 z-[5] bg-black/20" />}
      </div>
    </section>
  );
}
