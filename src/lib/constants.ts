import type { SectionId } from "@/types";

export const SITE_CONFIG = {
  title: "Rubi Choudhary | Frontend Developer (React.js, Next.js, TypeScript)",
  description:
    "Frontend Developer in Bengaluru with 3 years of professional experience building responsive web applications and websites using React.js, Next.js, JavaScript, TypeScript, REST APIs, and WordPress.",
  siteUrl: "https://rubichoudhary.github.io/Portfolio/",
  copyrightYear: new Date().getFullYear(),
} as const;

export const SECTION_IDS: SectionId[] = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "quality",
  "education",
  "contact",
];

export const THEME_STORAGE_KEY = "rubi-portfolio-theme";
