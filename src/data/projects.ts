import type { ClientWorkItem, ProjectItem } from "@/types";

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    slug: "skill-bloom",
    id: "project-skill-bloom",
    title: "Skill Bloom",
    category: "Learning Platform",
    description:
      "A learning platform project focused on responsive learning interfaces, structured course pages and reusable frontend components.",
    contribution:
      "Built responsive learning views, structured curriculum and lesson navigation pages, and reusable React and TypeScript UI components.",
    thumbnail: "/images/projects/skill-bloom.png",
    thumbnailAlt: "Skill Bloom learning platform dashboard screenshot",
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/RubiChoudhary",
    overview:
      "Skill Bloom is a structured data analytics and Power BI learning platform built with Next.js, React, TypeScript, and Tailwind CSS. It organizes self-paced lessons, practice areas, and project modules into a clean, navigable web application.",
    problem:
      "Self-paced learners often struggle with scattered tutorials and inconsistent navigation when moving between foundational topics, structured stages, and practice exercises.",
    objective:
      "Create a responsive, structured learning interface with clear navigation, consistent lesson cards, and reusable frontend components that scale cleanly across topics.",
    implementedFunctionality: [
      "Structured sidebar and top-bar navigation separating Dashboard, Learning Library, Practice Zone, Interview Prep, and Portfolio Projects.",
      "Responsive dashboard cards presenting lesson stages, topic summaries, and progress views.",
      "Reusable TypeScript React components styled with Tailwind CSS for consistent spacing and visual hierarchy.",
      "Deployed production web build hosted on Vercel.",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Keeping multi-stage curriculum layouts readable across both wide desktop monitors and narrow mobile viewports.",
        solution:
          "Used responsive CSS Grid and Tailwind breakpoint utilities with reusable card components so stage cards reflow cleanly without horizontal overflow.",
      },
    ],
  },
  {
    slug: "goaddu",
    id: "project-goaddu",
    title: "GoAddu",
    category: "Travel Website",
    description:
      "A travel website project involving responsive frontend development, reusable components, API integration and dynamic content rendering.",
    contribution:
      "Developed responsive frontend pages, reusable React/Next.js UI components, REST API integration, and dynamic content rendering.",
    thumbnail: "/images/projects/goaddu.png",
    thumbnailAlt: "GoAddu travel website landing page screenshot",
    technologies: ["Next.js", "React.js", "JavaScript", "Tailwind CSS", "REST APIs"],
    repoNote: "Private project repository",
    overview:
      "GoAddu is a travel and destination website showcasing Southern Maldives experiences, curated holiday packages, and custom trip planning journeys.",
    problem:
      "Travelers exploring multi-island itineraries and packages need clear visual browsing, responsive pages on mobile devices, and dynamically rendered package details.",
    objective:
      "Deliver a responsive Next.js travel frontend with reusable section components and REST API-driven dynamic content rendering.",
    implementedFunctionality: [
      "Responsive landing hero and navigation connecting Home, Explore Southern Maldives, Packages, Plan A Trip, and Contact sections.",
      "Reusable React UI components built with Tailwind CSS for destination highlights and travel packages.",
      "REST API integration using Fetch API and JSON response handling for dynamic data rendering.",
      "Conditional rendering and form handling for trip inquiry flows.",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Binding dynamic API content reliably to travel package and destination components without breaking layout structure.",
        solution:
          "Structured defensive JSON response handling and modular card components so varied content lengths render cleanly across screen sizes.",
      },
    ],
  },
  {
    slug: "construction-website",
    id: "project-construction-website",
    title: "Construction Website",
    category: "Responsive Website",
    description:
      "A responsive construction website featuring service information, structured page sections and design-catalog content.",
    contribution:
      "Built the responsive multi-section layout, navigation bar, hero carousel, services grid, and interactive Bootstrap UI sections.",
    thumbnail: "/images/projects/construction-site.png",
    thumbnailAlt: "Construction Website (BUILDCON) responsive landing page screenshot",
    technologies: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
    githubUrl: "https://github.com/RubiChoudhary/Construction-site",
    overview:
      "A responsive construction and architectural services showcase website built using semantic HTML5, CSS3, Bootstrap, and JavaScript, hosted on GitHub Pages.",
    problem:
      "Construction and design businesses need a straightforward, mobile-friendly web presence that organizes services, portfolio showcases, and contact details clearly.",
    objective:
      "Build a clean, responsive multi-section website with Bootstrap grid layouts, clear navigation, and structured service/catalog presentation.",
    implementedFunctionality: [
      "Sticky responsive navigation bar linking Home, About, Services, Portfolio, Team, and Contact sections.",
      "Full-width hero carousel and structured Bootstrap grid cards for services and project catalog previews.",
      "Responsive layout adjustments for mobile and tablet viewports using CSS3 and Bootstrap utilities.",
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Maintaining balanced card alignment and carousel readability across mobile and desktop viewports.",
        solution:
          "Applied Bootstrap responsive grid breakpoints alongside custom CSS spacing rules to preserve alignment and contrast.",
      },
    ],
  },
];

export const CLIENT_WORK_ITEMS: ClientWorkItem[] = [
  {
    id: "client-bulk-liquid",
    name: "Bulk Liquid Solutions",
    category: "Industrial & Logistics Website",
    thumbnail: "/images/projects/bulk-liquid.png",
    thumbnailAlt: "Bulk Liquid Solutions website screenshot",
    note: "Corporate website featuring flexitank, container liner, and bulk packaging product pages.",
  },
  {
    id: "client-healthtone",
    name: "Health Tone Products",
    category: "Wellness & Product Website",
    thumbnail: "/images/projects/healthtone.png",
    thumbnailAlt: "Health Tone Products website screenshot",
    note: "Herbal wellness product website featuring product catalog pages, pack verification flow, FAQs, and blogs.",
  },
  {
    id: "client-xcruit-energy",
    name: "Xcruit Energy",
    category: "Energy Recruitment Portal",
    thumbnail: "/images/projects/xcruit-energy.png",
    thumbnailAlt: "Xcruit Energy web portal screenshot",
    note: "Energy-sector job portal featuring job listings, insights hub, and employer/candidate navigation.",
  },
  {
    id: "client-meridian-lawns",
    name: "Meridian by Lawns",
    category: "Hospitality & Venue Website",
    thumbnail: "/images/projects/meridian-lawns.png",
    thumbnailAlt: "Meridian By The Lawns website screenshot",
    note: "Hospitality and event venue website showcasing banquet halls, lawns, and booking inquiries.",
  },
  {
    id: "client-area83",
    name: "Area83",
    category: "Resort & Booking Website",
    thumbnail: "/images/projects/area83.png",
    thumbnailAlt: "Area 83 website screenshot",
    note: "Adventure resort website featuring activity packages, accommodation, and booking cart integration.",
  },
];
