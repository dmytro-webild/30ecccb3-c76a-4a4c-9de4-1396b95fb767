"use client";

import { useRef } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { MadParrotLogo } from "@/components/kit/MadParrotSvg";
import ButtonArrow from "@/components/buttons/ButtonArrow";
import RaggedRevealMenu from "@/components/showcase/RaggedRevealMenu";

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
  const hidden = useRef(false);
  const y = useMotionValue("0%");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    const hide = v > 120 && v > prev;
    if (hide === hidden.current) return;
    hidden.current = hide;
    animate(y, hide ? "-110%" : "0%", { duration: reduce ? 0 : 0.6, ease: EXPO_OUT });
  });

  const menuLinks = navItems.map((item) => ({ label: item.name, href: item.href }));

  return (
    <motion.nav
      aria-label="Main Navigation"
      style={{ y }}
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between py-3 px-[var(--gutter)] text-foreground ${className}`}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] items-center justify-between p-2.5 px-4 border-none">
        <a href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-80" aria-label={brand || "Mad Parrot"}>
          {logoSrc ? (
            <img src={logoSrc} alt={brand || "Mad Parrot"} loading="eager" decoding="async" className="h-6 w-auto object-contain" />
          ) : (
            <MadParrotLogo className="h-6 w-auto text-foreground fill-current shrink-0" />
          )}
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
            <div className="hidden md:inline-flex">
              <ButtonArrow text={primaryButton.text} href={primaryButton.href} variant="primary" />
            </div>
          )}

          {/* Ragged Reveal Corner Menu */}
          <RaggedRevealMenu
            logoText={brand}
            logoHref="/"
            links={menuLinks}
            moreLabel="QUICK LINKS"
            moreLinks={[
              { label: "Our Approach", href: "/about" },
              { label: "Capabilities", href: "/services" },
              { label: "Start a Brief", href: "/contact" },
            ]}
            feature={{
              label: primaryButton?.text || "START A BRIEF",
              href: primaryButton?.href || "/contact",
              imageSrc: "https://images.pexels.com/photos/6153355/pexels-photo-6153355.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=6153355&_wi=2",
            }}
          />
        </div>
      </div>
    </motion.nav>
  );
}
