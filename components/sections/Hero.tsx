"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { socialLinks, siteConfig, skills } from "@/lib/data";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

const stats = [
  { v: 1.5, d: 1, suffix: "+", label: "Years experience" },
  { v: 2,   d: 0, suffix: "",  label: "Enterprise projects" },
  { v: 30,  d: 0, suffix: "+", label: "UI components shipped" },
];

/* Marquee strip content — pulled from real skill data */
const marqueeItems = skills.slice(0, 12).map((s) => s.name);

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-10 sm:pt-32 sm:pb-16"
      aria-labelledby="hero-heading"
    >
      {/* Warm ambient wash — barely there, just lifts the ground off flat */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% -5%, rgba(184,164,124,0.13) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-content mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-8 items-center">

          {/* ══ Left: editorial type block ══ */}
          <div className="lg:col-span-7">
            {/* Eyebrow — availability + role */}
            <Reveal mode="mount" y={20}>
              <span className="inline-flex items-center gap-3 font-mono text-label uppercase text-ink-500 dark:text-ink-400 mb-8">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent animate-ping opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-dim" />
                </span>
                {siteConfig.title}
                <span className="h-px w-10 bg-ink-300 dark:bg-ink-700" aria-hidden="true" />
                Available for work
              </span>
            </Reveal>

            {/* Name — the thesis of the page, set large in the serif */}
            <h1 id="hero-heading" className="font-display text-ink-950 dark:text-ink-50 mb-8">
              <Reveal mode="mount" y={72} delay={0.05}>
                <span className="block text-display-sm sm:text-display lg:text-display-lg">
                  Kumbham
                </span>
              </Reveal>
              <Reveal mode="mount" y={72} delay={0.14}>
                <span className="block text-display-sm sm:text-display lg:text-display-lg italic text-champagne pr-[0.1em] pb-[0.2em] -mb-[0.2em]">
                  Ajay
                </span>
              </Reveal>
            </h1>

            <Reveal mode="mount" y={28} delay={0.24}>
              <p className="max-w-measure text-lg text-ink-600 dark:text-ink-300 leading-relaxed text-pretty mb-10">
                I build scalable, high-performance web applications for global
                enterprise clients — with React.js, Next.js and TypeScript, and a
                stubborn focus on accessibility and Core Web Vitals.
              </p>
            </Reveal>

            {/* Actions */}
            <Reveal mode="mount" y={24} delay={0.32}>
              <div className="flex flex-wrap items-center gap-3 mb-10 sm:mb-14">
                <motion.button
                  onClick={() =>
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="btn-ink group inline-flex items-center gap-2.5 h-12 pl-6 pr-5 rounded-full text-sm font-medium"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0, scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 400, damping: 26 }}
                >
                  Get in touch
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </motion.button>

                <motion.button
                  onClick={() =>
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="chip inline-flex items-center h-12 px-6 rounded-full text-sm font-medium text-ink-700 dark:text-ink-200 hover:text-ink-950 dark:hover:text-ink-50 transition-colors"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0, scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 400, damping: 26 }}
                >
                  View selected work
                </motion.button>
              </div>
            </Reveal>

            {/* Socials — quiet, mono-labelled */}
            <Reveal mode="mount" y={20} delay={0.4}>
              <div className="flex items-center gap-5">
                <span className="font-mono text-label uppercase text-ink-400 dark:text-ink-500">
                  Elsewhere
                </span>
                <span className="h-px w-6 bg-ink-200 dark:bg-ink-800" aria-hidden="true" />
                <div className="flex items-center gap-4">
                  {socialLinks.slice(0, 4).map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      className="text-ink-500 dark:text-ink-400 hover:text-accent-dim dark:hover:text-accent transition-colors duration-300"
                      whileHover={{ y: -3 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    >
                      <social.icon className="w-[18px] h-[18px]" aria-hidden="true" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* ══ Right: portrait ══ */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="relative mx-auto w-full max-w-[340px]"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Warm glow bed */}
              <div
                className="absolute -inset-6 rounded-[2rem] blur-3xl opacity-40 dark:opacity-25"
                style={{ background: "radial-gradient(circle, rgba(184,164,124,0.55), transparent 70%)" }}
                aria-hidden="true"
              />

              {/* Portrait frame — rounded rectangle reads editorial, not avatar */}
              <div className="relative aspect-[4/5] rounded-[1.75rem] overflow-hidden panel gold-edge !p-0">
                <Image
                  src="/images/profile.JPG"
                  alt={`${siteConfig.name} — portrait`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 340px"
                  className="object-cover object-top"
                />
                {/* Warm duotone tint — unifies the photo with the palette */}
                <div
                  className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                  style={{ background: "linear-gradient(150deg, rgba(184,164,124,0.35), rgba(13,12,10,0.25))" }}
                  aria-hidden="true"
                />
                {/* Lens shine */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "linear-gradient(145deg, rgba(255,255,255,0.20) 0%, transparent 42%)" }}
                  aria-hidden="true"
                />
                {/* Inner hairline */}
                <div
                  className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/25 dark:ring-white/10 pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Location plate */}
              <motion.div
                className="absolute -bottom-5 -left-5 liquid-glass glossy rounded-2xl px-4 py-3"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="block font-mono text-label uppercase text-ink-400 dark:text-ink-500 mb-1">
                  Based in
                </span>
                <span className="block text-sm font-medium text-ink-900 dark:text-ink-100">
                  Hyderabad, IN
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* ══ Stats row ══ */}
        <div className="mt-12 sm:mt-16 lg:mt-20">
          <div className="hairline mb-8" aria-hidden="true" />
          <div className="grid grid-cols-3 gap-6 sm:gap-10">
            {stats.map((s, i) => (
              <Reveal mode="mount" key={s.label} y={26} delay={0.1 + i * 0.08}>
                <div>
                  <div className="font-display text-4xl sm:text-5xl text-ink-950 dark:text-ink-50 tnum mb-1.5">
                    <CountUp mode="mount" value={s.v} decimals={s.d} suffix={s.suffix} />
                  </div>
                  <div className="font-mono text-label uppercase text-ink-500 dark:text-ink-400">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ══ Tech marquee — quiet motion at the base of the fold ══ */}
      <div
        className="relative z-10 mt-14 sm:mt-20 lg:mt-24 border-y border-ink-200/70 dark:border-ink-800/70 py-4 overflow-hidden"
        aria-hidden="true"
      >
        <div className="flex w-max animate-marquee gap-10 will-change-transform">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-mono text-xs uppercase tracking-[0.16em] text-ink-400 dark:text-ink-600 whitespace-nowrap"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-accent/50" />
            </span>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-2"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400 dark:text-ink-600">
          Scroll
        </span>
        <ArrowDown className="w-3.5 h-3.5 text-ink-400 dark:text-ink-600" />
      </motion.div>
    </section>
  );
}
