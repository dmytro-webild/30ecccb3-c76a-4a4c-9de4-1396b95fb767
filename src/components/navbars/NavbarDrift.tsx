"use client";

import { useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import { MadParrotLogo } from "@/components/kit/MadParrotSvg";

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
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "SERVICES", href: "/services" },
  { name: "WORK", href: "/work" },
  { name: "CONTACT", href: "/contact" },
  { name: "IMPACT", href: "/#galaxy" },
];

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function NavbarDrift({
  brand = "Mad Parrot",
  logoSrc,
  navItems = defaultNav,
  primaryButton = { text: "START A BRIEF", href: "/contact" },
  className = "",
}: NavbarDriftProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const hidden = useRef(false);
  const y = useMotionValue("0%");
  const { scrollY } = useScroll();
  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    const hide = v > 120 && v > prev;
    if (hide === hidden.current) return;
    hidden.current = hide;
    animate(y, hide ? "-110%" : "0%", { duration: reduce ? 0 : 0.6, ease: EXPO_OUT });
  });

  return (
    <>
      <motion.nav
        aria-label="Main"
        style={{ y: open ? "0%" : y }}
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between py-3 px-[var(--gutter)] text-foreground ${className}`}
      >
        <div className="kit-glass mx-auto flex w-[var(--container)] items-center justify-between p-2.5 px-4">
          <a href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80" aria-label={brand}>
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-6 w-auto object-contain" />
            ) : (
              <MadParrotLogo className="h-6 w-auto text-foreground fill-current shrink-0" />
            )}
            <span className="font-mono text-[length:var(--text-small)] font-semibold uppercase tracking-wider text-foreground">
              {brand}
            </span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href + item.name}
                href={item.href}
                className="font-mono text-[length:var(--text-small)] font-medium uppercase tracking-wider text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary hidden font-mono text-[length:var(--text-small)] uppercase md:inline-flex">
                <span className="btn-label">{primaryButton.text}</span>
              </a>
            )}

            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-none border border-border bg-card/60 px-3 transition-colors hover:bg-foreground hover:text-background md:hidden"
            >
              <span className="font-mono text-[length:var(--text-label)] uppercase">{open ? "CLOSE" : "MENU"}</span>
              <div aria-hidden="true" className="relative h-2 w-4">
                <div className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <div className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.6, ease: EXPO_OUT }}
            className="fixed inset-0 z-[55] flex flex-col bg-background/95 backdrop-blur-xl px-[var(--gutter)] pb-8 pt-24 text-foreground"
          >
            <ul className="mx-auto flex w-[var(--container)] flex-col gap-3 overflow-y-auto">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="border-b border-border pb-3">
                  <a href={item.href} onClick={() => setOpen(false)} className="group flex items-baseline gap-4">
                    <span className="font-mono text-[length:var(--text-label)] text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[length:var(--text-h2)] font-light uppercase tracking-tight transition-colors duration-300 group-hover:text-accent">
                      {item.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            {primaryButton && (
              <div className="mx-auto mt-auto flex w-[var(--container)] justify-between items-center pt-6 border-t border-border">
                <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary w-full text-center">
                  <span className="btn-label">{primaryButton.text}</span>
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
