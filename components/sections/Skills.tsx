"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const categoryConfig = {
  frontend: { label: "Frontend" },
  backend:  { label: "Data & APIs" },
  tools:    { label: "Testing & Tooling" },
  design:   { label: "Design Systems" },
  other:    { label: "AI & Modern Workflow" },
} as const;

const categoryOrder = ["frontend", "backend", "tools", "design", "other"] as const;

/* ── Proficiency rule: a hairline that fills on scroll ──────────
   Deliberately thin and in the accent — a loud bar chart cheapens
   the page; a 2px rule reads as a measurement. */
function ProficiencyRule({ value }: { value: number }) {
  const ref  = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-50px" });

  return (
    <span
      ref={ref}
      className="relative block h-[2px] w-full bg-ink-200/80 dark:bg-ink-800 overflow-hidden rounded-full"
    >
      <motion.span
        className="absolute inset-y-0 left-0 bg-accent-dim dark:bg-accent rounded-full"
        initial={{ width: 0 }}
        animate={seen ? { width: `${value}%` } : { width: 0 }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </span>
  );
}

export function Skills() {
  const grouped = categoryOrder
    .map((key) => ({
      key,
      label: categoryConfig[key].label,
      items: skills
        .filter((s) => s.category === key)
        .sort((a, b) => b.proficiency - a.proficiency),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 lg:py-section px-6 sm:px-8 lg:px-12 bg-ink-100/45 dark:bg-ink-900/40"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-content mx-auto">
        {/* ══ Header ══ */}
        <div className="mb-12 sm:mb-16 lg:mb-24">
          <Reveal y={20}>
            <div className="mb-8"><Eyebrow>Capabilities</Eyebrow></div>
          </Reveal>
          <h2
            id="skills-heading"
            className="font-display text-display-sm sm:text-display text-ink-950 dark:text-ink-50 max-w-3xl text-balance"
          >
            <Reveal y={56}>
              <span className="block">The toolkit,</span>
            </Reveal>
            <Reveal y={56} delay={0.09}>
              <span className="block italic text-ink-500 dark:text-ink-400">honestly rated.</span>
            </Reveal>
          </h2>
        </div>

        {/* ══ Category groups — two-column: label left, skills right ══ */}
        <div className="space-y-12 sm:space-y-16 lg:space-y-20">
          {grouped.map((group, gi) => (
            <div key={group.key} className="grid lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Category label column */}
              <motion.div
                className="lg:col-span-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="font-display text-3xl text-ink-950 dark:text-ink-50">
                  {group.label}
                </h3>
                <span className="mt-2 block font-mono text-label uppercase text-ink-400 dark:text-ink-500">
                  {String(gi + 1).padStart(2, "0")} — {group.items.length} skills
                </span>
              </motion.div>

              {/* Skill rows */}
              <div className="lg:col-span-9 grid sm:grid-cols-2 gap-x-12 gap-y-7">
                {group.items.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    className="group"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex items-baseline justify-between gap-4 mb-2.5">
                      <span className="text-[15px] font-medium text-ink-900 dark:text-ink-100">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs tnum text-ink-400 dark:text-ink-500 transition-colors duration-300 group-hover:text-accent-dim dark:group-hover:text-accent">
                        {skill.proficiency}
                      </span>
                    </div>
                    <ProficiencyRule value={skill.proficiency} />
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ══ Currently learning ══ */}
        <div className="mt-16 sm:mt-20 lg:mt-28">
          <div className="hairline mb-10" aria-hidden="true" />
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <span className="font-mono text-label uppercase text-ink-400 dark:text-ink-500">
                Currently learning
              </span>
            </div>
            <div className="lg:col-span-9 flex flex-wrap gap-2.5">
              {["Rust", "Go", "Advanced GraphQL", "WebAssembly", "Three.js"].map((tech, i) => (
                <motion.span
                  key={tech}
                  className="chip rounded-full px-4 py-2 text-sm text-ink-700 dark:text-ink-200"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
