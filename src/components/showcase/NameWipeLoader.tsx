"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { MadParrotLogo } from "@/components/kit/MadParrotSvg";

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
        .fromTo("[data-logo]", { scale: 0.8, opacity: 0, y: 25 }, { scale: 1, opacity: 1, y: 0, duration: 0.9 }, 0.1)
        .set("[data-cover]", { autoAlpha: 0 })
        .to("[data-logo]", { scale: 1.05, opacity: 0, duration: 0.6 }, "+=0.7")
        .to("[data-panel]", { yPercent: -100, duration: 0.85 }, "<0.1");
    },
    { scope: ref },
  );

  if (done) return null;

  return (
    <div ref={ref} role="status" aria-label="Loading" className={cn("fixed inset-0 z-[100] overflow-clip pointer-events-none", className)}>
      <div data-cover className="absolute inset-0 bg-[#121212]" />
      <div data-panel aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-[#121212] px-6 text-white">
        <div className="overflow-hidden p-6 flex flex-col items-center justify-center">
          <div data-logo className="flex flex-col items-center justify-center gap-4 text-center">
            <MadParrotLogo className="h-20 w-auto md:h-28 text-[#DB95D2] fill-[#DB95D2] drop-shadow-xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NameWipeLoader;
