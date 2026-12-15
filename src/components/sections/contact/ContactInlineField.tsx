"use client";

import { useId, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";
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
  ariaLabel,
  className = "",
}: ContactInlineFieldProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => formRef.current?.reset());

  return (
    <section id="contact" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-start gap-2">
          {subtitle && (
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-medium">{subtitle}</p>
            </div>
          )}
          <TwoToneSweepTitle title={title} className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium uppercase" />
        </div>

        <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <AppearOnScroll variant="fade" className="h-full">
            <form ref={formRef} onSubmit={form.onSubmit} className="kit-card flex h-full flex-col gap-5 p-6 lg:p-8">
              {form.honeypot}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-name`} className="text-[length:var(--text-small)] font-medium text-foreground">{namePlaceholder}</label>
                  <input id={`${id}-name`} name="name" type="text" required placeholder="John Doe" className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/40" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-email`} className="text-[length:var(--text-small)] font-medium text-foreground">{emailPlaceholder}</label>
                  <input id={`${id}-email`} name="email" type="email" required placeholder="" className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/40" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor={`${id}-phone`} className="text-[length:var(--text-small)] font-medium text-foreground">Phone Number</label>
                <input id={`${id}-phone`} name="phone" type="tel" placeholder="" className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/40" />
              </div>

              <div className="flex flex-1 flex-col gap-2">
                <label htmlFor={`${id}-message`} className="text-[length:var(--text-small)] font-medium text-foreground">Project Details*</label>
                <textarea id={`${id}-message`} name="message" rows={4} required placeholder="Tell us about your project, timeline, and goals..." className="kit-card min-h-[7.5rem] w-full flex-1 resize-none rounded-[var(--radius-button)] px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring/40" />
              </div>

              <button type="submit" disabled={form.sent || form.sending} className="btn-primary inline-flex h-11 w-full items-center justify-center px-4 rounded-[var(--radius-button)] text-[length:var(--text-small)] font-medium">
                {form.sending ? sendingText : form.failed ? sendErrorText : buttonText}
              </button>
              <p aria-live="polite" className="text-center text-balance text-[length:var(--text-small)] text-muted-foreground">
                {form.sent ? successText : description}
              </p>
            </form>
          </AppearOnScroll>

          <AppearOnScroll variant="fade" delay={0.08} className="h-full">
            <div className="kit-card relative aspect-[4/3] h-full w-full overflow-hidden rounded-[var(--radius-card)] p-2 min-h-[22rem]">
              <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--radius-card)*0.85)]">
                <Media src="https://img.b2bpic.net/free-photo/lots-led-lightning-systems-few-with-color-filters-stairs-movie-set_1268-15946.jpg" alt="Lots of led lightning systems, few with color filters and stairs in movie set" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
            </div>
          </AppearOnScroll>
        </div>
      </div>
    </section>
  );
}
