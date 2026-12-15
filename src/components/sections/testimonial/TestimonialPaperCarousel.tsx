"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";
import { MadParrotIcon } from "@/components/kit/MadParrotSvg";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;

type TestimonialItem = {
  quote: string;
  name: string;
  role?: string;
  imageSrc?: string;
  imageAlt?: string;
  company?: string;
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
    company: "Horizon Films",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-fashion-stylish-hipster-businessman-model-dressed-elegant-light-blue-suit-glasses-white_158538-11375.jpg",
    imageAlt: "portrait of handsome fashion stylish hipster businessman model dressed in elegant light blue suit in glasses on white",
  },
  {
    quote: "Their team combines fearless creative vision with conversion-driven strategic execution. The results speak for themselves.",
    name: "Aria Vance",
    role: "CMO, Velo Global",
    company: "Velo Global",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-young-woman-working-office-table_93675-133716.jpg",
    imageAlt: "Close up portrait of a young woman working in office at the table",
  },
  {
    quote: "From social media activation to press publicity, Mad Parrot turned our launch into a trending nationwide campaign.",
    name: "Karan Johar",
    role: "Managing Director, Studio X",
    company: "Studio X",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-bearded-middle-age-male-dressed-woolen-suit-isolated-grey-vignette-background_613910-26.jpg",
    imageAlt: "Portrait of bearded middle age male dressed in a woolen suit isolated on grey vignette background.",
  },
];

export default function TestimonialPaperCarousel({
  tag = "CLIENT ENDORSEMENTS",
  title = "TRUSTED BY LEADING BRANDS & STUDIOS",
  description = "What producers, marketing leaders, and founders say about working with Mad Parrot.",
  items = defaultTestimonials,
  ariaLabel,
  className = "",
}: TestimonialPaperCarouselProps) {
  const reduce = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", duration: 32 });
  const [edges, setEdges] = useState({ prev: false, next: false });
  const [progress, setProgress] = useState(0);

  const list = items.length > 0 ? items : defaultTestimonials;

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setEdges({ prev: api.canScrollPrev(), next: api.canScrollNext() });
  }, []);

  const onScroll = useCallback((api: EmblaCarouselType) => {
    setProgress(Math.max(0, Math.min(1, api.scrollProgress())));
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    onScroll(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect).on("scroll", onScroll).on("reInit", onScroll);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect).off("scroll", onScroll).off("reInit", onScroll);
    };
  }, [emblaApi, onSelect, onScroll]);

  const scrollable = edges.prev || edges.next;

  return (
    <section id="testimonial" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        <div className="mb-[clamp(2.5rem,5vw,4rem)] flex flex-col items-center text-center">
          {tag && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={SPRING}
              className="mb-[20px] flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-[14px] py-[6px] text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em] text-foreground"
            >
              <MadParrotIcon className="size-4 shrink-0 text-foreground" />
              <span>[ 06 / {tag} ]</span>
            </motion.div>
          )}
          <MakroTitle text={title} className="max-w-[20ch] text-[length:var(--text-h1)] leading-[1.1] uppercase font-light" />
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...SPRING, delay: 0.15 }}
              className="mt-[16px] max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.5] text-balance text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={SPRING}
          className="w-full"
        >
          <div ref={emblaRef} className={cn("overflow-hidden", scrollable && "cursor-grab active:cursor-grabbing")}>
            <ul className="-ml-[var(--gap)] flex">
              {list.map((item, index) => (
                <li
                  key={`${index}-${item.name}`}
                  className={cn("flex min-w-0 shrink-0 grow-0 basis-[92%] pl-[var(--gap)]", list.length > 1 ? "lg:basis-[80%]" : "lg:basis-full")}
                >
                  <figure className="grid w-full grid-cols-1 gap-[clamp(1.5rem,3vw,2rem)] rounded-[var(--radius-card)] border border-border bg-card p-[clamp(1.25rem,2.6vw,2.5rem)] text-card-foreground shadow-sm lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:gap-[clamp(2rem,4vw,4rem)]">
                    <div className="flex min-w-0 flex-col justify-between">
                      <blockquote className="mt-[clamp(0.5rem,1.5vw,1rem)]">
                        <p className="text-[length:var(--text-h3)] font-light leading-[1.3] tracking-[-0.02em] text-pretty">“{item.quote}”</p>
                      </blockquote>
                      <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                        <MadParrotIcon className="size-4 shrink-0 text-foreground opacity-60" />
                        <span className="text-[length:var(--text-small)] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                          {item.company ?? "CLIENT ENDORSEMENT"}
                        </span>
                      </div>
                    </div>
                    <div className="flex min-w-0 flex-col gap-4">
                      {item.imageSrc && (
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] border border-border lg:aspect-auto lg:min-h-[14rem] lg:flex-1">
                          <Media
                            src={item.imageSrc}
                            alt={item.imageAlt ?? item.name}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 size-full object-cover"
                          />
                        </div>
                      )}
                      <figcaption className="flex flex-col gap-1">
                        <p className="text-[length:var(--text-body-lg)] font-medium uppercase tracking-[0.05em]">{item.name}</p>
                        {item.role && <p className="text-[length:var(--text-small)] text-muted-foreground">{item.role}</p>}
                      </figcaption>
                    </div>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
          {scrollable && (
            <div className="mt-6 flex items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  disabled={!edges.prev}
                  onClick={() => emblaApi?.scrollPrev()}
                  className="grid size-11 cursor-pointer place-items-center rounded-[var(--radius-button)] border border-border bg-card text-foreground transition-colors hover:bg-muted disabled:cursor-default disabled:opacity-30"
                >
                  <ArrowLeft aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  disabled={!edges.next}
                  onClick={() => emblaApi?.scrollNext()}
                  className="grid size-11 cursor-pointer place-items-center rounded-[var(--radius-button)] border border-border bg-card text-foreground transition-colors hover:bg-muted disabled:cursor-default disabled:opacity-30"
                >
                  <ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </button>
              </div>
              <div aria-hidden="true" className="h-1 w-[clamp(3rem,8vw,6rem)] overflow-hidden rounded-full bg-border">
                <div className="h-full origin-left rounded-full bg-foreground" style={{ transform: `scaleX(${Math.max(0.15, progress)})` }} />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
