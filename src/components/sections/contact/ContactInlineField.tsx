"use client";

import { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import { useSiteForm } from "@/components/kit/submitForm";
import { MadParrotIcon, MadParrotLogo } from "@/components/kit/MadParrotSvg";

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
  ariaLabel?: string;
  className?: string;
};

const spring = (delay = 0) => ({ type: "spring" as const, bounce: 0.2, duration: 1, delay });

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
  ariaLabel,
  className = "",
}: ContactInlineFieldProps) {
  const uid = useId();
  const reduce = useReducedMotion();
  const form = useSiteForm();

  return (
    <section id="contact" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground bg-background", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[clamp(2rem,4vw,4rem)] gap-y-[clamp(2rem,4vw,3rem)] lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5 lg:justify-between">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-[length:var(--text-label)] font-medium uppercase tracking-[0.12em] text-foreground">
              <MadParrotIcon className="size-4 shrink-0 text-primary" />
              <span>06 {subtitle}</span>
            </div>
            <MakroTitle text={title} className="text-[length:var(--text-h1)] leading-[1.05] uppercase tracking-[-0.03em] font-light max-w-[12ch]" />
            {description && (
              <p className="max-w-[28rem] text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
                {description}
              </p>
            )}
          </div>

          <div className="hidden lg:flex flex-col gap-3 pt-6 border-t border-border">
            <MadParrotLogo className="h-6 w-auto text-foreground opacity-80" />
            <p className="text-[length:var(--text-small)] text-muted-foreground uppercase tracking-[0.12em]">
              MAD PARROT CREATIVE STUDIO & FILM PR
            </p>
          </div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={spring(0.1)}
          className="flex min-w-0 flex-col rounded-[var(--radius-card)] border border-border bg-deep p-2 text-deep-foreground lg:col-span-7 shadow-sm"
        >
          <div className="px-[clamp(1rem,3vw,2.25rem)] pb-[clamp(0.75rem,2vw,1.25rem)] pt-[clamp(1.25rem,2.6vw,2.25rem)]">
            <h3 className="text-[length:var(--text-h3)] font-light leading-[1.2] uppercase tracking-[-0.02em]">
              START A PROJECT BRIEF
            </h3>
          </div>

          <form onSubmit={form.onSubmit} className="flex flex-1 flex-col gap-[clamp(1.5rem,2.6vw,2.25rem)] rounded-[calc(var(--radius-card)-0.5rem)] bg-card px-[clamp(1rem,3vw,2.25rem)] py-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground">
            {form.honeypot}
            <div className="grid grid-cols-1 gap-[clamp(1.5rem,2.6vw,2.25rem)] sm:grid-cols-2">
              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-name`} className="text-[length:var(--text-small)] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                  FULL NAME *
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  required
                  autoComplete="name"
                  placeholder={namePlaceholder}
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-primary focus:ring-0 disabled:opacity-60"
                />
              </div>
              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-email`} className="text-[length:var(--text-small)] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                  EMAIL ADDRESS *
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={emailPlaceholder}
                  disabled={form.sent}
                  className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-primary focus:ring-0 disabled:opacity-60"
                />
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-2">
              <label htmlFor={`${uid}-company`} className="text-[length:var(--text-small)] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                STUDIO / COMPANY
              </label>
              <input
                id={`${uid}-company`}
                name="company"
                autoComplete="organization"
                placeholder="Company or Studio Name"
                disabled={form.sent}
                className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-primary focus:ring-0 disabled:opacity-60"
              />
            </div>

            <div className="flex min-w-0 flex-col gap-2">
              <label htmlFor={`${uid}-message`} className="text-[length:var(--text-small)] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                PROJECT DETAILS *
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                required
                rows={4}
                placeholder="Tell us about your brand vision, film rollout, or creative production needs..."
                disabled={form.sent}
                className="w-full min-w-0 resize-none border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.5] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-primary focus:ring-0 disabled:opacity-60"
              />
            </div>

            <div className="mt-auto flex flex-col gap-3 pt-2">
              <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary btn-lg w-full disabled:cursor-default disabled:opacity-60">
                {form.sending ? sendingText : form.failed ? sendErrorText : buttonText}
              </button>
              <AnimatePresence>
                {form.sent && (
                  <motion.p
                    role="status"
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={spring()}
                    className="text-center text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
                  >
                    {successText}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
