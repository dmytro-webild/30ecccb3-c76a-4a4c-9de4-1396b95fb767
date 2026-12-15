"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "motion/react";
import { MadParrotIcon, MadParrotLogo } from "@/components/kit/MadParrotSvg";

type LoaderParticleCountProps = {
  brand?: string;
  label?: string;
  count?: number;
  introDelay?: number;
  onComplete?: () => void;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function LoaderParticleCount({
  brand = "Mad Parrot",
  label = "Creative Studio",
  count = 100,
  introDelay = 1.0,
  onComplete,
}: LoaderParticleCountProps) {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  const numRef = useRef<HTMLParagraphElement>(null);
  const finish = useRef(onComplete);

  useEffect(() => {
    finish.current = onComplete;
  });

  useEffect(() => {
    if (reduce) {
      setDone(true);
      finish.current?.();
      return;
    }
    const fmt = (v: number) => `${Math.round(v)}%`;
    const run = animate(0, count, {
      duration: Math.max(0.4, introDelay - 0.2),
      ease: EASE,
      onUpdate: (v) => {
        if (numRef.current) numRef.current.textContent = fmt(v);
      },
    });
    const t = window.setTimeout(() => {
      setDone(true);
      finish.current?.();
    }, (introDelay + 0.8) * 1000);
    return () => {
      run.stop();
      window.clearTimeout(t);
    };
  }, [reduce, count, introDelay]);

  if (done) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.7, delay: introDelay, ease: EASE }}
      className="fixed inset-0 z-[200] bg-background text-foreground"
    >
      <motion.div
        animate={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, delay: introDelay, ease: EASE }}
        className="mx-auto flex h-full w-[var(--container)] flex-col justify-between py-10"
      >
        <div className="flex items-center gap-3">
          <MadParrotIcon className="size-6 text-foreground" />
          <span className="text-xs uppercase tracking-[0.2em] font-medium text-muted-foreground">{brand}</span>
        </div>
        <div className="flex items-end justify-between border-b border-border pb-6">
          <div>
            <MadParrotLogo className="h-9 w-auto text-foreground" />
            <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
          </div>
          <p ref={numRef} className="text-4xl font-light tabular-nums tracking-tighter text-foreground">
            0%
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
