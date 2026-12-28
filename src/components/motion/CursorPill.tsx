"use client";

import { useEffect } from "react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { EASE, SPRING_SNAPPY } from "@/components/motion/MotionPrimitives";

export interface CursorPillState {
  label: string;
  color: string;
}

interface CursorPillProps {
  active: CursorPillState | null;
}

export function CursorPill({ active }: CursorPillProps) {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(-200);
  const pointerY = useMotionValue(-200);
  const x = useSpring(pointerX, SPRING_SNAPPY);
  const y = useSpring(pointerY, SPRING_SNAPPY);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      pointerX.set(event.clientX + 14);
      pointerY.set(event.clientY + 14);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [pointerX, pointerY, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <m.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-50 hidden [@media(pointer:fine)]:block"
    >
      <AnimatePresence>
        {active && (
          <m.span
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{
              opacity: { duration: 0.16, ease: EASE },
              scale: { duration: 0.16, ease: EASE },
              layout: { duration: 0.28, ease: EASE },
            }}
            style={{ backgroundColor: active.color }}
            className="inline-flex h-8 items-center overflow-hidden whitespace-nowrap rounded-[0_16px_16px_14px] px-4 text-[13px] font-medium text-white shadow-[0_8px_20px_-6px_rgba(0,0,0,0.28)] transition-[background-color] duration-300 ease-[var(--ease)]"
          >
            {active.label}
          </m.span>
        )}
      </AnimatePresence>
    </m.div>
  );
}
