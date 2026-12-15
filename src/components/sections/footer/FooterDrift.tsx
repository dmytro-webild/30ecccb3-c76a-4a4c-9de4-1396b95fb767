import FitText from "@/components/kit/FitText";

type FooterDriftProps = {
  brand?: string;
  note?: string;
  columns?: { title: string; links: { text: string; href: string }[] }[];
  copyright?: string;
  className?: string;
};

export default function FooterDrift({
  brand = "Mad Parrot",
  note = "High-impact creative agency delivering digital transformation, bold branding, and conversion-focused interactive design.",
  columns = [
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
  ],
  copyright = "© 2026 Mad Parrot. All rights reserved.",
  className,
}: FooterDriftProps) {
  return (
    <footer aria-label="Footer" className={`relative isolate overflow-clip text-foreground ${className ?? ""}`}>
      <div className="mx-auto w-[var(--container)]">
        <div className="h-px bg-border" />
        <div className="grid grid-cols-2 gap-x-[var(--gap)] gap-y-10 pt-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-12">
          <div className="col-span-2 grid content-start gap-4 lg:col-span-5">
            <a href="#home" className="flex w-fit items-center gap-2.5 text-[length:var(--text-small)] font-medium uppercase tracking-[0.14em]">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 text-[var(--accent)]">
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="M 12.44 2.00 L 13.40 2.00 L 14.83 2.50 L 16.30 3.31 L 16.90 3.94 L 19.56 4.39 L 21.03 5.25 L 22.00 6.20 L 22.00 6.42 L 18.74 6.42 L 20.07 6.56 L 19.79 7.15 L 19.20 7.60 L 19.43 8.91 L 19.33 11.16 L 18.23 13.78 L 16.80 15.45 L 14.83 16.67 L 12.67 17.26 L 10.23 17.12 L 8.07 16.31 L 3.84 22.00 L 2.00 18.57 L 12.44 10.22 Z M 15.70 3.94 L 14.97 4.53 L 14.60 5.25 L 14.60 6.79 L 15.10 7.15 L 15.56 7.01 L 16.16 6.42 L 16.53 5.48 L 16.44 4.17 L 16.16 3.94 Z"
                />
              </svg>
              <p className="font-semibold text-foreground tracking-tight">{brand}</p>
            </a>
            {note && <p className="max-w-[18.75rem] text-balance text-[length:var(--text-small)] leading-[1.35] text-muted-foreground">{note}</p>}
          </div>
          {columns.map((col) => (
            <div key={col.title} className="grid content-start gap-4 lg:col-span-2">
              <h3 className="font-sans text-[length:var(--text-label)] normal-case tracking-normal text-muted-foreground">{col.title}</h3>
              <ul className="grid gap-1.5">
                {col.links.map((link) => (
                  <li key={link.text}>
                    <a href={link.href} className="text-[length:var(--text-small)] transition-opacity duration-300 hover:opacity-60">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] h-px bg-border" />
        {copyright && <p className="relative z-10 py-5 text-[length:var(--text-label)] text-muted-foreground">{copyright}</p>}
      </div>
      <FitText
        lines={["MAD PARROT", "360° CREATIVE"]}
        className="mx-auto w-[var(--container)] pb-[calc(var(--gutter)*0.4)]"
        lineClassName="facet-wordmark -mt-[0.14em] pt-[0.14em] font-black leading-[0.78] tracking-[-0.01em]"
      />
    </footer>
  );
}