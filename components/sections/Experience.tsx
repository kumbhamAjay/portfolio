"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { experiences, education } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative py-16 sm:py-24 lg:py-section px-6 sm:px-8 lg:px-12"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-content mx-auto">
        {/* ══ Header ══ */}
        <div className="mb-12 sm:mb-16 lg:mb-24">
          <Reveal y={20}>
            <div className="mb-8"><Eyebrow>Experience</Eyebrow></div>
          </Reveal>
          <h2
            id="experience-heading"
            className="font-display text-display-sm sm:text-display text-ink-950 dark:text-ink-50 max-w-3xl text-balance"
          >
            <Reveal y={56}>
              <span className="block">Where I&apos;ve</span>
            </Reveal>
            <Reveal y={56} delay={0.09}>
              <span className="block italic text-ink-500 dark:text-ink-400">put in the work.</span>
            </Reveal>
          </h2>
        </div>

        {/* ══ Roles ══ */}
        <div>
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.id}
              className="group grid lg:grid-cols-12 gap-8 lg:gap-12 border-t border-ink-200/80 dark:border-ink-800/80 py-8 sm:py-12 lg:py-16 first:border-t-0 first:pt-0"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Meta column */}
              <div className="lg:col-span-4">
                <h3 className="font-display text-3xl lg:text-4xl text-ink-950 dark:text-ink-50 mb-3 leading-tight">
                  {exp.role}
                </h3>
                <p className="text-ink-700 dark:text-ink-200 font-medium mb-5">
                  {exp.company}
                </p>
                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-label uppercase text-ink-500 dark:text-ink-400">
                    <Calendar className="w-3.5 h-3.5 text-accent-dim dark:text-accent" aria-hidden="true" />
                    <time>{exp.period}</time>
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-label uppercase text-ink-500 dark:text-ink-400">
                    <MapPin className="w-3.5 h-3.5 text-accent-dim dark:text-accent" aria-hidden="true" />
                    Hyderabad, IN · Full-time
                  </span>
                </div>
              </div>

              {/* Detail column */}
              <div className="lg:col-span-8">
                <ul className="space-y-4 mb-8" role="list">
                  {exp.description.map((desc, di) => (
                    <motion.li
                      key={di}
                      className="flex gap-4 text-ink-600 dark:text-ink-300 leading-relaxed text-pretty"
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ duration: 0.55, delay: 0.15 + di * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span
                        className="mt-[0.6rem] h-1 w-1 rounded-full bg-accent/80 flex-shrink-0"
                        aria-hidden="true"
                      />
                      {desc}
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] uppercase tracking-[0.08em] px-3 py-1.5 rounded-full chip text-ink-600 dark:text-ink-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* ══ Education ══ */}
        <div className="mt-6 sm:mt-8 lg:mt-12">
          <div className="hairline mb-8 sm:mb-12" aria-hidden="true" />
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <Reveal y={20}>
                <span className="font-mono text-label uppercase text-ink-400 dark:text-ink-500">
                  Education
                </span>
              </Reveal>
            </div>
            <div className="lg:col-span-8 space-y-8">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="font-display text-2xl lg:text-3xl text-ink-950 dark:text-ink-50 mb-2 leading-tight">
                    {edu.degree}
                  </h3>
                  <p className="text-ink-700 dark:text-ink-200 mb-3">{edu.institution}</p>
                  <span className="inline-flex items-center gap-2 font-mono text-label uppercase text-ink-500 dark:text-ink-400">
                    <Calendar className="w-3.5 h-3.5 text-accent-dim dark:text-accent" aria-hidden="true" />
                    <time>{edu.period}</time>
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
