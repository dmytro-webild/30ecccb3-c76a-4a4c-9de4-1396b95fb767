"use client";

import { MadParrotLogo } from "@/components/kit/MadParrotSvg";
import BlurReveal from "@/components/kit/BlurReveal";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type MadParrotLogoBannerProps = {
  className?: string;
  tagline?: string;
};

export default function MadParrotLogoBanner({
  className = "",
  tagline = "OFFICIAL BRAND STUDIO",
}: MadParrotLogoBannerProps) {
  return (
    <section
      aria-label="Mad Parrot Brand Banner"
      className={cn("relative isolate w-full pt-[clamp(5.5rem,7.5vw,7rem)] pb-[clamp(1rem,2vw,1.5rem)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center justify-center border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] text-center backdrop-blur-[14px] lg:p-8">
          <BlurReveal delay={0.1} className="flex items-center justify-center">
            <MadParrotLogo
              fill="currentColor"
              className="h-[clamp(3.5rem,8vw,6rem)] w-auto text-foreground transition-transform duration-500 hover:scale-105"
            />
          </BlurReveal>

          {tagline && (
            <BlurReveal
              delay={0.2}
              as="p"
              className="mt-4 font-mono text-[length:var(--text-label)] uppercase tracking-[0.2em] text-muted-foreground"
            >
              {tagline}
            </BlurReveal>
          )}
        </div>
      </div>
    </section>
  );
}
