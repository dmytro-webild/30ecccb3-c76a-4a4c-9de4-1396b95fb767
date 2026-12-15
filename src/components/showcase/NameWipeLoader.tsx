"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { MadParrotIcon } from "@/components/kit/MadParrotSvg";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type NameWipeLoaderProps = {
  onComplete?: () => void;
  className?: string;
};

const EASE = CustomEase.create("logo-wipe", "0.625, 0.05, 0, 1");

const NameWipeLoader = ({ onComplete, className }: NameWipeLoaderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const doneRef = useRef(onComplete);
  useEffect(() => {
    doneRef.current = onComplete;
  });

  useGSAP(
    () => {
      const finish = () => {
        setDone(true);
        doneRef.current?.();
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }
      gsap
        .timeline({ delay: 0.1, defaults: { ease: EASE }, onComplete: finish })
        .fromTo("[data-panel]", { yPercent: 0 }, { yPercent: 0, duration: 0.1 }, 0)
        .fromTo("[data-logo]", { scale: 0.85, opacity: 0, y: 35 }, { scale: 1, opacity: 1, y: 0, duration: 0.9 }, 0.1)
        .set("[data-cover]", { autoAlpha: 0 })
        .to("[data-logo]", { yPercent: -110, opacity: 0, duration: 0.7 }, "+=0.7")
        .to("[data-panel]", { yPercent: -100, duration: 0.95 }, "<0.1");
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div ref={ref} role="status" aria-label="Loading" className={cn("fixed inset-0 z-[100] overflow-clip pointer-events-none", className)}>
      <div data-cover className="absolute inset-0 bg-[#DB95D2]" />
      <div data-panel aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-[#DB95D2] px-6 text-white">
        <div className="overflow-hidden p-4">
          <div data-logo className="flex items-center justify-center gap-3 text-center">
            <MadParrotIcon className="h-10 w-10 text-white" />
            <span className="font-sans text-3xl font-bold tracking-widest text-white md:text-5xl">
              MAD PARROT
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NameWipeLoader;
