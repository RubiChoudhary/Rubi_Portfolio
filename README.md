# Rubi Choudhary — Developer Portfolio

A warm minimalist, creative developer portfolio built with **Next.js 16 (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Lucide React**, and centralized **CSS Design Tokens**.

## Key Features

- **Centralized Design System** (`src/app/globals.css`): Global color tokens, responsive `clamp()` typography, button system, card variants, spacing, shadows, and full light/dark theme support.
- **Data-Driven Content** (`src/data/`): Edit personal info, hero stats, skills, experience, projects, education, and navigation from typed TypeScript data modules.
- **Feature-Based Architecture** (`src/features/`): Cleanly separated sections (`hero`, `about`, `skills`, `experience`, `projects`, `education`, `contact`) backed by reusable UI primitives (`src/components/ui` and `src/components/common`).
- **Dark Mode & Accessibility**: Persisted light/dark toggle, active section navigation highlighting, semantic HTML headings, and `prefers-reduced-motion` support.

## Customizing Content & Assets

1. **Profile Photo**: Place your portrait image in `public/images/profile/` (e.g., `portrait.jpg`) and set `portraitPlaceholder.imageSrc` in `src/data/personal.ts` to `"/images/profile/portrait.jpg"`.
2. **Resume PDF**: Replace `public/resume/Rubi-Choudhary-Resume.pdf` with your actual resume file.
3. **Portfolio Content**: Update `src/data/personal.ts`, `src/data/skills.ts`, `src/data/experience.ts`, `src/data/projects.ts`, and `src/data/education.ts`.

## Development

```bash
npm run dev
npm run typecheck
npm run build
```
