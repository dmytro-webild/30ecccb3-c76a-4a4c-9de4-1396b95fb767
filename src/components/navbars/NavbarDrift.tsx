"use client";

import { useRef, useState } from "react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import { MadParrotIcon } from "@/components/kit/MadParrotSvg";

type NavItem = { name: string; href: string };

type NavbarDriftProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  className?: string;
};

const defaultNav: NavItem[] = [
  { name: "IMPACT", href: "/#galaxy" },
  { name: "ABOUT", href: "/about" },
  { name: "SERVICES", href: "/services" },
  { name: "WORK", href: "/work" },
  { name: "CONTACT", href: "/contact" },
];

export default function NavbarDrift({
  brand = "Mad Parrot",
  logoSrc,
  navItems = defaultNav,
  primaryButton = { text: "START A BRIEF", href: "/contact" },
  className = "",
}: NavbarDriftProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  return (
    <header className={`fixed left-1/2 top-3.5 z-50 w-[min(52rem,100%-2*var(--gutter))] -translate-x-1/2 ${className}`}>
      <div ref={panelRef} className="relative border border-border bg-[color-mix(in_srgb,var(--background)_75%,transparent)] text-foreground backdrop-blur-[14px]">
        <div className="flex h-[3.25rem] items-center justify-between gap-4 py-1.5 pl-4 pr-2">
          <a href="/" className="flex items-center gap-2.5 text-[length:var(--text-body)] font-medium uppercase tracking-[0.1em]">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} className="h-5 w-auto object-contain" />
            ) : (
              <div className="flex items-center gap-2">
                <MadParrotIcon className="h-5 w-5 text-primary" />
                <span className="font-mono tracking-wider">{brand}</span>
              </div>
            )}
          </a>

          <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href + item.name}
                href={item.href}
                className="whitespace-nowrap font-mono text-[length:var(--text-small)] uppercase text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex h-full items-center gap-2">
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary hidden h-full min-h-0 gap-2 px-4 font-mono text-[length:var(--text-small)] uppercase md:flex">
                <p>{primaryButton.text}</p>
                <p aria-hidden="true">·</p>
              </a>
            )}

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex aspect-square h-full items-center justify-center border border-border text-foreground md:hidden"
            >
              <div aria-hidden="true" className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <div aria-hidden="true" className={`absolute h-px w-4 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>

        <div className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} inert={!open}>
          <div className="overflow-hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col border-t border-border px-4 pb-4 pt-2">
              {navItems.map((item) => (
                <a
                  key={item.href + item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-border/60 py-3.5 font-mono text-[length:var(--text-body-lg)] uppercase text-foreground"
                >
                  {item.name}
                </a>
              ))}
              {primaryButton && (
                <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary mt-4 w-full text-center font-mono uppercase">
                  <p className="btn-label">{primaryButton.text}</p>
                </a>
              )}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
