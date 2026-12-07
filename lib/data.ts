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

export const siteConfig = {
  name: "Kumbham Ajay",
  title: "Software Engineer – Frontend",
  description:
    "Building scalable, high-performance web applications with React.js, Next.js, and TypeScript — with a deep focus on accessibility, performance, and clean architecture.",
  email: "kumbhamajay340@gmail.com",
  location: "Hyderabad, Telangana, India",
  ogImage: "/images/og-image.jpg",
  socialLinks: {
    github:   "https://github.com/kajay-ship-it",
    linkedin: "https://linkedin.com/in/kumbham-ajay",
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
  { name: "React.js",           category: "frontend" as const, proficiency: 95 },
  { name: "Next.js (SSR/SSG)", category: "frontend" as const, proficiency: 90 },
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
  { name: "Figma",            category: "design" as const, proficiency: 70 },
];

// ── Projects ──────────────────────────────────────────────────
export const projects = [
  {
    id: "1",
    title: "B2B eCommerce Platform",
    description:
      "Scalable B2B eCommerce platform with product catalog, cart, quotation, and order management. Achieved Lighthouse scores above 90 via code splitting, lazy loading, and image optimisation.",
    shortDescription:
      "Enterprise B2B storefront with Next.js, TypeScript & 30+ reusable UI components",
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Context API", "REST APIs"],
    image: "/images/projects/ecommerce.jpg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/kajay-ship-it",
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
    image: "/images/projects/task-manager.jpg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/kajay-ship-it",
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
    image: "/images/projects/weather.jpg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/kajay-ship-it",
    featured: false,
    category: "web" as const,
  },
  {
    id: "4",
    title: "Portfolio — This Site",
    description:
      "Modern, responsive developer portfolio with dark mode, glassmorphism design, Framer Motion animations, and a contact API endpoint.",
    shortDescription: "Portfolio template with Next.js 14, Framer Motion & glassmorphism UI",
    technologies: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    image: "/images/projects/portfolio.jpg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/kajay-ship-it/portfolio",
    featured: true,
    category: "web" as const,
  },
];

// ── Experience ────────────────────────────────────────────────
export const experiences = [
  {
    id: "1",
    role: "Frontend Developer",
    company: "Enspirit Technology Services Pvt. Ltd.",
    period: "February 2025 – Present",
    description: [
      "Built & maintained a scalable B2B eCommerce platform (Next.js, TypeScript, Tailwind CSS, Context API) with SSR/SSG for SEO and sub-100 ms TTFB targets.",
      "Optimised Core Web Vitals through code-splitting, lazy loading, image optimisation, and bundle analysis — Lighthouse scores above 90.",
      "Developed 30+ reusable UI components ensuring WCAG 2.0 AA compliance and cross-browser consistency.",
      "Integrated GraphQL via Apollo Client on the travel platform, cutting over-fetching by ~32% vs. REST.",
      "Maintained 87%+ unit & integration test coverage with Jest + React Testing Library, reducing regressions by ~28%.",
      "Led WCAG 2.0 AA accessibility initiative; mentored 2 junior developers on TypeScript and component architecture.",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "GraphQL", "Apollo Client", "Tailwind CSS", "Jest"],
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
