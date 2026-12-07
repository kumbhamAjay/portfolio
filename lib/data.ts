import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  Globe,
  Briefcase,
  GraduationCap,
  Calendar,
  Code,
  Heart,
  Sun,
  Moon,
  Menu,
  X,
  Mail as MailIcon,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  MessageSquare,
} from "lucide-react";
import type { Project } from "@/types";

export const siteConfig = {
  name: "Kumbham Ajay",
  title: "Software Engineer – Frontend & Node.js",
  description:
    "Building scalable, high-performance web applications with React.js, Next.js, and TypeScript, plus Node.js and PostgreSQL on the backend — with a deep focus on accessibility, performance, and clean architecture.",
  email: "kumbhamajay340@gmail.com",
  location: "Hyderabad, Telangana, India",
  ogImage: "/images/og-image.jpg",
  socialLinks: {
    github:   "https://github.com/kumbhamAjay",
    linkedin: "https://www.linkedin.com/in/ajay-kumbham-14956a199",
    twitter:  "https://twitter.com/kumbhamajay",
    website:  "https://kumbhamajay.dev",
  },
};

export const socialLinks = [
  {
    name: "GitHub",
    url: siteConfig.socialLinks.github,
    icon: Github,
    ariaLabel: "View my GitHub profile",
  },
  {
    name: "LinkedIn",
    url: siteConfig.socialLinks.linkedin,
    icon: Linkedin,
    ariaLabel: "Connect on LinkedIn",
  },
  {
    name: "Twitter",
    url: siteConfig.socialLinks.twitter,
    icon: Twitter,
    ariaLabel: "Follow me on Twitter",
  },
  {
    name: "Email",
    url: `mailto:${siteConfig.email}`,
    icon: Mail,
    ariaLabel: "Send me an email",
  },
  {
    name: "Portfolio",
    url: siteConfig.socialLinks.website,
    icon: Globe,
    ariaLabel: "Visit my portfolio",
  },
];

export const navItems = [
  { label: "Home",       href: "#home" },
  { label: "About",      href: "#about" },
  { label: "Skills",     href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects",   href: "#projects" },
  { label: "Contact",    href: "#contact" },
];

// ── Skills (from resume) ──────────────────────────────────────
export const skills = [
  // Frontend
  { name: "React 19",           category: "frontend" as const, proficiency: 95 },
  { name: "Next.js 16 (App Router, SSR/SSG)", category: "frontend" as const, proficiency: 90 },
  { name: "TypeScript",         category: "frontend" as const, proficiency: 90 },
  { name: "JavaScript (ES6+)", category: "frontend" as const, proficiency: 95 },
  { name: "HTML5 / CSS3",      category: "frontend" as const, proficiency: 95 },
  { name: "SCSS",               category: "frontend" as const, proficiency: 80 },
  { name: "Tailwind CSS",       category: "frontend" as const, proficiency: 95 },

  // Backend / APIs & State
  { name: "REST APIs",            category: "backend" as const, proficiency: 90 },
  { name: "GraphQL",              category: "backend" as const, proficiency: 85 },
  { name: "Apollo Client",        category: "backend" as const, proficiency: 82 },
  { name: "Redux Toolkit",        category: "backend" as const, proficiency: 85 },
  { name: "Context API",          category: "backend" as const, proficiency: 90 },
  { name: "Node.js",              category: "backend" as const, proficiency: 70 },
  { name: "PostgreSQL",           category: "backend" as const, proficiency: 65 },

  // Testing & Tools
  { name: "Jest",                    category: "tools" as const, proficiency: 85 },
  { name: "React Testing Library",   category: "tools" as const, proficiency: 85 },
  { name: "Git / CI-CD",            category: "tools" as const, proficiency: 88 },
  { name: "Vite",                    category: "tools" as const, proficiency: 80 },
  { name: "ESLint / SonarQube",     category: "tools" as const, proficiency: 80 },
  { name: "Storybook",               category: "tools" as const, proficiency: 70 },

  // Design / UI Libraries
  { name: "Chakra UI",        category: "design" as const, proficiency: 80 },
  { name: "Styled Components", category: "design" as const, proficiency: 75 },
  { name: "shadcn/ui",        category: "design" as const, proficiency: 75 },
  { name: "Figma",            category: "design" as const, proficiency: 70 },

  // AI & Modern Workflow
  { name: "AI Coding Agents (Claude Code, Copilot, Cursor)", category: "other" as const, proficiency: 85 },
  { name: "Prompt Engineering",                category: "other" as const, proficiency: 80 },
  { name: "LLM API Integration (Claude, OpenAI)", category: "other" as const, proficiency: 70 },
  { name: "Vercel AI SDK / Streaming UI",      category: "other" as const, proficiency: 65 },
  { name: "MCP (Model Context Protocol)",      category: "other" as const, proficiency: 60 },
];

// ── Projects ──────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "1",
    title: "B2B eCommerce Platform",
    description:
      "Scalable B2B eCommerce platform with product catalog, cart, quotation, and order management. Achieved Lighthouse scores above 90 via code splitting, lazy loading, and image optimisation.",
    shortDescription:
      "Enterprise B2B storefront with Next.js, TypeScript & 30+ reusable UI components",
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Context API", "REST APIs"],
    featured: true,
    category: "fullstack" as const,
  },
  {
    id: "2",
    title: "Business Travel Platform",
    description:
      "Large-scale enterprise travel management platform serving global business users. Integrated GraphQL via Apollo Client, reducing over-fetching by ~32%. Maintained 87%+ test coverage.",
    shortDescription:
      "Enterprise travel management UI with GraphQL, React.js & WCAG AA accessibility",
    technologies: ["React.js", "TypeScript", "GraphQL", "Apollo Client", "Jest", "React Testing Library"],
    featured: true,
    category: "web" as const,
  },
  {
    id: "3",
    title: "Component Design System",
    description:
      "Reusable library of 30+ responsive UI components built with Tailwind CSS, ensuring design consistency, accessibility (WCAG 2.0), and faster feature delivery across multiple enterprise modules.",
    shortDescription: "30+ accessible, reusable UI components documented with Storybook",
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "Storybook", "ESLint"],
    featured: false,
    category: "web" as const,
  },
  {
    id: "4",
    title: "Portfolio — This Site",
    description:
      "Modern, responsive developer portfolio with dark mode, glassmorphism design, Framer Motion animations, and a contact API endpoint.",
    shortDescription: "Portfolio template with Next.js 16, React 19, Framer Motion & glassmorphism UI",
    technologies: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    githubUrl: "https://github.com/kumbhamAjay/portfolio",
    featured: true,
    category: "web" as const,
  },
];

// ── Experience ────────────────────────────────────────────────
export const experiences = [
  {
    id: "1",
    role: "Frontend Developer",
    company: "Enspirit Technology Services · B2B eCommerce Platform",
    period: "November 2025 – Present",
    description: [
      "Developed and maintained a scalable B2B eCommerce platform with Next.js, React.js, TypeScript, Tailwind CSS and Context API, covering product catalog, cart, quotation and order management.",
      "Optimised performance through code splitting, lazy loading, image and bundle optimisation, achieving Lighthouse scores above 90 and improved Core Web Vitals.",
      "Built a reusable library of 30+ responsive, WCAG-accessible UI components for faster feature delivery across modules.",
      "Integrated REST APIs for auth, catalog, pricing, inventory, orders and user management with robust error handling and loading states.",
      "Improved SEO with SSR, metadata optimisation, semantic HTML and structured routing.",
      "Collaborated with UI/UX, BAs, backend and QA teams through sprint planning, code reviews and cross-functional delivery.",
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Context API", "REST APIs"],
    type: "full-time" as const,
  },
  {
    id: "2",
    role: "Frontend Developer",
    company: "Enspirit Technology Services · Business Travel Platform",
    period: "February 2025 – November 2025",
    description: [
      "Built a responsive, accessible React.js + TypeScript UI for a large-scale enterprise travel platform serving global business users.",
      "Integrated GraphQL via Apollo Client, reducing over-fetching by ~32% vs. the prior REST implementation and speeding up key booking flows.",
      "Maintained 87%+ unit and integration test coverage with Jest and React Testing Library, cutting QA-reported regressions by ~28%.",
      "Led the WCAG 2.0 AA accessibility initiative and mentored 2 junior developers on TypeScript and component architecture.",
    ],
    technologies: ["React.js", "TypeScript", "GraphQL", "Apollo Client", "Jest", "React Testing Library"],
    type: "full-time" as const,
  },
];

// ── Education ─────────────────────────────────────────────────
export const education = [
  {
    id: "1",
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Sreenidhi Institute of Science and Technology, Hyderabad",
    period: "2019 – 2023",
    description:
      "Computer Science & Engineering — focused on software development, data structures, algorithms, and web technologies.",
  },
];

// ── Stats ─────────────────────────────────────────────────────
export const stats = [
  { value: "1.5+", label: "Years Experience" },
  { value: "2",    label: "Enterprise Projects" },
  { value: "30+",  label: "UI Components Built" },
];

// ── Icon map ──────────────────────────────────────────────────
export const icons = {
  Briefcase,
  GraduationCap,
  Calendar,
  Code,
  Heart,
  Sun,
  Moon,
  Menu,
  X,
  Mail: MailIcon,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Github,
  Linkedin,
  Twitter,
  Globe,
} as const;

export type IconName = keyof typeof icons;
