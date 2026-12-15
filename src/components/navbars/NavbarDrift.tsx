"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import { MadParrotIcon, MadParrotLogo } from "@/components/kit/MadParrotSvg";

type NavItem = { name: string; href: string; tag?: string };
type Button = { text: string; href: string };

type NavbarDriftProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  primaryButton?: Button;
  secondaryButton?: Button;
  className?: string;
};

const defaultNav: NavItem[] = [
  { name: "ABOUT", href: "#model" },
  { name: "SERVICES", href: "#services" },
  { name: "WORK", href: "#services" },
  { name: "IMPACT", href: "#galaxy" },
  { name: "CONTACT", href: "#contact" },
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;
const variantSpring = { type: "spring", bounce: 0, duration: 0.8 } as const;

export default function NavbarDrift({
  brand = "MAD PARROT",
  logoSrc,
  navItems = defaultNav,
  primaryButton = { text: "START A BRIEF", href: "#contact" },
  secondaryButton,
  className = "",
}: NavbarDriftProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useMenuDialog(open, panelRef, () => setOpen(false));

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const solid = scrolled || open;

  return (
    <motion.nav
      aria-label="Main navigation"
      initial={reduce ? false : { opacity: 0, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={spring}
      className={`fixed inset-x-0 top-[0.75rem] z-[60] ${className}`}
    >
      <div
        className={`relative mx-auto w-[var(--container)] rounded-[var(--radius-card)] border border-border/80 transition-colors duration-700 ${
          solid
            ? "bg-[color-mix(in_srgb,var(--card)_92%,transparent)] text-card-foreground backdrop-blur-[12px] shadow-sm"
            : "bg-background/90 text-foreground backdrop-blur-md"
        }`}
      >
        <div className="flex h-[3.5rem] items-center justify-between gap-[var(--gap)] pl-[1rem] pr-[0.375rem] lg:pl-[1.25rem] lg:pr-[0.625rem]">
          <a href="#home" aria-label={brand} className="flex min-h-[44px] min-w-0 items-center gap-2.5">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[1.75rem] w-auto max-w-[40vw] object-contain" />
            ) : (
              <div className="flex items-center gap-2.5">
                <MadParrotIcon className="h-5 w-auto text-foreground" />
                <MadParrotLogo className="h-4.5 w-auto text-foreground" />
              </div>
            )}
          </a>

          <div className="hidden min-w-0 items-center gap-[clamp(1rem,2.2vw,2rem)] lg:flex">
            {navItems.map((item, i) => (
              <a
                key={`${i}-${item.name}`}
                href={item.href}
                className="whitespace-nowrap text-[length:var(--text-small)] font-medium uppercase tracking-[0.12em] opacity-80 transition-opacity duration-300 hover:opacity-100"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-[0.5rem]">
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary btn-sm hidden lg:inline-flex">
                {secondaryButton.text}
              </a>
            )}
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary btn-sm hidden lg:inline-flex">
                {primaryButton.text}
              </a>
            )}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative flex size-[44px] items-center justify-center lg:hidden"
            >
              <div aria-hidden="true" className="relative h-[8px] w-[18px]">
                <motion.div
                  initial={false}
                  animate={open ? { top: "50%", y: "-50%", rotate: 45 } : { top: "0%", y: "0%", rotate: 0 }}
                  transition={variantSpring}
                  className="absolute left-0 h-[1.5px] w-full rounded-full bg-current"
                />
                <motion.div
                  initial={false}
                  animate={open ? { top: "50%", y: "-50%", rotate: -45 } : { top: "100%", y: "-100%", rotate: 0 }}
                  transition={variantSpring}
                  className="absolute left-0 h-[1.5px] w-full rounded-full bg-current"
                />
              </div>
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0 } : variantSpring}
              className="overflow-hidden border-t border-border bg-card text-card-foreground rounded-b-[var(--radius-card)] lg:hidden"
            >
              <div className="flex flex-col gap-[1.25rem] px-[1.25rem] pb-[1.5rem] pt-[1rem]">
                <div className="flex flex-col gap-1">
                  {navItems.map((item, i) => (
                    <motion.a
                      key={`${i}-${item.name}`}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...spring, delay: 0.05 + i * 0.04 }}
                      className="flex items-center justify-between py-2.5 text-[length:var(--text-body)] font-medium uppercase tracking-[0.15em] border-b border-border/50"
                    >
                      {item.name}
                      <MadParrotIcon className="size-4 opacity-40" />
                    </motion.a>
                  ))}
                </div>
                {primaryButton && (
                  <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary w-full text-center">
                    {primaryButton.text}
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
