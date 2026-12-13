import type { SkillCategory } from "@/types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description:
      "Core web markup, styling, and responsive layout foundations for modern browsers.",
    icon: "layout",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript ES6+" },
      { name: "TypeScript" },
      { name: "Responsive Web Design" },
      { name: "Flexbox" },
      { name: "CSS Grid" },
    ],
  },
  {
    id: "frameworks-libraries",
    title: "Frameworks & Libraries",
    description:
      "Modern React-based frameworks and utility-first styling systems for scalable UIs.",
    icon: "layers",
    skills: [
      { name: "React.js" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
    ],
  },
  {
    id: "react-concepts",
    title: "React Concepts",
    description:
      "Practical component architecture, data flow, and interactive UI state handling.",
    icon: "cpu",
    skills: [
      { name: "Functional Components" },
      { name: "JSX" },
      { name: "Props" },
      { name: "State" },
      { name: "useState" },
      { name: "useEffect" },
    ],
  },
  {
    id: "api-integration",
    title: "API Integration",
    description:
      "Connecting frontend interfaces with backend services and handling structured data.",
    icon: "plug",
    skills: [
      { name: "REST APIs" },
      { name: "Fetch API" },
      { name: "JSON" },
      { name: "Dynamic Data Rendering" },
      { name: "API Response Handling" },
    ],
  },
  {
    id: "cms",
    title: "CMS",
    description:
      "Building, customizing, and maintaining content-driven business websites and stores.",
    icon: "globe",
    skills: [
      { name: "WordPress" },
      { name: "WooCommerce" },
      { name: "Theme Customization" },
      { name: "Template Customization" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description:
      "Daily development, version control, and deployment workflow tools.",
    icon: "wrench",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Vercel" },
    ],
  },
  {
    id: "additional-knowledge",
    title: "Additional Knowledge",
    description:
      "Foundational database querying skills supporting frontend and CMS workflows.",
    icon: "database",
    skills: [{ name: "SQL Basics" }],
  },
];
