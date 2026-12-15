"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PerspectiveTile = { title: string; imageSrc: string; imageAlt?: string };

export type PerspectiveTilesProps = {
  items: PerspectiveTile[];
  moveDuration?: number;
  pauseDuration?: number;
  tilt?: number;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("perspective-tiles", "M0,0 C0.625,0.05 0,1 1,1");

const PerspectiveTiles = ({ items, moveDuration = 1.8, pauseDuration = 0.9, tilt = 7, ariaLabel = "Gallery", className }: PerspectiveTilesProps) => {
  const stageRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(step: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = items.length;

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    const tiles = tileRefs.current.slice(0, total).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !ring || tiles.length < 3) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { progress: 0 };
    let radius = 0;
    let target = 0;
    let move: gsap.core.Tween | null = null;
    let wait: gsap.core.Tween | null = null;

    const render = () => {
      tiles.forEach((tile, i) => {
        const angle = ((i - state.progress) / tiles.length) * Math.PI * 2;
        const depth = (Math.cos(angle) + 1) / 2;
        tile.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${(Math.cos(angle) * radius).toFixed(2)}px) rotateY(${((angle * 180) / Math.PI).toFixed(3)}deg)`;
        tile.style.zIndex = String(Math.round(depth * 1000));
        tile.style.setProperty("--shade", (0.55 * (1 - depth)).toFixed(3));
      });
      setActive(((Math.round(state.progress) % tiles.length) + tiles.length) % tiles.length);
    };

    const turn = (step: number, duration: number, ease: gsap.EaseFunction | string) => {
      move?.kill();
      wait?.kill();
      target += step;
      move = gsap.to(state, {
        progress: target,
        duration: reduce ? 0 : duration,
        ease,
        onUpdate: render,
        onComplete: () => {
          if (!reduce) wait = gsap.delayedCall(pauseDuration, next);
        },
      });
    };
    const next = () => turn(1, moveDuration, EASE);
    goRef.current = (step) => turn(step, 1.1, "power3.out");

    const resize = new ResizeObserver(() => {
      const width = tiles[0].offsetWidth;
      radius = (width * 1.45) / (2 * Math.tan(Math.PI / tiles.length));
      gsap.set(ring, { transformPerspective: radius * 3, z: -radius, transformOrigin: `50% ${width * 0.375}px` });
      render();
    });
    resize.observe(stage);

    const view = new IntersectionObserver(([entry]) => {
      move?.kill();
      wait?.kill();
      target = Math.round(state.progress);
      if (entry.isIntersecting && !reduce) wait = gsap.delayedCall(pauseDuration, next);
    });
    view.observe(stage);

    const canTilt = !reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const tiltX = gsap.quickTo(ring, "rotationX", { duration: 0.6, ease: "power3.out" });
    const tiltY = gsap.quickTo(ring, "rotationY", { duration: 0.6, ease: "power3.out" });
    const onMove = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      tiltX(-((event.clientY - box.top) / box.height - 0.5) * tilt * 0.6);
      tiltY(((event.clientX - box.left) / box.width - 0.5) * tilt * 2);
    };
    const onLeave = () => {
      tiltX(0);
      tiltY(0);
    };
    if (canTilt) {
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);
    }

    return () => {
      move?.kill();
      wait?.kill();
      resize.disconnect();
      view.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(ring);
    };
  }, [total, moveDuration, pauseDuration, tilt]);

  return (
    <div className="relative w-full max-w-none">
      <section ref={stageRef} data-demo-stage aria-label={ariaLabel} className={cn("flex w-full flex-col items-center justify-center gap-6 overflow-clip py-8", className)}>
        <div ref={ringRef} className="grid place-items-center [transform-style:preserve-3d]">
          {items.map((item, i) => (
            <div
              key={i}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              aria-hidden={i !== active}
              className="group flex w-[min(74vw,50svh)] flex-col gap-4 will-change-transform [grid-area:1/1] md:w-[min(34vw,60svh)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-card)] bg-card border-none">
                <img src={item.imageSrc} alt={item.imageAlt ?? ""} draggable={false} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-black opacity-[var(--shade,0)] transition-opacity duration-300" />
              </div>
              <h3 className="text-center font-mono text-[length:var(--text-small)] uppercase font-semibold tracking-wider text-accent opacity-0 transition-opacity duration-500 group-aria-[hidden=false]:opacity-100">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
        <div className="relative z-10 flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => goRef.current(-1)}
            className="group/ctrl -scale-x-100 cursor-pointer rounded-full"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-card text-foreground transition-transform duration-300 group-hover/ctrl:-translate-y-0.5">
              <svg viewBox="0 0 18 18" fill="none" aria-hidden className="w-[40%]">
                <path d="M2 9h13M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => goRef.current(1)}
            className="group/ctrl cursor-pointer rounded-full"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover/ctrl:-translate-y-0.5">
              <svg viewBox="0 0 18 18" fill="none" aria-hidden className="w-[40%]">
                <path d="M2 9h13M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};

export default PerspectiveTiles;
