"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/data";

export function Navbar() {
  const [open,    setOpen]    = useState(false);
  const [isDark,  setIsDark]  = useState(false);
  const [active,  setActive]  = useState("home");
  const [mounted, setMounted] = useState(false);

  /* Theme */
  useEffect(() => {
    // Theme lives in localStorage, unreadable during SSR: sync after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const saved = localStorage.getItem("theme");
    const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = saved === "dark" || (!saved && prefers);
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  /* Active section */
  useEffect(() => {
    const ids = navItems.map((n) => n.href.slice(1));
    const onScroll = () => {
      const y = window.scrollY + 140;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  if (!mounted) return null;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex justify-center pt-4 px-4 pointer-events-none"
      role="banner"
    >
      {/* Blur strip so scrolled content softens under the floating pill */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-24 backdrop-blur-md bg-gradient-to-b from-white/70 to-transparent dark:from-black/60 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      />
      <div className="w-full max-w-3xl pointer-events-auto relative">
        <motion.nav
          aria-label="Main navigation"
          className="liquid-glass glossy rounded-full flex items-center justify-between pl-5 pr-2 h-14 gap-2"
          initial={{ y: -28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Wordmark — set in the display serif */}
          <button
            onClick={() => go("#home")}
            className="font-display text-xl leading-none text-ink-950 dark:text-ink-50 hover:opacity-65 transition-opacity flex-shrink-0"
            aria-label="Back to top"
          >
            Ajay
            <span className="text-accent">.</span>
          </button>

          {/* Nav */}
          <div className="hidden md:flex items-center gap-0.5 flex-1 justify-center">
            {navItems.map((item) => {
              const id = item.href.slice(1);
              const on = active === id;
              return (
                <button
                  key={item.label}
                  onClick={() => go(item.href)}
                  className={cn(
                    "relative px-3.5 py-2 text-[13px] font-medium rounded-full transition-colors duration-300",
                    on
                      ? "text-ink-950 dark:text-ink-50"
                      : "text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200"
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-ink-950/[0.055] dark:bg-white/[0.09]"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <motion.button
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="chip w-9 h-9 rounded-full flex items-center justify-center text-ink-600 dark:text-ink-300"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? "sun" : "moon"}
                  initial={{ rotate: -35, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 35, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.22 }}
                >
                  {isDark
                    ? <Sun className="w-[15px] h-[15px]" aria-hidden="true" />
                    : <Moon className="w-[15px] h-[15px]" aria-hidden="true" />}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <motion.button
              onClick={() => go("#contact")}
              className="btn-ink group hidden sm:inline-flex items-center gap-1.5 h-9 pl-4 pr-3 rounded-full text-[13px] font-medium"
              whileHover={{ y: -1 }}
              whileTap={{ y: 0, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
            >
              Hire me
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.button>

            <motion.button
              className="md:hidden chip w-9 h-9 rounded-full flex items-center justify-center text-ink-700 dark:text-ink-200"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              whileTap={{ scale: 0.94 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ rotate: -40, opacity: 0, scale: 0.65 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 40, opacity: 0, scale: 0.65 }}
                  transition={{ duration: 0.18 }}
                >
                  {open
                    ? <X className="w-[15px] h-[15px]" aria-hidden="true" />
                    : <Menu className="w-[15px] h-[15px]" aria-hidden="true" />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.nav>

        {/* Mobile sheet */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              className="absolute top-full left-0 right-0 mt-2 liquid-glass glossy rounded-3xl overflow-hidden"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 340, damping: 30 }}
            >
              <div className="p-2">
                {navItems.map((item, i) => {
                  const on = active === item.href.slice(1);
                  return (
                    <motion.button
                      key={item.label}
                      onClick={() => go(item.href)}
                      className={cn(
                        "w-full flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-medium transition-colors",
                        on
                          ? "text-ink-950 dark:text-ink-50 bg-ink-950/[0.05] dark:bg-white/[0.07]"
                          : "text-ink-500 dark:text-ink-400"
                      )}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.045 }}
                    >
                      {item.label}
                      <span className="font-mono text-[10px] text-ink-400 dark:text-ink-600">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="px-4 pb-4 pt-2 border-t border-ink-950/[0.06] dark:border-white/[0.07]">
                <button
                  onClick={() => go("#contact")}
                  className="btn-ink w-full h-11 rounded-full text-sm font-medium"
                >
                  Hire me
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
