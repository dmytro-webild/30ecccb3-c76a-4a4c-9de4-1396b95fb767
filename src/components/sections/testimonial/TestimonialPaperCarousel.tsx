"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePreloadImages } from "@/components/kit/kitMotion";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import NudgeHeader from "@/components/kit/NudgeHeader";
import Media from "@/components/kit/Media";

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
  cardLabel?: string;
  items?: TestimonialItem[];
  ariaLabel?: string;
  className?: string;
};

export default function TestimonialPaperCarousel({
  tag = "Client Stories",
  title = "What our partners say",
  description,
  cardLabel = "Endorsement",
  items = [],
  ariaLabel,
  className = "",
}: TestimonialPaperCarouselProps) {
  const reduce = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", duration: 30 });
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "150%");
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    emblaApi.on("select", sync).on("reInit", sync);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync);
    };
  }, [emblaApi, sync]);

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={`relative overflow-x-clip py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        <NudgeHeader note={tag} title={title} description={description} />
        <div ref={emblaRef} className="mt-[clamp(2.5rem,5vw,4.5rem)] -mx-[1rem] cursor-grab overflow-hidden px-[1rem] py-[1rem] active:cursor-grabbing">
          <div className="-ml-[var(--gap)] flex touch-pan-y">
            {items.map((item, index) => {
              const tilt = index % 2 === 0 ? -1.5 : 1.5;
              return (
                <div key={index} className="min-w-0 shrink-0 grow-0 basis-[min(26rem,88%)] pl-[var(--gap)]">
                  <motion.div
                    initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: tilt + (tilt < 0 ? -8 : 8) }}
                    whileInView={{ opacity: 1, scale: 1, rotate: tilt }}
                    viewport={{ once: true, margin: "" }}
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 16, delay: (index % 4) * 0.06 }}
                    className="flex h-full flex-col rounded-[var(--radius-card)] bg-card p-[1.5rem] shadow-lg border border-border text-foreground"
                  >
                    {cardLabel && <p className="font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase leading-[1.4] text-muted-foreground">{cardLabel}</p>}
                    <div aria-hidden="true" className="mt-[0.625rem] h-px w-full bg-border" />
                    <div className="mt-[0.875rem] flex grow gap-[1rem]">
                      {item.imageSrc ? (
                        <Media
                          src={item.imageSrc}
                          alt={item.imageAlt ?? item.name}
                          loading="lazy"
                          decoding="async"
                          className="size-[3rem] shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <div aria-hidden="true" className="size-[3rem] shrink-0 rounded-full bg-secondary" />
                      )}
                      <div className="flex min-w-0 grow flex-col">
                        <p className="font-semibold text-[length:var(--text-body)] leading-[1.3] text-foreground">{item.name}</p>
                        {(item.role || item.company) && (
                          <p className="mt-[0.25rem] truncate font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase leading-[1.3] text-muted-foreground">
                            {item.role || item.company}
                          </p>
                        )}
                        <p className="mt-[0.75rem] grow text-[length:var(--text-body-lg)] leading-[1.4] text-balance [overflow-wrap:break-word] text-foreground">{item.quote}</p>
                        <div className="mt-[1rem] flex w-fit items-center gap-[0.4rem] border border-border bg-secondary text-secondary-foreground px-[0.6rem] py-[0.3rem] rounded-full">
                          <Star aria-hidden="true" className="size-[0.875rem] fill-current" />
                          <p className="font-[family-name:var(--font-label)] text-[length:var(--text-small)] leading-none uppercase">Verified Client</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
        <div className={`mt-[0.5rem] flex justify-end gap-[0.5rem] ${!canPrev && !canNext ? "hidden" : ""}`}>
          <button
            type="button"
            aria-label="Previous comments"
            disabled={!canPrev}
            onClick={() => emblaApi?.scrollPrev()}
            className="flex size-[2.75rem] cursor-pointer items-center justify-center bg-primary text-primary-foreground transition-opacity duration-300 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowLeft aria-hidden="true" className="size-[1.1rem]" strokeWidth={2} />
          </button>
          <button
            type="button"
            aria-label="Next comments"
            disabled={!canNext}
            onClick={() => emblaApi?.scrollNext()}
            className="flex size-[2.75rem] cursor-pointer items-center justify-center bg-primary text-primary-foreground transition-opacity duration-300 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ArrowRight aria-hidden="true" className="size-[1.1rem]" strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
