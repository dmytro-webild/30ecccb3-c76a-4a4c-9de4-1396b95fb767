import { useState, useId, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import IndentTitle from "@/components/kit/IndentTitle";
import BlurReveal from "@/components/kit/BlurReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactInlineFieldProps = {
  title?: string;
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

const ContactInlineField = ({
  title = "Let's build something iconic.",
  namePlaceholder = "Your Name / Studio",
  emailPlaceholder = "Work Email",
  buttonText = "Send Brief",
  successText = "Thank you! Our creative team will be in touch within 24 hours.",
  errorText = "Please enter a valid work email address.",
  sendingText = "Sending brief...",
  sendErrorText = "Unable to send brief. Please try again.",
  onSubmit,
  ariaLabel,
  className,
}: ContactInlineFieldProps) => {
  const kit = useKitMotion();
  const reduce = useReducedMotion();
  const baseId = useId();
  const [invalid, setInvalid] = useState(false);

  const form = useSiteForm((fields) =>
    onSubmit?.({ name: (fields.name ?? "").trim(), email: (fields.email ?? "").trim() })
  );

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    const ok = /.+@.+\..+/.test(email);
    setInvalid(!ok);
    if (ok) form.onSubmit(event);
    else event.preventDefault();
  };

  const inputClass =
    "w-full border-0 bg-transparent p-0 text-[length:var(--text-body-lg)] text-foreground outline-none placeholder:text-muted-foreground";

  return (
    <section id="contact" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          <div className="flex flex-col gap-[clamp(1.5rem,3vw,3rem)] lg:col-span-8 lg:col-start-3 text-center">
            <IndentTitle text={title} className="text-[length:var(--text-display)]" />
            <motion.div aria-hidden="true" initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: kit.slow, ease: kit.ease }} className="h-px origin-center bg-border" />
            
            <BlurReveal as="form" onSubmit={submit} className="flex flex-col gap-3 text-left">
              {form.honeypot}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="kit-card flex flex-col gap-1.5 px-4 py-3.5 transition-[border-color] duration-300 focus-within:border-[color-mix(in_srgb,var(--foreground)_45%,transparent)]">
                  <label htmlFor={`${baseId}-name`} className="text-[length:var(--text-label)] text-muted-foreground">
                    {namePlaceholder}
                  </label>
                  <input
                    id={`${baseId}-name`}
                    name="name"
                    type="text"
                    required
                    placeholder={namePlaceholder}
                    autoComplete="name"
                    className={inputClass}
                  />
                </div>

                <div className="kit-card flex flex-col gap-1.5 px-4 py-3.5 transition-[border-color] duration-300 focus-within:border-[color-mix(in_srgb,var(--foreground)_45%,transparent)]">
                  <label htmlFor={`${baseId}-email`} className="text-[length:var(--text-label)] text-muted-foreground">
                    {emailPlaceholder}
                  </label>
                  <input
                    id={`${baseId}-email`}
                    name="email"
                    type="email"
                    required
                    placeholder={emailPlaceholder}
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-col items-center gap-4">
                <button type="submit" disabled={form.sent || form.sending} className="btn-primary min-h-[3rem] px-8 text-[length:var(--text-body)]">
                  {form.sending ? sendingText : buttonText}
                </button>
                <p role="status" className="min-h-5 text-[length:var(--text-small)] text-muted-foreground">
                  {invalid ? errorText : form.sent ? successText : form.failed ? sendErrorText : ""}
                </p>
              </div>
            </BlurReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInlineField;