import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import IndentTitle from "@/components/kit/IndentTitle";
import BlurReveal from "@/components/kit/BlurReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Cta = { text: string; href: string };

type AboutParticleShapeProps = {
  title?: string;
  description?: string;
  note?: string;
  hint?: string;
  touchHint?: string;
  primaryButton?: Cta;
  ariaLabel?: string;
  className?: string;
};

const AboutParticleShape = ({
  title = "Extruded 3D Brand Model",
  description = "We engineer dynamic 3D visual identities and immersive digital environments that elevate brand presence.",
  note = "Drag or scroll to rotate and inspect the custom 3D Mad Parrot model.",
  hint = "Scroll & drag to rotate 3D logo",
  touchHint = "Drag to rotate 3D logo",
  primaryButton = { text: "Start Your Campaign", href: "#contact" },
  ariaLabel,
  className,
}: AboutParticleShapeProps) => {
  const kit = useKitMotion();
  const reduce = useReducedMotion();
  const hintRef = useRef<HTMLParagraphElement>(null);
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    setTouch(matchMedia("(hover: none)").matches);
    const hide = () => {
      if (hintRef.current) hintRef.current.style.opacity = "0";
    };
    addEventListener("pointermove", hide, { once: true });
    return () => removeEventListener("pointermove", hide);
  }, []);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground min-h-[80svh] flex flex-col justify-center", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          <p className="text-[length:var(--text-label)] text-muted-foreground lg:col-span-3 lg:pt-[0.55em]">3D Interactive</p>
          <IndentTitle text={title} className="text-[length:var(--text-h1)] lg:col-span-9 lg:col-start-4" />
        </div>
        <motion.div aria-hidden="true" initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: kit.slow, ease: kit.ease }} className="mt-[clamp(1.5rem,3vw,3rem)] h-px origin-left bg-border" />
        
        <div className="mt-[clamp(2rem,4vw,4rem)] grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-[var(--gap)] items-end">
          <div className="lg:col-span-5 min-h-[16rem] flex flex-col justify-center items-center relative">
            {hint && (
              <p ref={hintRef} className="rounded-full border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] bg-[color-mix(in_srgb,var(--card)_80%,transparent)] px-4 py-2 backdrop-blur-[12px] text-[length:var(--text-label)] tracking-[0.14em] text-muted-foreground uppercase transition-opacity duration-500">
                {touch ? touchHint : hint}
              </p>
            )}
          </div>
          
          <div className="flex flex-col gap-8 lg:col-span-6 lg:col-start-7">
            {description && (
              <BlurReveal as="p" className="text-balance text-[length:var(--text-h3)] leading-[1.25] font-normal">
                {description}
              </BlurReveal>
            )}
            {note && (
              <BlurReveal as="p" delay={0.1} className="text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                {note}
              </BlurReveal>
            )}
            {primaryButton && (
              <BlurReveal delay={0.2} className="pt-2">
                <a href={primaryButton.href} className="btn-arrow">
                  <p>{primaryButton.text}</p>
                  <div aria-hidden="true" className="btn-arrow-dot">
                    <svg viewBox="0 0 14 14" className="size-3.5">
                      <path d="M 2 7 L 12 7 M 7 2 L 12 7 L 7 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </a>
              </BlurReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutParticleShape;