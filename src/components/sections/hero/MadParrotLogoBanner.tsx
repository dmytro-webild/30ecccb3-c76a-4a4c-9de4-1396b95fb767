"use client";

import { motion, useReducedMotion } from "motion/react";
import { MadParrotLogo } from "@/components/kit/MadParrotSvg";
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
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Mad Parrot Brand Banner"
      className={cn("relative isolate w-full overflow-hidden pt-[clamp(5.5rem,7.5vw,7rem)] pb-[clamp(1.5rem,3vw,2.5rem)] text-white", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center justify-center overflow-hidden rounded-[var(--radius-card)] bg-[#DB95D2] px-6 py-[clamp(2.5rem,5vw,4.5rem)] text-center shadow-lg border border-white/20"
        >
          {/* Ambient background glow & subtle pattern overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-black/10" />
          <motion.div
            animate={reduce ? undefined : { opacity: [0.3, 0.6, 0.3], scale: [0.95, 1.05, 0.95] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-1/2 left-1/2 -translate-x-1/2 size-[28rem] rounded-full bg-white/20 blur-3xl"
          />

          {/* Minimal animated centered logo */}
          <motion.div
            animate={
              reduce
                ? undefined
                : {
                    y: [-4, 4, -4],
                    scale: [1, 1.018, 1],
                  }
            }
            transition={{
              repeat: Infinity,
              duration: 4.5,
              ease: "easeInOut",
            }}
            className="relative z-10 flex items-center justify-center"
          >
            <MadParrotLogo
              fill="white"
              className="h-[clamp(3.5rem,10vw,7.5rem)] w-auto text-white drop-shadow-md transition-transform duration-500 hover:scale-105"
            />
          </motion.div>

          {tagline && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative z-10 mt-[clamp(0.75rem,1.5vw,1.25rem)] text-[length:var(--text-small)] font-medium uppercase tracking-[0.2em] text-white/90"
            >
              {tagline}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
