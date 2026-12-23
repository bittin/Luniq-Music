"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";

interface RotatingTextProps {
  texts: string[];
  interval?: number;
  stagger?: number;
  className?: string;
}

export default function RotatingText({
  texts,
  interval = 2200,
  stagger = 0.022,
  className,
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setIndex((value) => (value + 1) % texts.length), interval);
    return () => window.clearTimeout(timer);
  }, [index, interval, texts.length]);

  const text = texts[index] ?? "";

  return (
    <MotionConfig reducedMotion="user">
      <motion.span layout className={`text-rotate ${className ?? ""}`}>
        <span className="text-rotate-sr-only">{text}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={index} className="inline-flex" aria-hidden>
            {Array.from(text).map((char, charIndex) => (
              <motion.span
                key={charIndex}
                className="text-rotate-element will-change-transform"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-110%", opacity: 0 }}
                transition={{ type: "spring", damping: 28, stiffness: 320, delay: charIndex * stagger }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </MotionConfig>
  );
}
