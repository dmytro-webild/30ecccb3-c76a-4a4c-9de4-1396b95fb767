"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { Observer } from "gsap/Observer";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(Draggable, InertiaPlugin, Observer);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const PANEL_COUNT = 12;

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
    imageSrc: "https://images.pexels.com/photos/6153355/pexels-photo-6153355.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=6153355",
  },
  {
    title: "CAMPAIGN DIRECTION",
    category: "STRATEGIC PUBLICITY",
    imageSrc: "https://img.b2bpic.net/free-photo/empty-desk-luxurious-loft-apartment-with-modern-minimalist-design_482257-126418.jpg",
  },
];

const SpinningPhotoRing = ({ items = DEFAULT_ITEMS, className }: SpinningPhotoRingProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const wrapRef = useRef<HTMLDivElement>(null);

  const panels = Array.from({ length: PANEL_COUNT }, (_, index) => {
    const offset = Math.floor(index / 2) * 3 + (index % 2 === 0 ? 0 : 2);
    return Array.from({ length: index % 2 === 0 ? 2 : 1 }, (_, itemIndex) => items[(offset + itemIndex) % items.length]);
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let ctx: gsap.Context | undefined;
    let lastWidth = window.innerWidth;
    let timer: ReturnType<typeof setTimeout>;

    const create = () =>
      gsap.context(() => {
        const radius = Math.min(window.innerWidth * 0.45, 520);
        const panelEls = Array.from(wrap.children) as HTMLElement[];
        const content = wrap.querySelectorAll("[data-content]");
        const proxy = document.createElement("div");
        const wrapProgress = gsap.utils.wrap(0, 1);
        const dragDistance = window.innerWidth * 2.5;
        let startProgress = 0;

        panelEls.forEach((panel) => (panel.style.transformOrigin = `50% 50% ${-radius}px`));

        const spin = gsap.fromTo(
          panelEls,
          { rotationY: (index) => (index * 360) / panelEls.length },
          { rotationY: "-=360", duration: 32, ease: "none", repeat: -1 }
        );
        spin.progress(1000);

        const [draggable] = Draggable.create(proxy, {
          trigger: wrap,
          type: "x",
          inertia: true,
          allowNativeTouchScrolling: true,
          onPress() {
            gsap.to(content, { clipPath: "inset(4%)", duration: 0.3, ease: "power4.out", overwrite: "auto" });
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
            if (!this.tween || !this.tween.isActive()) gsap.to(spin, { timeScale: 1, duration: 0.1 });
            gsap.to(content, { clipPath: "inset(0%)", duration: 0.5, ease: "power4.out", overwrite: "auto" });
          },
          onThrowComplete() {
            gsap.to(spin, { timeScale: 1, duration: 0.1 });
          },
        });

        gsap.set(wrap, { rotation: 3 });

        const observer = Observer.create({
          target: window,
          type: "wheel,scroll,touch",
          onChangeY: (self) => {
            const velocity = gsap.utils.clamp(-40, 40, self.velocityY * 0.004);
            spin.timeScale(velocity);
            const settle = { value: velocity };
            gsap.to(settle, {
              value: velocity < 0 ? -1 : 1,
              duration: 1.2,
              onUpdate: () => {
                spin.timeScale(settle.value);
              },
            });
          },
        });

        return () => {
          draggable.kill();
          observer.kill();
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
  }, [items.length]);

  return (
    <div ref={bleedRef} className={cn("relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] flex min-h-[70vh] w-[calc(100vw-var(--sbw,0px))] max-w-none items-center justify-center overflow-hidden py-12", className)}>
      <div
        ref={wrapRef}
        className="relative z-1 mx-auto flex h-[42vw] max-h-[500px] min-h-[320px] w-[80vw] max-w-[900px] items-center justify-center text-[1vw] perspective-[80vw] transform-3d cursor-grab active:cursor-grabbing"
      >
        {panels.map((panel, index) => (
          <div
            key={index}
            className={cn("absolute z-0 flex h-[28em] min-h-[260px] w-[14em] min-w-[150px] flex-none flex-col items-stretch gap-4", index % 2 === 0 ? "justify-between" : "justify-center")}
          >
            {panel.map((item, itemIndex) => (
              <div key={itemIndex} data-content className="group relative aspect-[4/5] w-full overflow-hidden border border-white/20 bg-black/40 backdrop-blur-md shadow-2xl transition-transform duration-300">
                {item.videoSrc ? (
                  <video src={item.videoSrc} className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline />
                ) : (
                  <img src={item.imageSrc} alt={item.title || "Mad Parrot Project"} draggable={false} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-3 flex flex-col justify-end">
                  {item.category && (
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#DB95D2] font-semibold">
                      {item.category}
                    </span>
                  )}
                  {item.title && (
                    <h4 className="font-sans text-xs md:text-sm font-semibold uppercase tracking-wider text-white line-clamp-2">
                      {item.title}
                    </h4>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpinningPhotoRing;
