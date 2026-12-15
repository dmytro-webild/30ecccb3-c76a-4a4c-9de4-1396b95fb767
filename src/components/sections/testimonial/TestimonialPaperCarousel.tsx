"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TestimonialItem = {
  quote: string;
  name: string;
  role?: string;
  company?: string;
  imageSrc?: string;
  imageAlt?: string;
};

type TestimonialPaperCarouselProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: TestimonialItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultTestimonials: TestimonialItem[] = [
  {
    quote: "Mad Parrot delivered an extraordinary 360 rebranding and film PR campaign that exceeded every benchmark.",
    name: "Siddharth Malhotra",
    role: "Producer, Horizon Films",
    imageSrc: "https://img.b2bpic.net/free-photo/photography-enthusiast-posing-photo-shooting-while-standing-production-studio-equipped-with-softboxes-spotlights-producer-standing-beside-professional-photo-equipment-with-arms-crossed_482257-47202.jpg",
    imageAlt: "Photography enthusiast posing for photo shooting while standing in production studio equipped with softboxes and spotlig",
  },
  {
    quote: "Their team combines fearless creative vision with conversion-driven strategic execution. The results speak for themselves.",
    name: "Aria Vance",
    role: "CMO, Velo Global",
    imageSrc: "https://img.b2bpic.net/free-photo/successful-employee-with-white-shirt-black-suit_1139-296.jpg",
    imageAlt: "Successful employee with white shirt and black suit",
  },
  {
    quote: "From social media activation to press publicity, Mad Parrot turned our launch into a trending nationwide campaign.",
    name: "Karan Johar",
    role: "Managing Director, Studio X",
    imageSrc: "https://img.b2bpic.net/free-photo/man-black-suit-smiles-sitting-chair_23-2148401485.jpg",
    imageAlt: "Man in black suit smiles and sitting on chair",
  },
];

export default function TestimonialPaperCarousel({
  tag = "CLIENT ENDORSEMENTS",
  title = "TRUSTED BY LEADING BRANDS & STUDIOS",
  description,
  items = defaultTestimonials,
  ariaLabel,
  className = "",
}: TestimonialPaperCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", duration: 24 });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const testimonials = items.length > 0 ? items : defaultTestimonials;

  return (
    <section id="testimonial" aria-label={ariaLabel ?? tag ?? "Testimonials"} className={cn("relative py-[var(--section-space)]", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col items-start">
            {tag && (
              <div className="flex items-center gap-2">
                <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
                <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">{tag}</p>
              </div>
            )}
            <TwoToneSweepTitle title={title} className="mt-4 text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium uppercase" />
            {description && <p className="mt-4 max-w-[34rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground">{description}</p>}
          </div>
        </div>

        <div ref={emblaRef} className="mt-[clamp(2.5rem,4vw,4rem)] overflow-hidden">
          <div className="-ml-4 flex touch-pan-y">
            {testimonials.map((item, i) => (
              <div key={`${item.name}-${i}`} className="min-w-0 shrink-0 grow-0 basis-[88%] pl-4 lg:basis-1/2 xl:basis-1/3">
                <AppearOnScroll variant="fade" delay={i * 0.08} className="h-full">
                  <div className="kit-card flex h-full min-h-[19rem] flex-col gap-6 p-6">
                    <p className="text-[length:var(--text-body-lg)] leading-[1.45] text-foreground font-normal">&ldquo;{item.quote}&rdquo;</p>
                    <div className="mt-auto flex items-center gap-3 pt-4">
                      {item.imageSrc && (
                        <div className="size-11 shrink-0 overflow-hidden rounded-full bg-foreground/5">
                          <Media src={item.imageSrc} alt={item.imageAlt ?? item.name} className="h-full w-full object-cover" />
                        </div>
                      )}
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <p className="text-[length:var(--text-small)] font-medium text-foreground truncate">{item.name}</p>
                        {(item.role || item.company) && (
                          <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground truncate">
                            {item.role || item.company}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </AppearOnScroll>
              </div>
            ))}
          </div>
        </div>

        {(canPrev || canNext) && (
          <div className="mt-6 flex justify-end gap-2">
            {[
              { label: "Previous", Icon: ChevronLeft, onClick: () => emblaApi?.scrollPrev(), enabled: canPrev },
              { label: "Next", Icon: ChevronRight, onClick: () => emblaApi?.scrollNext(), enabled: canNext },
            ].map(({ label, Icon, onClick, enabled }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                onClick={onClick}
                disabled={!enabled}
                className="kit-card grid size-10 cursor-pointer place-items-center rounded-full text-foreground transition-opacity duration-300 disabled:cursor-default disabled:opacity-40"
              >
                <Icon className="size-4" strokeWidth={1.75} aria-hidden />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
