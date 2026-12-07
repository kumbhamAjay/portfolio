"use client";

import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { projects, siteConfig } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

/* Full-width catalogue rows. The 01/02/03 index is legitimate here —
   it numbers a work catalogue, which is real information, not decor. */
function ProjectRow({ project, index }: { project: (typeof projects)[0]; index: number }) {
  return (
    <motion.article
      className="group relative border-t border-ink-200/80 dark:border-ink-800/80 py-8 sm:py-12 lg:py-14"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Hover wash — warm, bleeds past the row edges */}
      <span
        className="absolute -inset-x-6 inset-y-0 -z-10 rounded-2xl bg-accent/0 transition-colors duration-700 ease-out-expo group-hover:bg-accent/[0.055]"
        aria-hidden="true"
      />
      {/* Champagne rule that draws across the top border on hover */}
      <span
        className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-accent via-accent/60 to-transparent transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        {/* Index */}
        <div className="lg:col-span-1">
          <span className="font-mono text-label uppercase text-ink-400 dark:text-ink-600 tnum">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Title + meta */}
        <div className="lg:col-span-5">
          <div className="flex items-start gap-3 mb-3">
            <h3 className="font-display text-3xl lg:text-[2.5rem] lg:leading-[1.06] text-ink-950 dark:text-ink-50 transition-transform duration-700 ease-out-expo group-hover:translate-x-1.5">
              {project.title}
            </h3>
            {project.featured && (
              <span
                className="mt-3 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0"
                title="Featured project"
                aria-label="Featured project"
              />
            )}
          </div>
          <span className="font-mono text-label uppercase text-ink-500 dark:text-ink-400">
            {project.category}
          </span>
        </div>

        {/* Description + tech + links */}
        <div className="lg:col-span-6">
          <p className="text-ink-600 dark:text-ink-300 leading-relaxed text-pretty mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-7">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] uppercase tracking-[0.08em] px-3 py-1.5 rounded-full chip text-ink-600 dark:text-ink-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-sweep inline-flex items-center gap-1.5 text-sm font-medium text-ink-900 dark:text-ink-100"
                aria-label={`${project.title} — live demo`}
              >
                Live site
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-sweep inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 dark:text-ink-400"
                aria-label={`${project.title} — source code`}
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                Source
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  /* Featured first, then the rest — one continuous catalogue */
  const ordered = [...projects].sort(
    (a, b) => Number(b.featured) - Number(a.featured)
  );

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 lg:py-section px-6 sm:px-8 lg:px-12 bg-ink-100/45 dark:bg-ink-900/40"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-content mx-auto">
        {/* ══ Header ══ */}
        <div className="mb-12 sm:mb-16 lg:mb-24 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <Reveal y={20}>
              <div className="mb-8"><Eyebrow>Selected work</Eyebrow></div>
            </Reveal>
            <h2
              id="projects-heading"
              className="font-display text-display-sm sm:text-display text-ink-950 dark:text-ink-50 text-balance"
            >
              <Reveal y={56}>
                <span className="block">Things I&apos;ve</span>
              </Reveal>
              <Reveal y={56} delay={0.09}>
                <span className="block italic text-ink-500 dark:text-ink-400">shipped.</span>
              </Reveal>
            </h2>
          </div>

          <Reveal y={20} delay={0.2}>
            <p className="max-w-xs text-sm text-ink-500 dark:text-ink-400 leading-relaxed lg:text-right">
              A dot marks the projects I&apos;m most proud of.
            </p>
          </Reveal>
        </div>

        {/* ══ Catalogue ══ */}
        <div>
          {ordered.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
          <div className="border-t border-ink-200/80 dark:border-ink-800/80" aria-hidden="true" />
        </div>

        {/* ══ CTA ══ */}
        <motion.div
          className="mt-12 sm:mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.a
            href={siteConfig.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ink group inline-flex items-center gap-2.5 h-12 pl-6 pr-5 rounded-full text-sm font-medium"
            whileHover={{ y: -2 }}
            whileTap={{ y: 0, scale: 0.985 }}
            transition={{ type: "spring", stiffness: 400, damping: 26 }}
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            More on GitHub
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
