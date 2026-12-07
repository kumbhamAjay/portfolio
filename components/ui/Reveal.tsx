"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  /** Travel distance in px; the mask clips whatever sits outside. */
  y?: number;
  className?: string;
  /**
   * "mount"  — animate immediately on mount (above-the-fold content).
   * "inView" — animate on scroll into view. Default.
   */
  mode?: "mount" | "inView";
}

/** Hard ceiling before content is shown regardless of observer state. */
const FAILSAFE_MS = 900;

/**
 * Masked entrance — the wrapper clips overflow so the child rises out
 * of a hard edge rather than fading in place.
 *
 * Fail-safe by design: because the mask clips and the child starts at
 * opacity 0, an IntersectionObserver that never fires would leave the
 * content permanently invisible. So visibility is also forced by a
 * timer and by reduced-motion — the animation is an enhancement, never
 * a precondition for reading the page.
 */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
  mode = "inView",
}: RevealProps) {
  const ref     = useRef<HTMLSpanElement>(null);
  const inView  = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  const [forced, setForced] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setForced(true), FAILSAFE_MS + delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);

  const show = mode === "mount" || inView || forced || !!reduced;

  return (
    <span ref={ref} className={`reveal-mask ${className ?? ""}`}>
      <motion.span
        className="block"
        initial={{ y, opacity: 0 }}
        animate={show ? { y: 0, opacity: 1 } : { y, opacity: 0 }}
        transition={
          reduced
            ? { duration: 0 }
            : { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }
        }
      >
        {children}
      </motion.span>
    </span>
  );
}
