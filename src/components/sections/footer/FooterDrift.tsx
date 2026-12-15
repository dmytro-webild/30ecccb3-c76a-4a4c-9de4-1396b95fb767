"use client";

import { MadParrotLogo } from "@/components/kit/MadParrotSvg";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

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
      { text: "Overview", href: "/" },
      { text: "Our Approach", href: "/about" },
      { text: "Capabilities", href: "/services" },
      { text: "About Us", href: "/about" },
    ],
  },
  {
    title: "Results",
    links: [
      { text: "Data & Metrics", href: "/#galaxy" },
      { text: "Global Network", href: "/#globe" },
      { text: "Work & Results", href: "/work" },
      { text: "Start a Brief", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { text: "Get in Touch", href: "/contact" },
      { text: "Twitter", href: "https://twitter.com" },
      { text: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
];

export default function FooterDrift({
  brand = "Mad Parrot",
  logoSrc,
  note = "High-impact creative agency delivering digital transformation, bold branding, and conversion-focused interactive design.",
  columns = defaultColumns,
  copyright = "© 2026 Mad Parrot. All rights reserved.",
  ariaLabel,
  className = "",
}: FooterDriftProps) {
  const columnList = columns.length > 0 ? columns : defaultColumns;

  return (
    <footer aria-label={ariaLabel ?? "Footer"} className={cn("relative pb-[var(--gutter)] pt-[clamp(2rem,4vw,3rem)] text-foreground overflow-x-clip", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-2 gap-8 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:p-8">
        <div className="col-span-2 grid content-start gap-[1.125rem] lg:col-span-1">
          <a href="/" className="flex items-center gap-2.5">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} className="h-5 w-auto object-contain" />
            ) : (
              <MadParrotLogo className="h-5 w-auto text-foreground" />
            )}
          </a>
          {note && (
            <p className="max-w-[18.75rem] text-balance font-mono text-[length:var(--text-label)] uppercase leading-[1.35] tracking-[0.02em] text-muted-foreground">
              {note}
            </p>
          )}
        </div>

        {columnList.map((col) => (
          <div key={col.title}>
            <h3 className="mb-[1.125rem] font-mono text-[length:var(--text-label)] uppercase tracking-[0.04em] text-foreground">
              {col.title}
            </h3>
            <ul className="grid gap-2.5 font-mono text-[length:var(--text-small)] text-muted-foreground">
              {col.links.map((link) => (
                <li key={link.text}>
                  <a href={link.href} className="transition-colors duration-300 hover:text-foreground">
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {copyright && (
          <p className="col-span-2 border-t border-border pt-6 font-mono text-[length:var(--text-label)] text-muted-foreground lg:col-span-4">
            {copyright}
          </p>
        )}
      </div>
    </footer>
  );
}
