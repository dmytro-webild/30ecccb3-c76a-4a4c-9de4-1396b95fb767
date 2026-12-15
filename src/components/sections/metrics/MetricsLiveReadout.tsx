import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import { useDriftStats, type DriftStats } from "@/components/kit/driftStats";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Live = keyof DriftStats;

type Item = { value: string; label: string; live?: Live };

type MetricsLiveReadoutProps = {
  title?: string;
  description?: string;
  items?: Item[];
  ariaLabel?: string;
  className?: string;
};

const FORMAT: Record<Live, (n: number) => string> = {
  count: (n) => (n >= 1000 ? `${Math.round(n / 1000)}k` : String(n)),
  frameMs: (n) => n.toFixed(1),
  firstFrame: (n) => n.toFixed(1),
  fps: (n) => String(Math.round(n)),
};

const DEFAULT_ITEMS: Item[] = [
  { value: "64k", label: "Live particles", live: "count" },
  { value: "8.3", label: "Frame time, ms", live: "frameMs" },
  { value: "0.4", label: "First frame, secs", live: "firstFrame" },
  { value: "120", label: "Frames per sec", live: "fps" },
];

const MetricsLiveReadout = ({
  title = "Every pointer, a reply",
  description = "Each particle on this page is drawn live. The numbers below are measured in your browser as you read.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: MetricsLiveReadoutProps) => {
  const stats = useDriftStats();
  const show = (item: Item) => (item.live && stats[item.live] > 0 ? FORMAT[item.live](stats[item.live]) : item.value);

  return (
    <section data-drift="galaxy" aria-label={ariaLabel ?? title} className={cn("relative flex min-h-svh flex-col justify-between gap-[clamp(14rem,40svh,24rem)] py-[var(--section-space)]", className)}>
      <div className="mx-auto w-[var(--container)] text-center">
        <div className="mx-auto w-fit max-w-full border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <BlurReveal as="h2" className="mx-auto max-w-[14ch] text-balance text-[length:var(--text-h1)]">
            {title}
          </BlurReveal>
        </div>
      </div>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        {description && (
          <BlurReveal as="p" delay={0.1} className="max-w-[24rem] text-balance text-center text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">
            {description}
          </BlurReveal>
        )}
        <div className="w-full overflow-hidden border-t border-border">
          <ul className="-mb-px -ml-px grid grid-cols-2 lg:grid-cols-4">
            {items.map((item, i) => (
              <li key={i} className="flex flex-col gap-1.5 border-b border-l border-border px-4 py-6 lg:px-[var(--gutter)] lg:pt-[2.875rem] lg:pb-[3.125rem]">
                {item.live && <p className="sr-only">{item.value}</p>}
                <p aria-hidden={item.live ? true : undefined} className="whitespace-nowrap border-l border-muted-foreground pl-3.5 text-[length:var(--text-h3)] font-light leading-[1.1] tabular-nums">{show(item)}</p>
                <p className="pl-[0.9375rem] text-[length:var(--text-small)] leading-[1.35] text-muted-foreground">{item.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default MetricsLiveReadout;
