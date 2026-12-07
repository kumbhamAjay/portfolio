export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  technologies: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: "web" | "mobile" | "fullstack" | "other";
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools" | "design" | "other";
  proficiency: number;
  icon?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  ariaLabel: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  technologies: string[];
  type: "full-time" | "internship" | "freelance" | "contract";
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description?: string;
}
