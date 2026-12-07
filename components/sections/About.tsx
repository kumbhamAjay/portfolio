"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

/* Practice notes — not a sequence, so no numbering. Hairline rows
   read as an editorial list rather than four generic cards. */
const practice = [
  {
    title: "Reusable architecture",
    body: "30+ responsive components with consistent APIs, so features ship in days rather than weeks.",
  },
  {
    title: "Accessibility as default",
    body: "Led a WCAG 2.0 AA compliance initiative — semantics and keyboard paths designed in, not retrofitted.",
  },
  {
    title: "Performance discipline",
    body: "Code-splitting, lazy loading and bundle analysis holding Lighthouse above 90 on production traffic.",
  },
  {
    title: "Tested, then shipped",
    body: "87%+ unit and integration coverage with Jest and RTL, cutting QA-reported regressions by ~28%.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 lg:py-section px-6 sm:px-8 lg:px-12 overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="max-w-content mx-auto">
        {/* ══ Header ══ */}
        <div className="mb-12 sm:mb-16 lg:mb-28">
          <Reveal y={20}>
            <div className="mb-8"><Eyebrow>About</Eyebrow></div>
          </Reveal>

          {/* Pull-statement — the section's thesis, set large in the serif */}
          <h2
            id="about-heading"
            className="font-display text-display-sm sm:text-display lg:text-[4.25rem] lg:leading-[1.02] tracking-tightest text-ink-950 dark:text-ink-50 max-w-4xl text-balance"
          >
            <Reveal y={64}>
              <span className="block">Enterprise frontend,</span>
            </Reveal>
            <Reveal y={64} delay={0.09}>
              <span className="block italic text-ink-500 dark:text-ink-400">
                built to hold up.
              </span>
            </Reveal>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-16">
          {/* ══ Left: prose + portrait ══ */}
          <div className="lg:col-span-5">
            <Reveal y={28}>
              <div className="space-y-5 text-ink-600 dark:text-ink-300 leading-relaxed text-pretty">
                <p>
                  I&apos;m a Software Engineer with 1.5+ years building web
                  applications for global enterprise clients — a B2B eCommerce
                  platform and a large-scale business travel system, both serving
                  real users at scale.
                </p>
                <p>
                  My work sits where component architecture meets measurable
                  outcomes: GraphQL migrations that cut over-fetching by ~32%,
                  accessibility programmes that reach AA, and test suites that
                  actually keep regressions out.
                </p>
                <p>
                  Outside delivery I mentor junior developers on TypeScript and
                  component design, which has made me a considerably better
                  engineer than shipping alone ever did.
                </p>
              </div>
            </Reveal>

            {/* Portrait — offset, captioned, editorial rather than avatar */}
            <motion.figure
              className="mt-10 sm:mt-12 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[5/4] rounded-2xl overflow-hidden panel !p-0 max-w-sm">
                <Image
                  src="/images/profile.JPG"
                  alt={`${siteConfig.name} — portrait`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 384px"
                  className="object-cover object-top"
                />
                <div
                  className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                  style={{ background: "linear-gradient(150deg, rgba(184,164,124,0.30), rgba(13,12,10,0.20))" }}
                  aria-hidden="true"
                />
              </div>
              <figcaption className="mt-3 font-mono text-label uppercase text-ink-400 dark:text-ink-500">
                {siteConfig.name} — {siteConfig.location}
              </figcaption>
            </motion.figure>
          </div>

          {/* ══ Right: practice list ══ */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal y={20}>
              <span className="font-mono text-label uppercase text-ink-400 dark:text-ink-500">
                How I work
              </span>
            </Reveal>

            <div className="mt-8">
              {practice.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="group border-t border-ink-200/80 dark:border-ink-800/80 py-7 first:border-t-0 first:pt-0"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-start gap-5">
                    {/* Accent tick — the only colour in the row */}
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent/70 flex-shrink-0 transition-transform duration-500 ease-out-expo group-hover:scale-150"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl text-ink-950 dark:text-ink-50 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-ink-600 dark:text-ink-300 leading-relaxed text-pretty">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
