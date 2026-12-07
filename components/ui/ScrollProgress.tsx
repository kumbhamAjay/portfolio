"use client";

import { useScroll, useSpring, motion } from "framer-motion";

/** Hairline progress rule pinned to the top edge of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed inset-x-0 top-0 h-[2px] z-[70] origin-left bg-accent-dim dark:bg-accent"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
