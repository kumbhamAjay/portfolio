"use client";

import Link from "next/link";
import { Code, Heart, Mail } from "lucide-react";
import { socialLinks, siteConfig } from "@/lib/data";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const EmailIcon = socialLinks.find((s) => s.name === "Email")?.icon ?? Mail;

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="#home" className="text-xl font-bold text-gray-900 dark:text-white mb-4 block">
              {siteConfig.name}
            </Link>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mb-6 leading-relaxed">
              Frontend Developer passionate about building accessible, performant, and beautiful web experiences.
              Always learning, always building.
            </p>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200"
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {["Home", "About", "Skills", "Experience", "Projects", "Contact"].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Connect</h4>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <a
              href="mailto:your.email@example.com"
              className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium"
            >
              <EmailIcon className="w-4 h-4" aria-hidden="true" />
              Say Hello
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              © {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-2">
              Built with
              <Code className="w-4 h-4" aria-hidden="true" />
              Next.js,
              <Heart className="w-4 h-4 text-red-500" aria-hidden="true" />
              and TypeScript
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
