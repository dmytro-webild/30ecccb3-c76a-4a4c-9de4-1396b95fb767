"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(Draggable, InertiaPlugin);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface RingItem {
  title?: string;
  category?: string;
  imageSrc?: string;
  videoSrc?: string;
}

interface SpinningPhotoRingProps {
  items?: RingItem[];
  className?: string;
}

const DEFAULT_ITEMS: RingItem[] = [
  {
    title: "BRANDING & VISUAL IDENTITY",
    category: "BRAND ARCHITECTURE",
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-measuring-tools-desk_23-2150440915.jpg",
  },
  {
    title: "PUBLICITY & FILM PR",
    category: "MEDIA & LAUNCHES",
    imageSrc: "https://img.b2bpic.net/free-photo/professional-movie-camera-lens-movie-set_1268-15950.jpg?_wi=2",
  },
  {
    title: "COMMERCIAL & BRAND FILMS",
    category: "CINEMATIC PRODUCTION",
    imageSrc: "https://img.b2bpic.net/free-photo/woman-placing-bowl-food-movie-team_23-2149066392.jpg",
  },
  {
    title: "CREATIVE & SHORT-FORM",
    category: "DIGITAL ACTIVATIONS",
    imageSrc: "https://img.b2bpic.net/free-photo/freelancer-asian-woman-video-creator-works-movie-project_482257-124393.jpg",
  },
  {
    title: "RESIDENTIAL & COMMERCIAL",
    category: "CINEMATOGRAPHY",
    imageSrc: "https://images.pexels.com/photos/6153355/pexels-photo-6153355.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=6153355&_wi=1",
  },
  {
    title: "CAMPAIGN DIRECTION",
    category: "STRATEGIC PUBLICITY",
    imageSrc: "https://img.b2bpic.net/free-photo/empty-desk-luxurious-loft-apartment-with-modern-minimalist-design_482257-126418.jpg",
  },
];

export default function SpinningPhotoRing({ items = DEFAULT_ITEMS, className }: SpinningPhotoRingProps) {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const wrapRef = useRef<HTMLDivElement>(null);

  const displayItems = items.length >= 6 ? items : [...items, ...items].slice(0, 6);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let ctx: gsap.Context | undefined;
    let lastWidth = window.innerWidth;
    let timer: ReturnType<typeof setTimeout>;

    const create = () =>
      gsap.context(() => {
        const radius = Math.min(window.innerWidth * 0.42, 500);
        const panelEls = Array.from(wrap.children) as HTMLElement[];
        const proxy = document.createElement("div");
        const wrapProgress = gsap.utils.wrap(0, 1);
        const dragDistance = window.innerWidth * 2.5;
        let startProgress = 0;

        panelEls.forEach((panel) => (panel.style.transformOrigin = `50% 50% ${-radius}px`));

        const spin = gsap.fromTo(
          panelEls,
          { rotationY: (index) => (index * 360) / panelEls.length },
          { rotationY: "-=360", duration: 48, ease: "none", repeat: -1 }
        );
        spin.progress(1000);

        const [draggable] = Draggable.create(proxy, {
          trigger: wrap,
          type: "x",
          inertia: true,
          allowNativeTouchScrolling: true,
          onPress() {
            gsap.killTweensOf(spin);
            spin.timeScale(0);
            startProgress = spin.progress();
          },
          onDrag() {
            spin.progress(wrapProgress(startProgress + (this.startX - this.x) / dragDistance));
          },
          onThrowUpdate() {
            spin.progress(wrapProgress(startProgress + (this.startX - this.x) / dragDistance));
          },
          onRelease() {
            if (!this.tween || !this.tween.isActive()) {
              gsap.to(spin, { timeScale: 1, duration: 0.6, ease: "power2.out" });
            }
          },
          onThrowComplete() {
            gsap.to(spin, { timeScale: 1, duration: 0.6, ease: "power2.out" });
          },
        });

        gsap.set(wrap, { rotationX: 0, rotationY: 0 });

        return () => {
          draggable.kill();
        };
      }, wrap);

    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        ctx?.revert();
        ctx = create();
      }, 200);
    };

    ctx = create();
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      ctx?.revert();
    };
  }, [displayItems.length]);

  return (
    <div
      ref={bleedRef}
      className={cn(
        "relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] flex min-h-[44vh] md:min-h-[52vh] w-[calc(100vw-var(--sbw,0px))] max-w-none items-center justify-center overflow-hidden py-4 md:py-8",
        className
      )}
    >
      <div
        ref={wrapRef}
        className="relative z-1 mx-auto flex h-[320px] md:h-[380px] w-[90vw] max-w-[850px] items-center justify-center perspective-[1200px] transform-3d cursor-grab active:cursor-grabbing select-none"
      >
        {displayItems.map((item, index) => (
          <div
            key={index}
            className="absolute z-0 flex h-[240px] md:h-[300px] w-[180px] md:w-[230px] flex-none flex-col items-stretch select-none"
          >
            <div data-content className="group relative size-full overflow-hidden border border-border/60 bg-card/40 backdrop-blur-md transition-all duration-500">
              {item.videoSrc ? (
                <video
                  src={item.videoSrc}
                  className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                <img
                  src={item.imageSrc}
                  alt={item.title || "Mad Parrot Project"}
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none transition-transform duration-700 ease-out group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-transparent p-3.5 flex flex-col justify-end pointer-events-none">
                {item.category && (
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold mb-1">
                    {item.category}
                  </span>
                )}
                {item.title && (
                  <h3 className="font-sans text-[length:var(--text-small)] font-light uppercase tracking-tight text-foreground leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
