"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import IndentTitle from "@/components/kit/IndentTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

type Testimonial = { quote: string; name: string; role?: string; imageSrc?: string; imageAlt?: string };

type TestimonialPaperCarouselProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Testimonial[];
  ariaLabel?: string;
  className?: string;
};

const defaultTestimonials: Testimonial[] = [
  {
    quote: "Mad Parrot delivered an extraordinary 360 rebranding and film PR campaign that exceeded every benchmark.",
    name: "Siddharth Malhotra",
    role: "Producer, Horizon Films",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-handsome-fashion-stylish-hipster-businessman-model-dressed-elegant-brown-suit-sitting-near-dark-studio_158538-11301.jpg",
    imageAlt: "portrait of Siddharth Malhotra",
  },
  {
    quote: "Their team combines fearless creative vision with conversion-driven strategic execution. The results speak for themselves.",
    name: "Aria Vance",
    role: "CMO, Velo Global",
    imageSrc: "https://img.b2bpic.net/free-photo/women-career-education-people-concept-portrait-smart-attractive-woman-sitting-floor-lean-wall-as-relaxing-have-break-after-courses-holding-mobile-phone-smiling-happy_197531-22171.jpg",
    imageAlt: "portrait of Aria Vance",
  },
  {
    quote: "From social media activation to press publicity, Mad Parrot turned our launch into a trending nationwide campaign.",
    name: "Karan Johar",
    role: "Managing Director, Studio X",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-brutal-bearded-macho-male-dressed-suit-dark-grey-background_613910-1524.jpg",
    imageAlt: "portrait of Karan Johar",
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
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", duration: reduce ? 0 : 30 });
  const sectionRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const testimonialList = items.length > 0 ? items : defaultTestimonials;
  const progress = useMotionValue(testimonialList.length > 1 ? 0 : 1);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setCurrent(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const track = useCallback(() => {
    if (!emblaApi) return;
    progress.set(testimonialList.length > 1 ? Math.min(1, Math.max(0, emblaApi.scrollProgress())) : 1);
  }, [emblaApi, progress, testimonialList.length]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    track();
    emblaApi.on("select", sync).on("reInit", sync).on("scroll", track).on("reInit", track);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync).off("scroll", track).off("reInit", track);
    };
  }, [emblaApi, sync, track]);

  return (
    <section ref={sectionRef} id="testimonial" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          {tag && (
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground lg:col-span-3 lg:pt-[0.55em]">
              [ 06 / {tag} ]
            </p>
          )}
          <IndentTitle text={title} className="text-[length:var(--text-h1)] uppercase font-normal leading-[1] tracking-[-0.025em] lg:col-span-5 lg:col-start-4" />
          {description && (
            <p className="max-w-[24rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:col-span-3 lg:col-start-10 lg:self-end">
              {description}
            </p>
          )}
        </div>

        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[clamp(1.5rem,3vw,3rem)] h-px origin-left bg-border"
        />

        <div className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          <div className="flex items-center justify-between gap-6 lg:col-span-3 lg:flex-col lg:items-start lg:justify-between">
            <div className="flex whitespace-nowrap text-[length:var(--text-label)] font-medium tabular-nums uppercase tracking-wider text-muted-foreground">
              <p aria-hidden="true">{pad(current + 1)}</p>
              <p aria-hidden="true" className="whitespace-pre text-muted-foreground/60">{` / ${pad(testimonialList.length)}`}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                disabled={current === 0}
                onClick={() => emblaApi?.scrollPrev()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)] transition-colors duration-300 hover:bg-foreground hover:text-background disabled:cursor-default disabled:opacity-30 disabled:hover:bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)] disabled:hover:text-foreground"
              >
                <ArrowLeft className="size-4" strokeWidth={1.4} />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                disabled={current >= testimonialList.length - 1}
                onClick={() => emblaApi?.scrollNext()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)] transition-colors duration-300 hover:bg-foreground hover:text-background disabled:cursor-default disabled:opacity-30 disabled:hover:bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)] disabled:hover:text-foreground"
              >
                <ArrowRight className="size-4" strokeWidth={1.4} />
              </button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-9 lg:col-start-4">
            <div ref={emblaRef} className="cursor-grab overflow-hidden active:cursor-grabbing">
              <div className="flex">
                {testimonialList.map((item, index) => (
                  <figure key={index} className="flex min-w-0 shrink-0 grow-0 basis-full flex-col gap-8 pr-[var(--gap)]">
                    <motion.blockquote
                      initial={false}
                      animate={reduce || current === index ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 12 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="kit-card max-w-[46rem] rounded-[var(--radius-card)] p-8 text-balance text-[length:var(--text-h2)] font-normal leading-[1.12] tracking-[-0.025em] shadow-sm"
                    >
                      "{item.quote}"
                    </motion.blockquote>
                    <figcaption className="flex items-center gap-4 pl-2">
                      {item.imageSrc && (
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-border">
                          <Media src={item.imageSrc} alt={item.imageAlt ?? item.name} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                        </div>
                      )}
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <p className="text-[length:var(--text-body)] font-medium text-foreground">{item.name}</p>
                        {item.role && <p className="text-[length:var(--text-label)] font-medium text-muted-foreground uppercase tracking-wider">{item.role}</p>}
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div aria-hidden="true" className="relative mt-10 h-px bg-border">
              <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-accent will-change-transform" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
