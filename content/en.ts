import type { PortfolioContent } from "./types";

export const en = {
  meta: {
    title: "Maria Camila Mesa Rojas · Software Engineer",
    description:
      "Software Engineer focused on frontend with React, React Native and TypeScript: accessible, tested interfaces that stay easy to maintain. Based in Colombia, open to remote work.",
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
    title: "Software Engineer · Frontend with React, React Native & TypeScript",
    valueProposition:
      "I build React interfaces that stay accessible, tested and easy to maintain as the product grows.",
    support:
      "5+ years in production apps for healthcare, compliance and property management, including remote work for US companies.",
    location: "Floridablanca, Santander, Colombia",
    availability: "Open to remote work · US/EU timezones",
    viewExperience: "View experience",
    downloadCv: "Download CV",
    cvFormat: "PDF",
    cv: { href: "/cv/CV_Maria_Mesa_Rojas_EN.pdf", lang: "en" },
    contact: "Contact",
    photoAlt:
      "Maria Camila smiling, wearing round glasses and an olive sweatshirt with a duck print.",
  },
  about: {
    heading: "About",
    paragraphs: [
      "I'm a software engineer focused on frontend, with more than five years building production apps in React, React Native and Next.js. My strongest work is making existing products better: moving Angular and jQuery screens to React, and growing component libraries that a whole team can rely on.",
      "On a team, I'm the one who notices what's missing. I look for the cause before I change anything, and I speak up when something can be improved. In code reviews I'm direct: I say what needs to change, suggest a fix and ask about the reasoning behind the original choice.",
      "I'm self-taught, and I'm now extending into full stack with Python and FastAPI. I'm looking for a remote team that values clear processes, code review and long-term quality. I speak Spanish (native) and English (upper B2).",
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
          "Led the Partner Command Center migration from Angular to React, end to end, with a modular DDD architecture.",
          "Migrated about 70% of the platform's components and kept the shared library documented in Storybook.",
          "Built and maintained the Jest and Karate tests that validate every deployment.",
        ],
      },
      {
        company: "Dasnuve",
        location: "Denver, CO (Remote)",
        role: "Frontend Web Developer",
        start: "2024-04",
        end: "2025-05",
        highlights: [
          "Built a web app for a cancer research project with React, Next.js and TypeScript.",
          "Worked on property management platforms with real-time chat and Stripe payments.",
          "Created a Loom-style video messaging tool for internal use.",
        ],
      },
      {
        company: "Soltec Salud",
        location: "Cali, Colombia (Remote)",
        role: "Frontend Engineer",
        start: "2022-09",
        end: "2024-05",
        highlights: [
          "Technical lead for the interface renewal of SIIS, a healthcare platform, from jQuery/PHP to React.",
          "Rebuilt authentication, main layout and navigation, and modernized scheduling and the physician view.",
        ],
      },
      {
        company: "Linknovus",
        location: "Bucaramanga, Colombia (Remote)",
        role: "Frontend Engineer (Part-time)",
        start: "2021-04",
        end: "2024-12",
        highlights: [
          "Built a React Native and Expo app with ID scanning (OCR) to auto-fill sign-up, and ACH bank payments.",
        ],
      },
    ],
  },
  skills: {
    heading: "Skills",
    intro: "The tools I know best and, in smaller type, others I've worked with.",
    alsoLabel: "Also worked with",
    groups: [
      {
        title: "Languages & frameworks",
        items: ["React", "TypeScript", "JavaScript", "React Native", "Next.js", "Expo", "Redux Toolkit"],
        also: ["Angular", "TanStack Query", "Zod", "Vite"],
      },
      {
        title: "UI & styling",
        items: ["Design systems", "Tailwind CSS", "Material UI", "Bootstrap", "Sass", "styled-components", "Storybook", "HTML5", "CSS3", "Figma"],
      },
      {
        title: "Accessibility",
        items: ["WCAG", "ARIA live regions", "Focus management", "Semantic HTML", "axe", "NVDA"],
      },
      {
        title: "Testing",
        items: ["Jest", "React Testing Library", "Vitest", "Karate"],
        also: ["MSW", "pytest", "ESLint", "ruff", "mypy (strict)"],
      },
      {
        title: "Backend",
        items: ["Python", "FastAPI", "REST", "PostgreSQL", "SQL", "Docker"],
        also: ["WebSockets", "OpenAPI", "Pydantic v2", "SQLAlchemy 2", "Alembic", "PHP"],
      },
      {
        title: "Architecture & workflow",
        items: ["DDD", "Git", "GitHub", "GitLab", "CI/CD"],
        also: ["AWS", "Kubernetes", "GitHub Actions"],
      },
      {
        title: "AI-assisted development",
        items: ["Claude Code", "Cursor", "GitHub Copilot", "Gemini API"],
      },
    ],
  },
  projects: {
    heading: "Projects",
    intro: "For each project: the problem, a decision and the result.",
    problemLabel: "Problem",
    decisionLabel: "Decision",
    resultLabel: "Result",
    techLabel: "Technologies",
    codeLabel: "Code",
    demoLabel: "Live demo",
    inProgressLabel: "In progress",
    items: [
      {
        title: "ClinicFlow",
        problem: "Clinics lose time and trust when two patients get the same slot.",
        decision:
          "The rule lives in PostgreSQL, so overlapping appointments are rejected even when two requests arrive at once.",
        result:
          "A working full stack app with an accessible React frontend, a FastAPI backend and more than 900 automated tests.",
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
        problem: "Show a lot of weather data without making it hard to read.",
        decision:
          "Small components documented in Storybook, and a CSS background that changes with the sky.",
        result:
          "Current conditions, next hours, 7 days and air quality for any city, on one screen.",
        tech: ["React", "TypeScript", "Vite", "Vitest", "Storybook", "Open-Meteo API", "CSS animations"],
        repo: "https://github.com/Verlap/weather-app",
        demo: "https://weather-app-mmesa.vercel.app/",
        image: {
          src: "/images/projects/clima.png",
          alt: "Weather app showing clear skies in Tokyo at 13°, with the next 7 days, the next hours, the sun's arc and air quality.",
        },
      },
      {
        title: "LearnLoop",
        inProgress: true,
        problem: "An AI summary is hard to trust when you can't see where each idea came from.",
        decision:
          "The main idea and the topics link to their source, with the original material alongside. Built test-first.",
        result:
          "Summaries from PDF, DOCX or text already work. Quizzes, flashcards and review scheduling come next.",
        tech: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Gemini API", "Docker"],
        repo: "https://github.com/Verlap/learnloop",
        image: {
          src: "/images/projects/learnloop.png",
          alt: "LearnLoop study about photosynthesis: the main idea and topics with links to their source, the start of a brief summary, and the original material alongside.",
        },
      },
    ],
  },
  contact: {
    heading: "Contact",
    intro:
      "Looking for someone who cares about the details? I'm open to remote frontend roles. Email is the best way to reach me.",
    emailLabel: "Email",
    copyEmail: "Copy email",
    emailCopied: "Copied",
    copyEmailFailed: "Couldn't copy it. Select the address to copy it by hand.",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },
  footer: {
    rights: "All rights reserved.",
  },
  languageName: "English",
} satisfies PortfolioContent;
