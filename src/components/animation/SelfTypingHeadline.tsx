"use client";

import { useEffect, useState, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SelfTypingHeadlineProps = {
  phrases?: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span" | "div";
};

const DEFAULT_PHRASES = [
  "MADE TO BE SEEN",
  "CINEMA-GRADE PRODUCTION",
  "INTENTIONAL STORYTELLING",
  "BOLD BRAND ARCHITECTURE"
];

export default function SelfTypingHeadline({
  phrases = DEFAULT_PHRASES,
  typingSpeed = 90,
  deletingSpeed = 45,
  pauseDuration = 2200,
  className = "",
  as: Component = "h1"
}: SelfTypingHeadlineProps) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex % phrases.length];

    if (isDeleting) {
      if (text.length > 0) {
        timerRef.current = setTimeout(() => {
          setText(currentPhrase.substring(0, text.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    } else {
      if (text.length < currentPhrase.length) {
        timerRef.current = setTimeout(() => {
          setText(currentPhrase.substring(0, text.length + 1));
        }, typingSpeed);
      } else {
        timerRef.current = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [text, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <Component className={cn("inline-flex items-center tracking-tight", className)}>
      <span>{text}</span>
      <span aria-hidden="true" className="ml-1 inline-block w-[3px] h-[0.9em] bg-[#DB95D2] animate-pulse rounded-full" />
    </Component>
  );
}
