"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import IndentTitle from "@/components/kit/IndentTitle";
import BlurReveal from "@/components/kit/BlurReveal";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactInlineFieldProps = {
  title?: string;
  subtitle?: string;
  description?: string;
  namePlaceholder?: string;
  emailPlaceholder?: string;
  buttonText?: string;
  successText?: string;
  sendingText?: string;
  sendErrorText?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

export default function ContactInlineField({
  title = "LET'S CREATE",
  subtitle = "CONTACT US",
  description = "Share your vision with us — we'll bring it to life through intentional cinematic storytelling and strategic brand direction.",
  namePlaceholder = "Full Name*",
  emailPlaceholder = "Email*",
  buttonText = "SUBMIT BRIEF",
  successText = "Thank you! Our creative team will be in touch shortly.",
  sendingText = "Sending brief...",
  sendErrorText = "Unable to send brief. Please try again.",
  imageSrc = "https://img.b2bpic.net/free-photo/chroma-key-pc-display-brick-wall-loft-room_482257-118699.jpg",
  imageAlt = "Chroma key PC display in brick wall loft room",
  ariaLabel,
  className = "",
}: ContactInlineFieldProps) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const form = useSiteForm();

  return (
    <section id="contact" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className={cn("mx-auto grid w-[var(--container)] grid-cols-1 gap-y-10", imageSrc && "lg:grid-cols-12 lg:gap-x-[var(--gap)]")}>
        <div className={cn("flex flex-col gap-[clamp(1.5rem,3vw,3rem)]", imageSrc && "lg:col-span-5")}>
          <div className="flex flex-col gap-2">
            {subtitle && (
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground">
                [ 07 / {subtitle} ]
              </p>
            )}
            <IndentTitle text={title} className="text-[length:var(--text-h1)] uppercase font-normal leading-[1] tracking-[-0.025em]" />
            {description && (
              <p className="mt-2 text-balance text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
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
            className="h-px origin-left bg-border"
          />

          <BlurReveal as="form" onSubmit={form.onSubmit} className="flex flex-1 flex-col gap-3">
            {form.honeypot}
            
            <div className="kit-card flex flex-col gap-1.5 px-4 py-3.5 transition-[border-color] duration-300 focus-within:border-[color-mix(in_srgb,var(--foreground)_45%,transparent)]">
              <label htmlFor={`${baseId}-name`} className="text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground">
                NAME
              </label>
              <input
                id={`${baseId}-name`}
                name="name"
                type="text"
                required
                placeholder={namePlaceholder}
                className="w-full border-0 bg-transparent p-0 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/60"
              />
            </div>

            <div className="kit-card flex flex-col gap-1.5 px-4 py-3.5 transition-[border-color] duration-300 focus-within:border-[color-mix(in_srgb,var(--foreground)_45%,transparent)]">
              <label htmlFor={`${baseId}-email`} className="text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground">
                EMAIL
              </label>
              <input
                id={`${baseId}-email`}
                name="email"
                type="email"
                required
                placeholder={emailPlaceholder}
                className="w-full border-0 bg-transparent p-0 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/60"
              />
            </div>

            <div className="kit-card flex flex-col gap-1.5 px-4 py-3.5 transition-[border-color] duration-300 focus-within:border-[color-mix(in_srgb,var(--foreground)_45%,transparent)]">
              <label htmlFor={`${baseId}-message`} className="text-[length:var(--text-label)] font-medium uppercase tracking-wider text-muted-foreground">
                PROJECT DETAILS
              </label>
              <textarea
                id={`${baseId}-message`}
                name="message"
                required
                rows={4}
                placeholder="Tell us about your project vision, timeline, and goals..."
                className="w-full resize-none border-0 bg-transparent p-0 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/60"
              />
            </div>

            <div className="mt-2 flex flex-col items-start gap-4 pt-2">
              <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary min-h-[2.75rem] w-full lg:w-auto px-6 uppercase text-[length:var(--text-small)] font-medium disabled:cursor-default">
                {form.sending ? sendingText : form.failed ? sendErrorText : buttonText}
              </button>
              {form.sent && <p role="status" className="text-[length:var(--text-small)] font-medium text-amber-400">{successText}</p>}
            </div>
          </BlurReveal>
        </div>

        {imageSrc && (
          <div className="min-h-[18rem] lg:col-span-6 lg:col-start-7 lg:min-h-0">
            <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.12} className="aspect-[4/3] h-full rounded-[var(--radius-image)] shadow-sm lg:aspect-auto" />
          </div>
        )}
      </div>
    </section>
  );
}
