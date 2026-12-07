"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { socialLinks, siteConfig, navItems } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden border-t border-ink-200/70 dark:border-ink-800/70"
      role="contentinfo"
    >
      <div className="max-w-content mx-auto px-6 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">
        {/* ══ Oversized wordmark — the page signs off in its own voice ══ */}
        <Reveal y={60}>
          <p
            className="font-display text-[19vw] sm:text-[15vw] lg:text-[11rem] leading-[0.82] tracking-tightest text-ink-950 dark:text-ink-50 mb-10 sm:mb-16 lg:mb-20 select-none"
            aria-hidden="true"
          >
            Kumbham <span className="italic text-ink-300 dark:text-ink-700">Ajay</span>
          </p>
        </Reveal>

        {/* ══ Columns ══ */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pt-10 sm:pt-12 border-t border-ink-200/70 dark:border-ink-800/70">
          {/* Statement */}
          <div className="lg:col-span-5">
            <p className="text-ink-600 dark:text-ink-300 leading-relaxed text-pretty max-w-sm mb-6">
              Frontend-focused engineer building accessible, performant web apps, with Node.js and PostgreSQL on the backend.
              Currently open to new work.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="link-sweep inline-flex items-center gap-1.5 text-ink-950 dark:text-ink-50 font-medium"
            >
              {siteConfig.email}
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Navigate */}
          <nav className="lg:col-span-3 lg:col-start-7" aria-label="Footer navigation">
            <h2 className="font-mono text-label uppercase text-ink-400 dark:text-ink-500 mb-5">
              Navigate
            </h2>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="link-sweep text-sm text-ink-600 dark:text-ink-300 hover:text-ink-950 dark:hover:text-ink-50 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Elsewhere */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-label uppercase text-ink-400 dark:text-ink-500 mb-5">
              Elsewhere
            </h2>
            <ul className="space-y-2.5">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="link-sweep inline-flex items-center gap-2 text-sm text-ink-600 dark:text-ink-300 hover:text-ink-950 dark:hover:text-ink-50 transition-colors"
                  >
                    <social.icon className="w-3.5 h-3.5" aria-hidden="true" />
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ══ Baseline ══ */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-ink-200/70 dark:border-ink-800/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-label uppercase text-ink-400 dark:text-ink-500">
            © {year} {siteConfig.name} — All rights reserved
          </p>

          <div className="flex items-center gap-6">
            <p className="font-mono text-label uppercase text-ink-400 dark:text-ink-500">
              Next.js · TypeScript · Tailwind
            </p>
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="chip inline-flex items-center gap-1.5 rounded-full pl-3 pr-3.5 py-2 font-mono text-label uppercase text-ink-600 dark:text-ink-300"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
            >
              <ArrowUp className="w-3 h-3" aria-hidden="true" />
              Top
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
