import type { PortfolioContent } from "./types";

export const en = {
  meta: {
    title: "Maria Camila Mesa Rojas · Frontend Engineer",
    description:
      "Frontend Engineer specializing in React and Next.js, now building full stack with Python and FastAPI: accessible interfaces, design systems and DDD architecture. Based in Colombia, open to remote work.",
  },
  ui: {
    skipToContent: "Skip to content",
    primaryNav: "Primary",
    menu: "Menu",
    darkMode: "Dark mode",
    opensInNewTab: "(opens in a new tab)",
    switchLanguage: "Language",
  },
  nav: {
    about: "About",
    experience: "Experience",
    skills: "Skills",
    projects: "Projects",
    contact: "Contact",
  },
  hero: {
    title: "Frontend Engineer · React & Next.js · Python/FastAPI",
    valueProposition:
      "I build accessible, maintainable React interfaces that scale with the product and the team.",
    location: "Floridablanca, Santander, Colombia",
    availability: "Open to remote work · US/EU timezones",
    viewExperience: "View experience",
    downloadCv: "Download CV",
    cvFormat: "PDF",
    contact: "Contact",
    photoAlt:
      "Maria Camila smiling, wearing round glasses and an olive sweatshirt with a duck print.",
  },
  about: {
    heading: "About",
    paragraphs: [
      "I'm a frontend engineer with more than five years building production React applications (React, React Native and Next.js) with TypeScript, including remote work for US companies. I'm self-taught: I've been learning through official documentation and hands-on projects since 2019.",
      "I've led Angular-to-React migrations, maintained component libraries and design systems, and applied domain-driven design (DDD) in Agile/Scrum teams. I care about testing and accessibility, and I'm now building full stack with Python and FastAPI.",
      "I speak Spanish (native) and English (B2), and I'm learning Catalan (A2).",
    ],
  },
  experience: {
    heading: "Experience",
    items: [
      {
        company: "Apptega",
        location: "Houston, TX (Remote)",
        role: "Frontend Developer (UI/UX)",
        start: "2025-08",
        end: "2026-08",
        highlights: [
          "Led the migration of major sections of the Partner Command Center module from Angular to React, improving performance and maintainability with a modular, DDD-based architecture.",
          "Maintained and evolved the internal component library, keeping the design system consistent with the defined themes and requirements.",
          "Built and maintained the automated test suite (unit tests with Jest, end-to-end tests with Karate) that validates every deployment to staging and production.",
        ],
      },
      {
        company: "Dasnuve",
        location: "Denver, CO (Remote)",
        role: "Frontend Web Developer",
        start: "2024-04",
        end: "2025-05",
        highlights: [
          "Built responsive, scalable features with React, Next.js and TypeScript, styled with Bootstrap and Sass from Figma designs and integrated through REST APIs and WebSockets.",
          "Applied DevOps practices (Docker containers and Kubernetes orchestration) to support continuous integration and deployment on AWS.",
        ],
      },
      {
        company: "Soltec Salud",
        location: "Cali, Colombia (Remote)",
        role: "Frontend Engineer",
        start: "2022-09",
        end: "2024-05",
        highlights: [
          "Main technical lead of the UI/UX renewal of the SIIS healthcare platform: drove frontend architecture decisions and modernized legacy jQuery/PHP interfaces with React.",
          "Worked with healthcare product stakeholders to turn clinical workflow requirements into intuitive interfaces.",
        ],
      },
      {
        company: "Linknovus",
        location: "Bucaramanga, Colombia (Remote)",
        role: "Frontend Engineer (Part-time)",
        start: "2021-04",
        end: "2024-12",
        highlights: [
          "Built cross-platform mobile apps with React Native and Expo, plus a single-page web app, for local clients.",
          "Implemented OCR reading of identity documents to auto-fill user data during onboarding, and integrated ACH bank-transfer payments into the mobile app.",
          "Added interactive maps with routes between locations using third-party React Native map libraries, before native solutions existed.",
        ],
      },
    ],
  },
  skills: {
    heading: "Skills",
    intro: "Tools and practices I use day to day.",
    groups: [
      {
        title: "Languages & Frameworks",
        items: ["JavaScript", "TypeScript", "React", "Next.js", "Angular", "React Native", "Expo", "Redux", "TanStack Query", "Zod"],
      },
      {
        title: "Backend & APIs",
        items: ["Python", "PHP", "FastAPI", "Pydantic v2", "SQLAlchemy 2", "PostgreSQL", "Alembic", "REST", "OpenAPI", "WebSockets"],
      },
      {
        title: "UI & Styling",
        items: ["Tailwind CSS", "Material UI", "Bootstrap", "Sass", "styled-components", "Storybook", "HTML5", "CSS3", "Figma"],
      },
      {
        title: "Testing & Quality",
        items: ["Jest", "Vitest", "React Testing Library", "MSW", "Karate", "pytest", "ESLint", "ruff", "mypy (strict)"],
      },
      {
        title: "Accessibility",
        items: ["WCAG", "ARIA live regions", "Focus management", "Semantic HTML", "axe", "NVDA"],
      },
      {
        title: "Architecture & DevOps",
        items: ["DDD", "Design systems", "AWS", "Docker", "Kubernetes", "GitHub Actions CI/CD", "Vite", "Git", "OCR"],
      },
    ],
  },
  projects: {
    heading: "Projects",
    intro: "Things I've built and the technologies behind them.",
    techLabel: "Technologies",
    codeLabel: "Code",
    demoLabel: "Live demo",
    items: [
      {
        title: "ClinicFlow",
        description:
          "Medical appointment scheduling: a FastAPI + DDD backend on PostgreSQL that blocks double bookings, and an accessible React frontend.",
        tech: ["FastAPI", "PostgreSQL", "DDD", "React", "TypeScript", "TanStack Query"],
        repo: "https://github.com/Verlap/ClinicFlow",
        demo: "https://clinic-flow-seven-jade.vercel.app",
        image: {
          src: "/images/projects/clinicflow.png",
          alt: "ClinicFlow appointments screen with filters by status, provider and date range.",
        },
      },
      {
        title: "Clima",
        description:
          "Weather for any city using the Open-Meteo API: current conditions, the next hours, 7 days and air quality, over a CSS-animated background that changes with the sky.",
        tech: ["React", "TypeScript", "Vite", "Storybook", "Open-Meteo API", "CSS animations"],
        repo: "https://github.com/Verlap/wheather-app",
        demo: "https://wheater-app-gold.vercel.app",
        image: {
          src: "/images/projects/clima.png",
          alt: "Weather app showing clear skies in Tokyo at 13°, with the next 7 days, the next hours, the sun's arc and air quality.",
        },
      },
      // TODO: replace this placeholder with a real project (keep es.ts in sync).
      {
        title: "Project three",
        description:
          "Placeholder: a real-time dashboard fed by WebSockets and deployed on AWS.",
        tech: ["Next.js", "WebSockets", "Docker", "AWS"],
      },
    ],
  },
  contact: {
    heading: "Contact",
    intro:
      "I'm open to remote frontend roles and collaborations. The best way to reach me is by email.",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },
  footer: {
    rights: "All rights reserved.",
  },
  languageName: "English",
} satisfies PortfolioContent;
