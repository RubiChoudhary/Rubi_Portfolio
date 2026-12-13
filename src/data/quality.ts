import type { EngineeringPractice } from "@/types";

export const ENGINEERING_PRACTICES: EngineeringPractice[] = [
  {
    id: "reusable-components",
    title: "Reusable React Components",
    description:
      "Designing modular functional components with typed props and clear UI boundaries so cards, badges, forms, and layouts stay consistent across pages.",
    exampleRef: "Applied in Skill Bloom & GoAddu",
    icon: "blocks",
  },
  {
    id: "responsive-layouts",
    title: "Responsive Layouts",
    description:
      "Building mobile-first grids and navigation using Flexbox, CSS Grid, Tailwind CSS, and Bootstrap so pages adapt cleanly across desktop, tablet, and mobile viewports.",
    exampleRef: "Applied across all web applications & websites",
    icon: "monitor",
  },
  {
    id: "rest-api-integration",
    title: "REST API Integration",
    description:
      "Fetching backend endpoints with Fetch API, parsing JSON payloads, and handling conditional loading and fallback states cleanly inside React hooks.",
    exampleRef: "Applied in GoAddu & client platforms",
    icon: "plug",
  },
  {
    id: "dynamic-data-rendering",
    title: "Dynamic Data Rendering",
    description:
      "Binding structured datasets and API responses to UI components with predictable list rendering, filtering, and form state management.",
    exampleRef: "Applied in Skill Bloom & GoAddu",
    icon: "refresh",
  },
  {
    id: "component-architecture",
    title: "Component-Based Architecture",
    description:
      "Separating feature sections, shared UI primitives, TypeScript types, and data modules for cleaner maintenance and easier onboarding.",
    exampleRef: "Applied in Next.js App Router projects",
    icon: "layers",
  },
  {
    id: "git-collaboration",
    title: "Git-Based Collaboration",
    description:
      "Managing feature branches, incremental commits, and repository workflows on GitHub while collaborating with designers and backend developers.",
    exampleRef: "Daily workflow at Nextwebi IT Solutions",
    icon: "git",
  },
  {
    id: "frontend-debugging",
    title: "Frontend Debugging",
    description:
      "Tracing DOM layout regressions, state synchronization bugs, and API payload mismatches using Chrome DevTools and structured component inspection.",
    exampleRef: "Production support & feature delivery",
    icon: "bug",
  },
  {
    id: "cross-browser",
    title: "Cross-Browser Compatibility",
    description:
      "Verifying layout rendering, interactive forms, and CSS behavior across major desktop and mobile browsers to prevent visual breakage.",
    exampleRef: "Applied across React & WordPress builds",
    icon: "globe",
  },
  {
    id: "website-maintenance",
    title: "Website Maintenance",
    description:
      "Keeping production WordPress, WooCommerce, and frontend websites updated with safe template edits, plugin maintenance, and content updates.",
    exampleRef: "2+ years at Nexpro Solution",
    icon: "wrench",
  },
  {
    id: "performance-basics",
    title: "Basic Performance Optimization",
    description:
      "Improving page usability through semantic HTML, optimized image formats, clean CSS delivery, and avoiding unnecessary render work.",
    exampleRef: "Applied across portfolio & production builds",
    icon: "gauge",
  },
];
