export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  features: string[];
  responsibilities: string[];
  challenges: string;
  solutions: string;
  tag: string;
  mockUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  projects: string[];
  responsibilities: string[];
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  verificationUrl?: string;
  id: string;
}

export interface TechSkill {
  name: string;
  level: number; // 0-100 for visual bars
  iconName?: string;
}

export interface SkillCategory {
  category: string;
  skills: TechSkill[];
}
