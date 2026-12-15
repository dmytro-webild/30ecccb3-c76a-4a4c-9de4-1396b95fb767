"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { MadParrotIcon, MadParrotLogo } from "@/components/kit/MadParrotSvg";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

type FooterDriftProps = {
  brand?: string;
  logoSrc?: string;
  note?: string;
  columns?: FooterColumn[];
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultColumns: FooterColumn[] = [
  {
    title: "Agency",
    links: [
      { text: "Overview", href: "#home" },
      { text: "Our Approach", href: "#stars" },
      { text: "Capabilities", href: "#services" },
      { text: "About Us", href: "#model" },
    ],
  },
  {
    title: "Results",
    links: [
      { text: "Data & Metrics", href: "#galaxy" },
      { text: "Client Stories", href: "#testimonial" },
      { text: "Start a Brief", href: "#contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { text: "Get in Touch", href: "#contact" },
      { text: "Twitter", href: "https://twitter.com" },
      { text: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function FooterDrift({
  brand = "MAD PARROT",
  logoSrc,
  note = "High-impact creative agency delivering digital transformation, bold branding, and conversion-focused interactive design.",
  columns = defaultColumns,
  copyright = "© 2026 Mad Parrot. All rights reserved.",
  ariaLabel,
  className = "",
}: FooterDriftProps) {
  const reduce = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLParagraphElement>(null);
  const [fontSizePx, setFontSizePx] = useState<number | null>(null);
  const mark = (brand || "MAD PARROT").toUpperCase();

  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = measureRef.current;
    if (!box || !text) return;
    const fit = () => {
      const boxWidth = box.clientWidth;
      const textWidth = text.getBoundingClientRect().width || text.scrollWidth;
      if (boxWidth > 0 && textWidth > 0) {
        setFontSizePx((boxWidth / textWidth) * 99.5);
      }
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [mark]);

  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { ...spring, delay } };

  const shown = (columns.length > 0 ? columns : defaultColumns).slice(0, 4);

  return (
    <footer aria-label={ariaLabel ?? `${brand} footer`} className={cn("relative bg-background pt-[calc(var(--section-space)/2)] text-foreground", className)}>
      <div className="relative isolate mx-[var(--panel-inset)] mb-[var(--panel-inset)] overflow-hidden rounded-[var(--radius-card)] border border-border bg-card pt-[clamp(2.5rem,5vw,4.5rem)] text-card-foreground shadow-sm">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2.5rem,5vw,3.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <motion.div {...rise(0)} className="flex flex-col gap-4">
            <a href="#home" aria-label={brand} className="flex w-fit items-center gap-3">
              {logoSrc ? (
                <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[clamp(2rem,3vw,2.5rem)] w-auto max-w-[60vw] object-contain" />
              ) : (
                <div className="flex items-center gap-3">
                  <MadParrotIcon className="h-6 w-auto text-foreground" />
                  <MadParrotLogo className="h-5 w-auto text-foreground" />
                </div>
              )}
            </a>
            {note && <p className="max-w-[20rem] text-[length:var(--text-small)] text-muted-foreground leading-[1.5]">{note}</p>}
          </motion.div>

          {shown.length > 0 && (
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-[var(--gap)] gap-y-[2.5rem] sm:grid-cols-3">
              {shown.map((column, i) => (
                <motion.div key={`${i}-${column.title}`} {...rise(0.1 + i * 0.08)} className="flex min-w-0 flex-col gap-[1rem]">
                  <h3 className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em] text-muted-foreground">{column.title}</h3>
                  <div className="flex flex-col gap-[0.5rem]">
                    {column.links.slice(0, 8).map((link, j) => (
                      <a
                        key={`${j}-${link.text}`}
                        href={link.href}
                        className="w-fit text-[length:var(--text-body)] leading-[1.5] opacity-80 transition-opacity duration-300 hover:opacity-100"
                      >
                        {link.text}
                      </a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </nav>
          )}
        </div>

        <div className="mx-auto mt-[clamp(3rem,6vw,5rem)] flex w-[var(--container)] flex-wrap items-center justify-between gap-x-[var(--gap)] gap-y-[0.75rem] border-t border-border pt-[1.25rem]">
          {copyright && <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">{copyright}</p>}
          <a href="#home" className="group flex items-center gap-[0.625rem] text-[length:var(--text-small)] font-medium uppercase tracking-[0.1em] leading-[1.5]">
            BACK TO TOP
            <div className="flex size-[2rem] items-center justify-center rounded-[0.625rem] border border-border bg-background transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[1rem]" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </div>
          </a>
        </div>

        <div ref={boxRef} aria-hidden="true" className="relative mx-auto mt-[clamp(1.5rem,4vw,3rem)] w-[var(--container)] min-w-0">
          <p
            ref={measureRef}
            className="invisible absolute left-0 top-0 w-max whitespace-pre font-[family-name:var(--font-wordmark)] text-[100px] font-semibold leading-none tracking-[-0.04em] pointer-events-none select-none"
          >
            {mark}
          </p>
          <div
            style={{ fontSize: fontSizePx ? `${fontSizePx}px` : "var(--text-wordmark)" }}
            className="h-[0.88em] overflow-hidden flex items-end"
          >
            <motion.p
              initial={reduce ? false : { y: "0.3em" }}
              whileInView={{ y: "0em" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={spring}
              className="whitespace-pre font-[family-name:var(--font-wordmark)] font-semibold leading-none tracking-[-0.04em] text-foreground opacity-90"
            >
              {mark}
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  );
}
