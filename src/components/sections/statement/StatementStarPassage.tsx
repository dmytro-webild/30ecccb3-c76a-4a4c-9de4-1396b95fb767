import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import IndentTitle from "@/components/kit/IndentTitle";
import BlurReveal from "@/components/kit/BlurReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type StatementStarPassageProps = {
  label?: string;
  title?: string;
  ariaLabel?: string;
  className?: string;
};

const StatementStarPassage = ({
  label = "Agency Ethos",
  title = "Fearless creative direction backed by high-converting strategic execution.",
  ariaLabel,
  className,
}: StatementStarPassageProps) => (
  <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
    <div className="mx-auto w-[var(--container)]">
      <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
        {label && (
          <BlurReveal as="p" className="text-[length:var(--text-label)] text-muted-foreground lg:col-span-3 lg:pt-[0.55em]">
            {label}
          </BlurReveal>
        )}
        <IndentTitle text={title} className="text-[length:var(--text-h1)] leading-[1.05] tracking-[-0.025em] lg:col-span-9 lg:col-start-4" />
      </div>
      <div className="mt-[clamp(2rem,4vw,3.5rem)] h-px bg-border" />
    </div>
  </section>
);

export default StatementStarPassage;