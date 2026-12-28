"use client";

import type { ReactNode } from "react";
import { m } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const SPRING_SNAPPY = {
  stiffness: 420,
  damping: 32,
  mass: 0.35,
} as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {children}
    </m.div>
  );
}
