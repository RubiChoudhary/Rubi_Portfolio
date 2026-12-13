export type SectionId =
  | "home"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "quality"
  | "education"
  | "contact";

export interface NavItem {
  label: string;
  href: `#${SectionId}`;
  id: SectionId;
}

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "Email";
  href: string;
  label: string;
}

export interface HeroStat {
  id: string;
  value: string;
  label: string;
  icon: "briefcase" | "layers" | "code";
}

export interface PersonalProfile {
  name: string;
  shortName: string;
  role: string;
  greeting: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineSuffix: string;
  description: string;
  secondaryDescription: string;
  resumeUrl: string;
  resumeFileName: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  availability: string;
  portraitPlaceholder: {
    initials: string;
    label: string;
    helperText: string;
    imageSrc?: string;
  };
  stats: HeroStat[];
  socialLinks: SocialLink[];
  about: {
    badge: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    strengths: {
      title: string;
      description: string;
      icon: "blocks" | "monitor" | "plug" | "code" | "globe" | "wrench";
    }[];
    quickFacts: {
      label: string;
      value: string;
    }[];
  };
}

export interface SkillItem {
  name: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: "layout" | "layers" | "cpu" | "plug" | "globe" | "wrench" | "database";
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  employmentType: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  slug: string;
  id: string;
  title: string;
  category: string;
  description: string;
  contribution: string;
  thumbnail: string;
  thumbnailAlt: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  repoNote?: string;
  overview: string;
  problem: string;
  objective: string;
  implementedFunctionality: string[];
  challengesAndSolutions?: {
    challenge: string;
    solution: string;
  }[];
}

export interface ClientWorkItem {
  id: string;
  name: string;
  category: string;
  url: string;
  thumbnail: string;
  thumbnailAlt: string;
  note: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location?: string;
  duration: string;
  score?: string;
  badge?: string;
}

export interface EngineeringPractice {
  id: string;
  title: string;
  description: string;
  exampleRef: string;
  icon: "blocks" | "monitor" | "plug" | "refresh" | "layers" | "git" | "bug" | "globe" | "wrench" | "gauge";
}
