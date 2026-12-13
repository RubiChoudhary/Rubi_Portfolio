import type { PersonalProfile } from "@/types";

export const PERSONAL_PROFILE: PersonalProfile = {
  name: "Rubi Choudhary",
  shortName: "RC",
  role: "Frontend Developer",
  greeting: "Hello, I'm",
  headlinePrefix: "Building Modern, Responsive & User-Focused",
  headlineHighlight: "Web Experiences",
  headlineSuffix: ".",
  description:
    "I have 3 years of professional experience developing responsive websites and web applications using React.js, Next.js, JavaScript and WordPress.",
  secondaryDescription:
    "I focus on building reusable frontend components, integrating REST APIs, developing responsive interfaces and transforming design requirements into functional digital experiences.",
  resumeUrl: "/resume/Rubi-Choudhary-Resume.pdf",
  resumeFileName: "Rubi-Choudhary-Resume.pdf",
  email: "rubichaudhary2000@gmail.com",
  phone: "9778741330",
  phoneHref: "tel:+919778741330",
  location: "Bengaluru, Karnataka, India",
  availability: "Open to Frontend, React.js & Next.js Developer roles",
  portraitPlaceholder: {
    initials: "RC",
    label: "Profile Portrait",
    helperText: "Replace imageSrc in data/personal.ts with /images/profile-img.webp",
    imageSrc: "/images/profile-img.webp",
  },
  stats: [
    {
      id: "experience",
      value: "3 Years",
      label: "Frontend Experience",
      icon: "briefcase",
    },
    {
      id: "stack",
      value: "React & Next.js",
      label: "Core UI & API Integration",
      icon: "code",
    },
    {
      id: "location",
      value: "Bengaluru, India",
      label: "Open to Frontend Roles",
      icon: "layers",
    },
  ],
  socialLinks: [
    {
      name: "GitHub",
      href: "https://github.com/RubiChoudhary",
      label: "Visit Rubi Choudhary's GitHub profile",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/rubi-choudhary/",
      label: "Visit Rubi Choudhary's LinkedIn profile",
    },
    {
      name: "Email",
      href: "mailto:rubichaudhary2000@gmail.com",
      label: "Send an email to Rubi Choudhary",
    },
  ],
  about: {
    badge: "About Me",
    title: "Crafting Thoughtful Interfaces With Clean Engineering",
    subtitle:
      "Frontend Developer focused on reusable UI components, REST API integration, and responsive web applications.",
    paragraphs: [
      "I am a Frontend Developer with 3 years of professional experience developing responsive websites and web applications.",
      "My experience includes working with React.js, Next.js, JavaScript, TypeScript, HTML5, CSS3, Tailwind CSS, Bootstrap and WordPress.",
      "I have worked on reusable UI components, REST API integrations, dynamic data rendering, responsive layouts, website customization and frontend troubleshooting.",
      "I enjoy transforming designs and requirements into maintainable, functional and user-friendly digital experiences.",
    ],
    strengths: [
      {
        title: "Component-Based Development",
        description:
          "Structuring modular React functional components using props, state, and clear separation of presentation and data.",
        icon: "blocks",
      },
      {
        title: "Responsive Web Development",
        description:
          "Creating mobile-first, cross-browser layouts with CSS Grid, Flexbox, Tailwind CSS, and Bootstrap.",
        icon: "monitor",
      },
      {
        title: "API Integration",
        description:
          "Integrating REST APIs via Fetch API, handling JSON responses, and rendering dynamic data with loading and error states.",
        icon: "plug",
      },
      {
        title: "React.js and Next.js Development",
        description:
          "Building structured application routes, interactive forms, conditional rendering, and clean TypeScript interfaces.",
        icon: "code",
      },
      {
        title: "WordPress and WooCommerce",
        description:
          "Developing and customizing responsive WordPress themes, templates, plugins, and WooCommerce storefronts.",
        icon: "globe",
      },
      {
        title: "Frontend Troubleshooting",
        description:
          "Debugging layout issues, browser compatibility quirks, and API response edge cases across production websites.",
        icon: "wrench",
      },
    ],
    quickFacts: [
      { label: "Experience", value: "3 Years" },
      { label: "Primary Stack", value: "React.js, Next.js, TypeScript" },
      { label: "CMS Experience", value: "WordPress & WooCommerce" },
      { label: "Location", value: "Bengaluru, Karnataka, India" },
    ],
  },
};
