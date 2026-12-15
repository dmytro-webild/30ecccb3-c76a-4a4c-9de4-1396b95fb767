"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue, type Variants } from "motion/react";
import { useImageReady } from "@/components/kit/kitMotion";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";
import { MadParrotIcon } from "@/components/kit/MadParrotSvg";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ServiceItem = {
  title: string;
  description?: string;
  deliverables?: string[];
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
};

type ServicesTiltCardsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: ServiceItem[];
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultServices: ServiceItem[] = [
  {
    title: "BRANDING & VISUAL IDENTITY",
    description: "Comprehensive brand positioning, visual architecture, custom typography systems, and high-impact identity design.",
    deliverables: ["BRAND POSITIONING", "VISUAL SYSTEMS", "CUSTOM TYPOGRAPHY", "BRAND GUIDELINES"],
    imageSrc: "https://img.b2bpic.net/free-photo/high-angle-measuring-tools-desk_23-2150440915.jpg",
    imageAlt: "High angle measuring tools on desk",
    href: "#contact",
  },
  {
    title: "PUBLICITY & FILM PR",
    description: "Strategic press launches, red-carpet media PR, film campaign rollouts, and influencer media relations.",
    deliverables: ["PRESS LAUNCHES", "RED-CARPET MEDIA", "FILM ROLLOUTS", "MEDIA RELATIONS"],
    imageSrc: "https://img.b2bpic.net/free-photo/professional-movie-camera-lens-movie-set_1268-15950.jpg",
    imageAlt: "Professional movie camera lens on a movie set",
    href: "#contact",
  },
  {
    title: "COMMERCIAL & BRAND FILMS",
    description: "Cinematic commercial films and brand stories crafted with cinema-grade production, precision editing, and intent.",
    deliverables: ["COMMERCIAL PRODUCTION", "NARRATIVE DIRECTION", "POST-PRODUCTION", "COLOR GRADING"],
    imageSrc: "https://img.b2bpic.net/free-photo/woman-placing-bowl-food-movie-team_23-2149066392.jpg",
    imageAlt: "Woman placing a bowl of food for the movie team",
    href: "#contact",
  },
  {
    title: "CREATIVE & SHORT-FORM",
    description: "From concept to final frame, we craft creative short-form contents, social activations, and digital experiences.",
    deliverables: ["SHORT-FORM REELS", "SOCIAL ACTIVATIONS", "CREATIVE DIRECTION", "MOTION GRAPHICS"],
    imageSrc: "https://img.b2bpic.net/free-photo/freelancer-asian-woman-video-creator-works-movie-project_482257-124393.jpg",
    imageAlt: "Freelancer asian woman video creator works on a movie project",
    href: "#contact",
  },
];

const reveal = { type: "spring", bounce: 0.2, duration: 1 } as const;
const uiSpring = { type: "spring", bounce: 0.2, duration: 1.5 } as const;

const SHRINK = 0.05;
const TILT = 6;
const PEEK = 16;

const starts = [
  { rotate: 6, x: 64 },
  { rotate: -8, y: -48 },
  { rotate: 10, x: 50, y: 64 },
  { rotate: -6, x: 30, y: -48 },
];

const rise = (y: number): Variants => ({
  hidden: { opacity: 0, y },
  shown: { opacity: 1, y: 0, transition: reveal },
});

const front = (tile: number): Variants => ({
  hidden: { opacity: 0, x: 0, y: 0, ...starts[tile % starts.length] },
  shown: { opacity: 1, rotate: tile % 2 === 0 ? -2 : 2, x: 0, y: 0, transition: { ...uiSpring, delay: 0.2 } },
});

const SEED_W = 16;
const SEED_H = 12;
const WASH_W = 144;
const WASH_H = 108;

const WashCanvas = ({ src }: { src: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      const seed = document.createElement("canvas");
      seed.width = SEED_W;
      seed.height = SEED_H;
      const seedContext = seed.getContext("2d");
      if (!seedContext) return;
      const zoom = 1.4 * Math.max(SEED_W / image.naturalWidth, SEED_H / image.naturalHeight);
      const width = image.naturalWidth * zoom;
      const height = image.naturalHeight * zoom;
      seedContext.filter = "saturate(0.5)";
      seedContext.imageSmoothingQuality = "high";
      seedContext.drawImage(image, (SEED_W - width) / 2, (SEED_H - height) / 2, width, height);
      let source: HTMLCanvasElement = seed;
      for (const factor of [3, 3]) {
        const step = document.createElement("canvas");
        step.width = source.width * factor;
        step.height = source.height * factor;
        const stepContext = step.getContext("2d");
        if (!stepContext) return;
        stepContext.imageSmoothingQuality = "high";
        stepContext.drawImage(source, 0, 0, step.width, step.height);
        source = step;
      }
      context.clearRect(0, 0, WASH_W, WASH_H);
      context.imageSmoothingQuality = "high";
      context.drawImage(source, 0, 0, WASH_W, WASH_H);
    };
    image.src = src;
    return () => {
      image.onload = null;
    };
  }, [src]);

  return <canvas ref={ref} width={WASH_W} height={WASH_H} aria-hidden="true" data-wash="" className="absolute inset-0 -z-2 size-full opacity-40" />;
};

type StackTileProps = { item: ServiceItem; index: number; total: number; progress: MotionValue<number>; linkText: string };

const StackTile = ({ item, index, total, progress, linkText }: StackTileProps) => {
  const reduceMotion = useReducedMotion();
  const flip = index % 2 === 1;
  const lastIndex = total - 1;
  const segment = 1 / Math.max(lastIndex, 1);
  const start = Math.min(index * segment, 0.999);
  const behind = lastIndex - index;
  const scale = useTransform(progress, [start, 1], [1, 1 - behind * SHRINK]);
  const rotateX = useTransform(progress, [start, Math.min(start + segment, 1)], [0, behind ? TILT : 0]);
  const dim = useTransform(progress, [start, 1], [0, Math.min(behind * 0.16, 0.5)]);
  const still = reduceMotion || !behind;
  const tileRef = useRef<HTMLElement>(null);
  const tileInView = useInView(tileRef, { once: true, margin: "0px 0px -25% 0px" });
  const tileReady = useImageReady(tileRef, tileInView);

  return (
    <div className="sticky [perspective:1600px]" style={{ top: `calc(clamp(4.5rem, 10svh, 7rem) + ${index * PEEK}px)` }}>
      <motion.article
        ref={tileRef}
        initial={reduceMotion ? false : "hidden"}
        animate={reduceMotion || (tileInView && tileReady) ? "shown" : "hidden"}
        style={still ? undefined : { scale, rotateX }}
        data-wash-frame=""
        className="relative isolate flex origin-top flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-sm will-change-transform lg:block lg:h-[min(76svh,44rem)]"
      >
        {item.imageSrc && <WashCanvas src={item.imageSrc} />}
        <div aria-hidden="true" className="absolute inset-0 -z-1 bg-gradient-to-b from-card/60 via-card/20 to-card/5" />
        {item.imageSrc && (
          <div
            className={cn(
              "relative flex aspect-[4/3] w-full items-center justify-center p-[clamp(24px,5vw,48px)] sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:aspect-auto lg:w-1/2 lg:p-[clamp(32px,4vw,64px)]",
              flip ? "lg:left-0" : "lg:right-0",
            )}
          >
            <motion.div
              variants={front(index)}
              style={{ transformPerspective: 1200 }}
              className="w-[min(100%,28rem)] rounded-[var(--radius-image)] border border-border bg-card p-[8px] shadow-lg"
            >
              <Media
                src={item.imageSrc}
                alt={item.imageAlt ?? item.title}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-[calc(var(--radius-image)-6px)] object-cover lg:aspect-[4/5]"
              />
            </motion.div>
          </div>
        )}
        <div
          className={cn(
            "relative m-[8px] mt-0 flex flex-col justify-between rounded-[calc(var(--radius-card)-8px)] bg-card p-[24px] text-card-foreground lg:absolute lg:inset-y-0 lg:m-0 lg:my-[8px] lg:w-[calc(50%-8px)] lg:p-[clamp(32px,4vw,48px)]",
            flip ? "lg:right-[8px]" : "lg:left-[8px]",
          )}
        >
          <div>
            <motion.div
              variants={rise(24)}
              className="mb-[clamp(16px,2.5vw,32px)] flex w-fit max-w-full items-center gap-[8px] rounded-full border border-border bg-background py-[4px] pl-[8px] pr-[14px] text-foreground"
            >
              <MadParrotIcon className="size-[15px]" />
              <p className="truncate text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em]">[ CAPABILITY 0{index + 1} ]</p>
            </motion.div>
            <motion.h3
              variants={rise(48)}
              className="max-w-[18ch] text-[length:var(--text-h2)] leading-[1.15] tracking-[-0.03em] uppercase font-light text-balance [overflow-wrap:anywhere]"
            >
              {item.title}
            </motion.h3>
            {item.description && (
              <motion.p variants={rise(72)} className="mt-[16px] max-w-[30rem] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                {item.description}
              </motion.p>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-4">
            {item.deliverables && item.deliverables.length > 0 && (
              <motion.div variants={rise(72)} className="flex flex-wrap gap-1.5">
                {item.deliverables.map((d, dIdx) => (
                  <span key={`${d}-${dIdx}`} className="rounded-full border border-border bg-muted/70 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-foreground">
                    {d}
                  </span>
                ))}
              </motion.div>
            )}

            {item.href && (
              <motion.div variants={rise(72)}>
                <a href={item.href} className="btn-primary btn-sm inline-flex">
                  {linkText}
                </a>
              </motion.div>
            )}
          </div>
        </div>
        {!still && <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-10 bg-black" />}
      </motion.article>
    </div>
  );
};

export default function ServicesTiltCards({
  tag = "SERVICES",
  title = "MAD PARROT CAPABILITIES",
  description = "Crafting cinema-grade visuals and strategic brand experiences designed to elevate modern businesses.",
  items = defaultServices,
  linkText = "VIEW MORE",
  ariaLabel,
  className = "",
}: ServicesTiltCardsProps) {
  const reduceMotion = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.0005 });
  const serviceList = items.length > 0 ? items : defaultServices;

  return (
    <section
      id="services"
      data-scene
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground bg-background", className)}
    >
      <div className="mx-auto mb-[clamp(2.5rem,5vw,4rem)] flex w-[var(--container)] flex-col items-center text-center">
        {tag && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={reveal}
            className="mb-[20px] flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-card px-[14px] py-[6px] text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em] text-foreground"
          >
            <MadParrotIcon className="size-4 shrink-0 text-foreground" />
            <span>[ 03 / {tag} ]</span>
          </motion.div>
        )}
        <MakroTitle text={title} className="max-w-[20ch] text-[length:var(--text-h1)] leading-[1.1] uppercase font-light" />
        {description && (
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 72 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={reveal}
            className="mt-[16px] max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.5] text-balance text-muted-foreground"
          >
            {description}
          </motion.p>
        )}
      </div>
      <div ref={listRef} className="mx-auto flex w-[var(--container)] flex-col gap-[12svh]">
        {serviceList.map((item, index) => (
          <StackTile key={index} item={item} index={index} total={serviceList.length} progress={progress} linkText={linkText} />
        ))}
      </div>
    </section>
  );
}
