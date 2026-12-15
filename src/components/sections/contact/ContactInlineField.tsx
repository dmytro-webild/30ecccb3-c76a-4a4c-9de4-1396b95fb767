"use client";

import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import NudgeHeader from "@/components/kit/NudgeHeader";
import NudgeFrame from "@/components/kit/NudgeFrame";
import { useSiteForm } from "@/components/kit/submitForm";

type ContactInlineFieldProps = {
  title?: string;
  namePlaceholder?: string;
  emailPlaceholder?: string;
  buttonText?: string;
  successText?: string;
  errorText?: string;
  sendingText?: string;
  sendErrorText?: string;
  ariaLabel?: string;
  className?: string;
};

export default function ContactInlineField({
  title = "Let's build something iconic.",
  namePlaceholder = "Your Name / Studio",
  emailPlaceholder = "Work Email",
  buttonText = "Send Brief",
  successText = "Thank you! Our creative team will be in touch within 24 hours.",
  sendingText = "Sending brief...",
  sendErrorText = "Unable to send brief. Please try again.",
  ariaLabel,
  className = "",
}: ContactInlineFieldProps) {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const form = useSiteForm();

  return (
    <section aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className}`}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(3rem,5vw,5rem)] lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col">
          <NudgeHeader title={title} note="Get in Touch" align="left" />
          <motion.form
            onSubmit={form.onSubmit}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "" }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
            className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-1 gap-x-[1rem] gap-y-[1.25rem] sm:grid-cols-2"
          >
            {form.honeypot}
            <label className="flex min-w-0 flex-col gap-[0.5rem]">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{namePlaceholder}</p>
              <input
                name="name"
                type="text"
                required
                placeholder={namePlaceholder}
                className="w-full min-w-0 rounded-none bg-card px-[1rem] py-[0.875rem] text-[length:var(--text-body)] text-card-foreground outline-none ring-foreground transition-shadow focus:ring-[1.5px] border border-border"
              />
            </label>

            <label className="flex min-w-0 flex-col gap-[0.5rem]">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{emailPlaceholder}</p>
              <input
                name="email"
                type="email"
                required
                placeholder={emailPlaceholder}
                className="w-full min-w-0 rounded-none bg-card px-[1rem] py-[0.875rem] text-[length:var(--text-body)] text-card-foreground outline-none ring-foreground transition-shadow focus:ring-[1.5px] border border-border"
              />
            </label>

            <label className="flex min-w-0 flex-col gap-[0.5rem] sm:col-span-2">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Message / Project Details</p>
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Tell us about your project requirements and goals..."
                className="w-full resize-none rounded-none bg-card px-[1rem] py-[0.875rem] text-[length:var(--text-body)] text-card-foreground outline-none ring-foreground transition-shadow focus:ring-[1.5px] border border-border"
              />
            </label>

            <div className="flex flex-wrap items-center gap-[1rem] pt-[0.5rem] sm:col-span-2">
              <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary group gap-[0.75rem] px-[2rem]">
                <p className="btn-label">{form.sending ? sendingText : form.failed ? (form.error ?? sendErrorText) : buttonText}</p>
              </button>
              {form.sent && <p role="status" className="text-[length:var(--text-small)] text-secondary-foreground">{successText}</p>}
            </div>
          </motion.form>
        </div>

        <div className="flex flex-col items-center justify-center gap-[1.25rem]">
          <NudgeFrame tone="foreground" delay={0.1} className="w-full p-[2rem]">
            <div className="flex flex-col gap-6">
              <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[1] text-foreground">
                Mad Parrot Creative Studio
              </p>
              <p className="font-[family-name:var(--font-label)] text-[length:var(--text-body)] text-muted-foreground uppercase leading-[1.4]">
                Available for global brand architecture, publicity rollouts, film PR campaigns, and digital transformation.
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="size-3 rounded-full bg-foreground" />
                <p className="font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase text-muted-foreground">Accepting Q1/Q2 Projects</p>
              </div>
            </div>
          </NudgeFrame>
        </div>
      </div>
    </section>
  );
}
