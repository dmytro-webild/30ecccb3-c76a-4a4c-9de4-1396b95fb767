"use client";

import { ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface ButtonArrowProps {
  text?: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  children?: React.ReactNode;
}

export default function ButtonArrow({
  text,
  href,
  onClick,
  variant = "primary",
  className = "",
  type,
  disabled,
  children,
}: ButtonArrowProps) {
  const content = (
    <>
      <span className="truncate transition-transform duration-300 ease-out group-hover:translate-x-2 font-mono text-[length:var(--text-small)] uppercase font-semibold tracking-wider">
        {text || children}
      </span>
      <div className="size-6 shrink-0 flex items-center justify-center rounded-full transition-all duration-300 ease-out group-hover:scale-[0.25] group-hover:rotate-90 bg-foreground/20 text-foreground group-hover:bg-foreground">
        <ArrowRight className="size-3.5 transition-opacity duration-300 group-hover:opacity-0" />
      </div>
    </>
  );

  const baseClasses = cn(
    "group inline-flex items-center justify-between gap-4 h-11 px-5 rounded-full cursor-pointer transition-all duration-300 select-none",
    variant === "primary"
      ? "bg-accent text-accent-foreground hover:brightness-110"
      : "bg-card text-foreground hover:bg-card/80",
    disabled && "opacity-50 pointer-events-none",
    className
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={baseClasses}>
        {content}
      </a>
    );
  }

  return (
    <button type={type || "button"} onClick={onClick} disabled={disabled} className={baseClasses}>
      {content}
    </button>
  );
}
