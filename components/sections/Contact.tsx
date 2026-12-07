"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check, AlertCircle, Loader2, ArrowUpRight } from "lucide-react";
import { siteConfig, socialLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

interface FormData   { name: string; email: string; subject: string; message: string }
interface FormErrors { name?: string; email?: string; subject?: string; message?: string }

const INIT: FormData = { name: "", email: "", subject: "", message: "" };

const details = [
  { label: "Email",    value: siteConfig.email,    href: `mailto:${siteConfig.email}` },
  { label: "Location", value: siteConfig.location, href: undefined },
  { label: "Timezone", value: "IST · UTC+5:30",    href: undefined },
];

export function Contact() {
  const [data,   setData]    = useState<FormData>(INIT);
  const [errors, setErrors]  = useState<FormErrors>({});
  const [busy,   setBusy]    = useState(false);
  const [status, setStatus]  = useState<"idle" | "success" | "error">("idle");

  const validate = () => {
    const e: FormErrors = {};
    if (!data.name.trim())    e.name    = "Please add your name";
    if (!data.email.trim())   e.email   = "Please add your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "That email doesn't look right";
    if (!data.subject.trim()) e.subject = "Please add a subject";
    if (!data.message.trim()) e.message = "Please add a message";
    else if (data.message.trim().length < 10) e.message = "A little more detail, please — 10 characters minimum";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) setData(INIT);
    } catch {
      setStatus("error");
    } finally {
      setBusy(false);
    }
  };

  const change = (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = ev.target;
    setData((p) => ({ ...p, [name]: value }));
    if (errors[name as keyof FormErrors]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  /* Underline inputs — no boxes. Reads typeset rather than form-y. */
  const field = (err?: string) =>
    cn(
      "w-full bg-transparent border-0 border-b pb-2.5 pt-1 text-ink-900 dark:text-ink-50",
      "placeholder:text-ink-400 dark:placeholder:text-ink-600",
      "focus:outline-none focus:ring-0 transition-colors duration-300",
      err
        ? "border-red-500/70 focus:border-red-500"
        : "border-ink-300 dark:border-ink-700 focus:border-accent dark:focus:border-accent"
    );

  const labelCls = "block font-mono text-label uppercase text-ink-500 dark:text-ink-400 mb-2";

  const errorLine = (id: string, msg?: string) => (
    <AnimatePresence>
      {msg && (
        <motion.p
          id={id}
          role="alert"
          className="mt-2 text-xs text-red-600 dark:text-red-400"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 lg:py-section px-6 sm:px-8 lg:px-12 overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {/* Warm wash at the base of the page */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 110%, rgba(184,164,124,0.15) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-content mx-auto">
        {/* ══ Header ══ */}
        <div className="mb-12 sm:mb-16 lg:mb-24">
          <Reveal y={20}>
            <div className="mb-8"><Eyebrow>Contact</Eyebrow></div>
          </Reveal>
          <h2
            id="contact-heading"
            className="font-display text-display-sm sm:text-display lg:text-display-lg text-ink-950 dark:text-ink-50 max-w-4xl text-balance"
          >
            <Reveal y={68}>
              <span className="block">Let&apos;s build</span>
            </Reveal>
            <Reveal y={68} delay={0.09}>
              <span className="block italic text-ink-500 dark:text-ink-400">
                something good.
              </span>
            </Reveal>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-16">
          {/* ══ Left: details ══ */}
          <div className="lg:col-span-5">
            <Reveal y={24}>
              <p className="text-lg text-ink-600 dark:text-ink-300 leading-relaxed text-pretty mb-10 sm:mb-12 max-w-measure">
                I&apos;m open to frontend and full-stack roles, freelance builds and
                the occasional interesting problem. Tell me what you&apos;re
                working on and I&apos;ll reply within a day or two.
              </p>
            </Reveal>

            {/* Detail rows */}
            <div className="mb-10 sm:mb-12">
              {details.map((d, i) => (
                <motion.div
                  key={d.label}
                  className="border-t border-ink-200/80 dark:border-ink-800/80 py-5 first:border-t-0 first:pt-0"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className={labelCls}>{d.label}</span>
                  {d.href ? (
                    <a
                      href={d.href}
                      className="link-sweep inline-flex items-center gap-1.5 text-ink-900 dark:text-ink-50 font-medium"
                    >
                      {d.value}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-ink-900 dark:text-ink-50 font-medium">{d.value}</span>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Socials */}
            <Reveal y={20}>
              <div>
                <span className={labelCls}>Elsewhere</span>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {socialLinks.slice(0, 4).map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-sweep inline-flex items-center gap-2 text-sm text-ink-600 dark:text-ink-300 hover:text-ink-950 dark:hover:text-ink-50 transition-colors"
                    >
                      <s.icon className="w-3.5 h-3.5" aria-hidden="true" />
                      {s.name}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* ══ Right: form ══ */}
          <motion.div
            className="lg:col-span-6 lg:col-start-7"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Status banners */}
            <AnimatePresence mode="wait">
              {status === "success" && (
                <motion.div
                  key="ok"
                  className="mb-8 flex items-start gap-3 panel rounded-2xl p-5"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  role="status"
                >
                  <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent/20 flex-shrink-0">
                    <Check className="w-3 h-3 text-accent-deep dark:text-accent" aria-hidden="true" />
                  </span>
                  <p className="text-sm text-ink-700 dark:text-ink-200">
                    Message sent — thanks for reaching out. I&apos;ll be in touch shortly.
                  </p>
                </motion.div>
              )}
              {status === "error" && (
                <motion.div
                  key="err"
                  className="mb-8 flex items-start gap-3 rounded-2xl p-5 border border-red-300/60 dark:border-red-800/60 bg-red-50/70 dark:bg-red-950/25"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  role="alert"
                >
                  <AlertCircle className="mt-0.5 w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" aria-hidden="true" />
                  <p className="text-sm text-red-700 dark:text-red-300">
                    That didn&apos;t send. Please try again, or email me directly at {siteConfig.email}.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={submit} noValidate className="space-y-9">
              <div className="grid sm:grid-cols-2 gap-9">
                <div>
                  <label htmlFor="name" className={labelCls}>Name</label>
                  <input
                    id="name" name="name" type="text" value={data.name} onChange={change}
                    placeholder="Your name" disabled={busy}
                    className={field(errors.name)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errorLine("name-error", errors.name)}
                </div>

                <div>
                  <label htmlFor="email" className={labelCls}>Email</label>
                  <input
                    id="email" name="email" type="email" value={data.email} onChange={change}
                    placeholder="you@company.com" disabled={busy}
                    className={field(errors.email)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errorLine("email-error", errors.email)}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className={labelCls}>Subject</label>
                <input
                  id="subject" name="subject" type="text" value={data.subject} onChange={change}
                  placeholder="What's this about?" disabled={busy}
                  className={field(errors.subject)}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                />
                {errorLine("subject-error", errors.subject)}
              </div>

              <div>
                <label htmlFor="message" className={labelCls}>Message</label>
                <textarea
                  id="message" name="message" rows={5} value={data.message} onChange={change}
                  placeholder="Tell me about the project, the team, the timeline…"
                  disabled={busy}
                  className={cn(field(errors.message), "resize-y min-h-[132px]")}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errorLine("message-error", errors.message)}
              </div>

              <motion.button
                type="submit"
                disabled={busy}
                className="btn-ink group inline-flex items-center gap-2.5 h-12 pl-6 pr-5 rounded-full text-sm font-medium disabled:opacity-55 disabled:cursor-not-allowed"
                whileHover={busy ? undefined : { y: -2 }}
                whileTap={busy ? undefined : { y: 0, scale: 0.985 }}
                transition={{ type: "spring", stiffness: 400, damping: 26 }}
              >
                {busy ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Sending
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Send message
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
