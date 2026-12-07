import type { ReactNode } from "react";

/**
 * Mono eyebrow label with a leading rule. Mono-for-labels is what
 * gives the page its technical, precise register.
 */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 font-mono text-label uppercase text-ink-500 dark:text-ink-400">
      <span className="h-px w-8 bg-accent/70" aria-hidden="true" />
      {children}
    </span>
  );
}
