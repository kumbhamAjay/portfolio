"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

interface CountUpProps {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
  /** "mount" for above-the-fold figures; "inView" (default) below it. */
  mode?: "mount" | "inView";
}

/** Counts up to `value`, easing out so it decelerates into place. */
export function CountUp({
  value,
  decimals = 0,
  suffix = "",
  className,
  mode = "inView",
}: CountUpProps) {
  const ref     = useRef<HTMLSpanElement>(null);
  const inView  = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(() => (0).toFixed(decimals));

  const start = mode === "mount" || inView;

  useEffect(() => {
    if (!start) return;
    // Reduced-motion skips the ramp. Set it here, not during render, so the
    // first client render matches the server's "0" and hydration holds.
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShown(value.toFixed(decimals));
      return;
    }

    const controls = animate(0, value, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setShown(v.toFixed(decimals)),
      // Guarantees the exact target even if frames are dropped.
      onComplete: () => setShown(value.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [start, value, decimals, reduced]);

  return (
    <span ref={ref} className={className}>
      {shown}
      {suffix}
    </span>
  );
}
