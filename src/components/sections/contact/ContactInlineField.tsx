"use client";

import { useState, type FormEvent } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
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
  errorText?: string;
  sendingText?: string;
  sendErrorText?: string;
  onSubmit?: (data: { name: string; email: string }) => void;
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
  errorText = "Please enter a valid email address.",
  sendingText = "Sending brief...",
  sendErrorText = "Unable to send brief. Please try again.",
  onSubmit,
  ariaLabel,
  className = "",
}: ContactInlineFieldProps) {
  const [invalid, setInvalid] = useState(false);
  const form = useSiteForm((fields) => onSubmit?.({ name: (fields.name ?? "").trim(), email: (fields.email ?? "").trim() }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const ok = /.+@.+\..+/.test(email);
    setInvalid(!ok);
    if (ok) form.onSubmit(event);
    else event.preventDefault();
  };

  return (
    <section id="contact" data-drift="hero" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground overflow-x-clip", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-6 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] text-center backdrop-blur-[14px] lg:p-8">
        {subtitle && (
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            {subtitle}
          </BlurReveal>
        )}

        <BlurReveal as="h2" words={title} className="max-w-[14ch] text-balance text-[length:var(--text-display)] font-light uppercase leading-[1.05]">
          {title}
        </BlurReveal>

        {description && (
          <BlurReveal as="p" delay={0.05} className="max-w-[32rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
            {description}
          </BlurReveal>
        )}

        <BlurReveal as="form" delay={0.1} onSubmit={submit} className="flex w-full max-w-[38rem] flex-col border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] lg:flex-row">
          {form.honeypot}
          <input
            name="name"
            placeholder={namePlaceholder}
            aria-label={namePlaceholder}
            autoComplete="name"
            required
            className="h-[3.25rem] min-w-0 shrink-0 border-b border-border bg-transparent px-[1.125rem] text-[length:var(--text-body)] placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none lg:flex-1 lg:border-b-0 lg:border-r"
          />
          <input
            name="email"
            type="email"
            placeholder={emailPlaceholder}
            aria-label={emailPlaceholder}
            autoComplete="email"
            required
            className="h-[3.25rem] min-w-0 shrink-0 border-b border-border bg-transparent px-[1.125rem] text-[length:var(--text-body)] placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none lg:flex-1 lg:border-b-0 lg:border-r"
          />
          <button type="submit" disabled={form.sent || form.sending} className="btn-primary min-h-[3.25rem] shrink-0 font-mono uppercase">
            {form.sending ? sendingText : buttonText}
          </button>
        </BlurReveal>

        <p role="status" className="min-h-5 text-[length:var(--text-small)] font-mono text-accent">
          {invalid ? errorText : form.sent ? successText : form.failed ? sendErrorText : ""}
        </p>
      </div>
    </section>
  );
}
