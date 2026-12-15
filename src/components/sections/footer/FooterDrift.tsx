"use client";

type Column = {
  title: string;
  links: { text: string; href: string }[];
};

type FooterDriftProps = {
  brand?: string;
  note?: string;
  columns?: Column[];
  copyright?: string;
  wordmark?: string[];
  className?: string;
};

const defaultColumns: Column[] = [
  {
    title: "Agency",
    links: [
      { text: "Overview", href: "#home" },
      { text: "Our Approach", href: "#stars" },
      { text: "Capabilities", href: "#services" },
      { text: "Selected Works", href: "#model" },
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

export default function FooterDrift({
  brand = "Mad Parrot",
  note = "High-impact creative agency delivering digital transformation, bold branding, and conversion-focused interactive design.",
  columns = defaultColumns,
  copyright = "© 2026 Mad Parrot. All rights reserved.",
  wordmark = ["MAD PARROT"],
  className = "",
}: FooterDriftProps) {
  const columnList = columns.length > 0 ? columns : defaultColumns;

  return (
    <footer aria-label="Footer" className={`relative isolate overflow-clip text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <div className="h-px bg-border" />
        <div className="grid grid-cols-2 gap-x-[var(--gap)] gap-y-10 pt-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-12">
          <div className="col-span-2 grid content-start gap-4 lg:col-span-5">
            <a href="#home" className="flex w-fit items-center gap-2.5 text-[length:var(--text-small)] font-medium uppercase tracking-[0.14em]">
              <svg viewBox="0 0 12 12" aria-hidden="true" className="size-[13px]">
                <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <p className="font-semibold tracking-wider">{brand}</p>
            </a>
            {note && <p className="max-w-[20rem] text-balance text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">{note}</p>}
          </div>
          {columnList.map((col) => (
            <div key={col.title} className="grid content-start gap-4 lg:col-span-2">
              <h3 className="font-sans text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground">{col.title}</h3>
              <ul className="grid gap-2">
                {col.links.map((link) => (
                  <li key={link.text}>
                    <a href={link.href} className="text-[length:var(--text-small)] text-foreground/90 transition-opacity duration-300 hover:text-foreground hover:opacity-100">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] h-px bg-border" />
        {copyright && <p className="relative z-10 py-5 text-[length:var(--text-label)] font-medium text-muted-foreground">{copyright}</p>}
      </div>
      {wordmark.length > 0 && (
        <div aria-hidden="true" className="mx-auto w-[var(--container)] overflow-hidden pb-4 text-center select-none">
          <h2 className="facet-wordmark -mt-[0.1em] pt-[0.1em] text-[length:var(--text-wordmark)] font-black leading-[0.78] tracking-[-0.01em]">
            {wordmark.join(" ")}
          </h2>
        </div>
      )}
    </footer>
  );
}
