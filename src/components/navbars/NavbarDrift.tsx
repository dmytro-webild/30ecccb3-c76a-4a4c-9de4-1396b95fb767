"use client";

import { useEffect, useRef, useState } from "react";
import { introSignal } from "@/components/kit/introSignal";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Sparkle, type LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import useMenuDialog from "@/components/kit/useMenuDialog";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarDriftProps = {
  brand?: string;
  logoSrc?: string;
  logoIcon?: LucideIcon;
  navItems?: NavItem[];
  primaryButton?: Button;
  secondaryButton?: Button;
  activeIndex?: number;
  menuText?: string;
  closeText?: string;
  introDelay?: number;
  className?: string;
};

const defaultNav: NavItem[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#model" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#model" },
];

export default function NavbarDrift({
  brand = "Mad Parrot",
  logoSrc,
  logoIcon: LogoIcon = Sparkle,
  navItems = defaultNav,
  primaryButton = { text: "Get in Touch", href: "#contact" },
  secondaryButton,
  activeIndex = 0,
  menuText = "Menu",
  closeText = "Close",
  className = "",
}: NavbarDriftProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(() => typeof window === "undefined" || !introSignal.isClaimed() || introSignal.isRevealed());

  useEffect(() => introSignal.onReveal(() => setShown(true)), []);
  const panelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", (value) => {
    if (navRef.current) navRef.current.dataset.scrolled = String(value > 24);
  });

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Main"
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-16 border-b border-transparent transition-[opacity,background-color,border-color] duration-700 data-[scrolled=true]:border-foreground/[0.08] data-[scrolled=true]:bg-background/55 data-[scrolled=true]:backdrop-blur-[16px]",
          !shown && "opacity-0",
          open && "border-foreground/[0.08] bg-background/55 backdrop-blur-[16px]",
          className,
        )}
      >
        <div className="mx-auto flex h-full w-[var(--container)] items-center justify-between gap-4">
          <a href="#home" className="flex min-w-0 shrink-0 items-center gap-2 lg:flex-1">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-7 w-auto max-w-[9rem] object-contain" />
            ) : (
              <>
                <div className="flex size-6 shrink-0 items-center justify-center rounded-[0.375rem] bg-foreground text-background">
                  <LogoIcon aria-hidden="true" strokeWidth={2} className="size-3.5" />
                </div>
                <p className="truncate py-0.5 text-[length:var(--text-body-lg)] font-medium leading-[1.2] tracking-[-0.02em]">{brand}</p>
              </>
            )}
          </a>

          {navItems.length > 0 && (
            <ul className="hidden items-center gap-6 lg:flex">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`}>
                  <a
                    href={item.href}
                    aria-current={i === activeIndex ? "page" : undefined}
                    className={cn(
                      "whitespace-nowrap text-[length:var(--text-small)] leading-none transition-colors duration-300",
                      i === activeIndex ? "text-foreground font-medium" : "text-foreground/85 hover:text-foreground",
                    )}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="flex shrink-0 items-center justify-end gap-3 lg:flex-1">
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary hidden h-10 items-center rounded-[var(--radius-button)] px-4 text-[length:var(--text-small)] lg:inline-flex">
                {secondaryButton.text}
              </a>
            )}
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary hidden h-10 items-center rounded-[var(--radius-button)] px-4 text-[length:var(--text-small)] lg:inline-flex">
                {primaryButton.text}
              </a>
            )}
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((value) => !value)}
              className="btn-secondary relative flex size-10 items-center justify-center rounded-[var(--radius-button)] lg:hidden"
            >
              <div aria-hidden="true" className={cn("absolute h-px w-4 bg-current transition-transform duration-300", open ? "rotate-45" : "-translate-y-[0.1875rem]")} />
              <div aria-hidden="true" className={cn("absolute h-px w-4 bg-current transition-transform duration-300", open ? "-rotate-45" : "translate-y-[0.1875rem]")} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          />
        )}
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-50 lg:hidden"
          >
            <div className="kit-card mx-auto mt-2 flex w-[var(--container)] flex-col gap-1 p-4">
              {navItems.map((item, i) => (
                <a
                  key={`${i}-${item.href}`}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex h-11 items-center border-b border-foreground/[0.06] text-[length:var(--text-body-lg)] leading-none",
                    i === activeIndex && "font-medium text-foreground",
                  )}
                >
                  {item.name}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2">
                {primaryButton && (
                  <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary inline-flex h-11 w-full items-center justify-center px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)]">
                    {primaryButton.text}
                  </a>
                )}
                {secondaryButton && (
                  <a href={secondaryButton.href} onClick={() => setOpen(false)} className="btn-secondary inline-flex h-11 w-full items-center justify-center px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)]">
                    {secondaryButton.text}
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
