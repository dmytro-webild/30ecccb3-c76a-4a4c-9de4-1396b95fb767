"use client";

import { Sparkle, type LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href?: string };
type FooterColumn = { title: string; links: FooterLink[] };

type FooterDriftProps = {
  brand?: string;
  brandIcon?: LucideIcon;
  note?: string;
  columns?: FooterColumn[];
  copyright?: string;
  backToTop?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultColumns: FooterColumn[] = [
  {
    title: "Agency",
    links: [
      { text: "Home", href: "#home" },
      { text: "About Us", href: "#model" },
      { text: "Capabilities", href: "#services" },
      { text: "Selected Works", href: "#model" },
    ],
  },
  {
    title: "Services",
    links: [
      { text: "Branding & Visual Identity", href: "#services" },
      { text: "Publicity & Film PR", href: "#services" },
      { text: "Commercial & Brand Films", href: "#services" },
      { text: "Social & Creative", href: "#services" },
    ],
  },
  {
    title: "Connect",
    links: [
      { text: "Start a Brief", href: "#contact" },
      { text: "Email Us", href: "#contact" },
      { text: "Instagram", href: "https://instagram.com" },
      { text: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
];

export default function FooterDrift({
  brand = "Mad Parrot",
  brandIcon: BrandIcon = Sparkle,
  note = "High-impact 360° creative agency devoted to the craft of visual storytelling, branding, film PR, and commercial production.",
  columns = defaultColumns,
  copyright = "© 2026 MAD PARROT STUDIO. ALL RIGHTS RESERVED.",
  backToTop = "BACK TO TOP",
  ariaLabel,
  className = "",
}: FooterDriftProps) {
  return (
    <section aria-label={ariaLabel ?? "Footer"} className={cn("relative pt-[var(--section-space)] pb-[var(--gutter)] text-foreground", className)}>
      <div className="kit-card mx-auto w-[var(--container)] rounded-[calc(var(--radius-card)*1.5)] px-6 pt-10 pb-6 lg:px-10 lg:pt-14 lg:pb-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-12">
          <div className="flex flex-col gap-4 lg:w-[18rem] lg:shrink-0">
            <div className="flex items-center gap-2.5">
              <div aria-hidden="true" className="flex size-7 items-center justify-center rounded-[0.5rem] bg-foreground text-background">
                <BrandIcon className="size-4" strokeWidth={2} />
              </div>
              <p className="text-[length:var(--text-h2)] leading-[1.2] tracking-[var(--heading-tracking)] font-medium uppercase">{brand}</p>
            </div>
            {note && <p className="max-w-[18rem] text-[length:var(--text-body)] leading-relaxed text-muted-foreground">{note}</p>}
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:flex-1 lg:max-w-[44rem] lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
            {columns.map((col, i) => (
              <div key={`${col.title}-${i}`} className="flex flex-col gap-4">
                <h3 className="text-[length:var(--text-body-lg)] font-medium text-foreground uppercase tracking-[var(--label-tracking)] text-[length:var(--text-label)]">{col.title}</h3>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link, lIdx) => (
                    <li key={`${link.text}-${lIdx}`}>
                      <a href={link.href ?? "#"} className="text-[length:var(--text-body)] text-muted-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground">
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-foreground/[0.08] text-[length:var(--text-small)] text-muted-foreground">
          {copyright && <p>{copyright}</p>}
          {backToTop && (
            <a href="#home" className="hover:text-foreground transition-colors uppercase tracking-[var(--label-tracking)] text-[length:var(--text-label)]">
              {backToTop} &uarr;
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
