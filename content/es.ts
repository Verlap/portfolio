import type { PortfolioContent } from "./types";

export const es = {
  meta: {
    title: "Maria Camila Mesa Rojas · Frontend Engineer",
    description:
      "Frontend Engineer especializada en React y Next.js, que ahora también construye full stack con Python y FastAPI: interfaces accesibles, sistemas de diseño y arquitectura DDD. Desde Colombia, disponible para trabajo remoto.",
  },
  ui: {
    skipToContent: "Saltar al contenido",
    primaryNav: "Principal",
    menu: "Menú",
    darkMode: "Modo oscuro",
    opensInNewTab: "(se abre en una pestaña nueva)",
    switchLanguage: "Idioma",
  },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    skills: "Habilidades",
    projects: "Proyectos",
    contact: "Contacto",
  },
  hero: {
    title: "Frontend Engineer · React y Next.js · Python/FastAPI",
    valueProposition:
      "Construyo interfaces en React accesibles y mantenibles, que escalan con el producto y con el equipo.",
    location: "Floridablanca, Santander, Colombia",
    availability: "Disponible para trabajo remoto · zonas horarias de EE. UU. y Europa",
    viewExperience: "Ver experiencia",
    downloadCv: "Descargar CV",
    cvFormat: "PDF, en inglés",
    contact: "Contacto",
    photoAlt:
      "Maria Camila sonriendo, con gafas redondas y un buzo verde oliva con un pato estampado.",
  },
  about: {
    heading: "Sobre mí",
    paragraphs: [
      "Soy frontend engineer con más de cinco años construyendo aplicaciones React en producción (React, React Native y Next.js) con TypeScript, incluido trabajo remoto para empresas de EE. UU. Soy autodidacta: aprendo con documentación oficial y proyectos prácticos desde 2019.",
      "He liderado migraciones de Angular a React, mantenido librerías de componentes y sistemas de diseño, y aplicado diseño orientado al dominio (DDD) en equipos Agile/Scrum. Me importan las pruebas y la accesibilidad, y ahora también construyo full stack con Python y FastAPI.",
      "Hablo español (nativo) e inglés (B2), y estoy aprendiendo catalán (A2).",
    ],
  },
  experience: {
    heading: "Experiencia",
    items: [
      {
        company: "Apptega",
        location: "Houston, TX (remoto)",
        role: "Frontend Developer (UI/UX)",
        start: "2025-08",
        end: "2026-08",
        highlights: [
          "Lideré la migración de secciones clave del módulo Partner Command Center de Angular a React, mejorando el rendimiento y la mantenibilidad con una arquitectura modular basada en DDD.",
          "Mantuve y evolucioné la librería interna de componentes, manteniendo el sistema de diseño coherente con los temas y requisitos definidos.",
          "Construí y mantuve la suite de pruebas automatizadas (unitarias con Jest, end-to-end con Karate) que valida cada despliegue a staging y producción.",
        ],
      },
      {
        company: "Dasnuve",
        location: "Denver, CO (remoto)",
        role: "Frontend Web Developer",
        start: "2024-04",
        end: "2025-05",
        highlights: [
          "Desarrollé funcionalidades responsive y escalables con React, Next.js y TypeScript, con estilos en Bootstrap y Sass a partir de diseños en Figma, integradas mediante APIs REST y WebSockets.",
          "Apliqué prácticas DevOps (contenedores con Docker y orquestación con Kubernetes) para la integración y el despliegue continuos en AWS.",
        ],
      },
      {
        company: "Soltec Salud",
        location: "Cali, Colombia (remoto)",
        role: "Frontend Engineer",
        start: "2022-09",
        end: "2024-05",
        highlights: [
          "Líder técnica principal de la renovación UI/UX de la plataforma de salud SIIS: definí decisiones de arquitectura frontend y modernicé interfaces heredadas en jQuery/PHP con React.",
          "Trabajé con stakeholders de producto en salud para convertir requisitos de flujos clínicos en interfaces intuitivas.",
        ],
      },
      {
        company: "Linknovus",
        location: "Bucaramanga, Colombia (remoto)",
        role: "Frontend Engineer (medio tiempo)",
        start: "2021-04",
        end: "2024-12",
        highlights: [
          "Desarrollé apps móviles multiplataforma con React Native y Expo, y una aplicación web de una sola página, para clientes locales.",
          "Implementé lectura OCR de documentos de identidad para autocompletar los datos en el registro, e integré pagos por transferencia bancaria ACH en la app móvil.",
          "Añadí mapas interactivos con rutas entre ubicaciones usando librerías de mapas de terceros para React Native, antes de que existieran soluciones nativas.",
        ],
      },
    ],
  },
  skills: {
    heading: "Habilidades",
    intro: "Herramientas y prácticas que uso a diario.",
    groups: [
      {
        title: "Lenguajes y frameworks",
        items: ["JavaScript", "TypeScript", "React", "Next.js", "Angular", "React Native", "Expo", "Redux", "TanStack Query", "Zod"],
      },
      {
        title: "Backend y APIs",
        items: ["Python", "PHP", "FastAPI", "Pydantic v2", "SQLAlchemy 2", "PostgreSQL", "Alembic", "REST", "OpenAPI", "WebSockets"],
      },
      {
        title: "UI y estilos",
        items: ["Tailwind CSS", "Material UI", "Bootstrap", "Sass", "styled-components", "Storybook", "HTML5", "CSS3", "Figma"],
      },
      {
        title: "Testing y calidad",
        items: ["Jest", "Vitest", "React Testing Library", "MSW", "Karate", "pytest", "ESLint", "ruff", "mypy (strict)"],
      },
      {
        title: "Accesibilidad",
        items: ["WCAG", "ARIA live regions", "Gestión del foco", "HTML semántico", "axe", "NVDA"],
      },
      {
        title: "Arquitectura y DevOps",
        items: ["DDD", "Sistemas de diseño", "AWS", "Docker", "Kubernetes", "GitHub Actions CI/CD", "Vite", "Git", "OCR"],
      },
    ],
  },
  projects: {
    heading: "Proyectos",
    intro: "Cosas que he construido y las tecnologías detrás de ellas.",
    techLabel: "Tecnologías",
    codeLabel: "Código",
    demoLabel: "Demo",
    items: [
      {
        title: "ClinicFlow",
        description:
          "Agenda de citas médicas: backend en FastAPI + DDD sobre PostgreSQL que impide citas duplicadas, y un frontend en React accesible.",
        tech: ["FastAPI", "PostgreSQL", "DDD", "React", "TypeScript", "TanStack Query"],
        repo: "https://github.com/Verlap/ClinicFlow",
        demo: "https://clinic-flow-seven-jade.vercel.app",
        image: {
          src: "/images/projects/clinicflow.png",
          alt: "Pantalla de agenda de ClinicFlow con filtros por estado, profesional y rango de fechas.",
        },
      },
      {
        title: "Clima",
        description:
          "El clima de cualquier ciudad con la API de Open-Meteo: ahora, próximas horas, 7 días y calidad del aire, sobre un fondo animado en CSS que cambia con el cielo.",
        tech: ["React", "TypeScript", "Vite", "Storybook", "Open-Meteo API", "CSS animations"],
        repo: "https://github.com/Verlap/wheather-app",
        demo: "https://wheater-app-gold.vercel.app",
        image: {
          src: "/images/projects/clima.png",
          alt: "App de clima mostrando Tokio despejado a 13°, con los próximos 7 días, las próximas horas, el arco del sol y la calidad del aire.",
        },
      },
      // TODO: reemplazar este placeholder con un proyecto real (mantener en.ts igual).
      {
        title: "Proyecto tres",
        description:
          "Placeholder: un dashboard en tiempo real alimentado por WebSockets y desplegado en AWS.",
        tech: ["Next.js", "WebSockets", "Docker", "AWS"],
      },
    ],
  },
  contact: {
    heading: "Contacto",
    intro:
      "Estoy abierta a roles frontend remotos y colaboraciones. La mejor forma de contactarme es por correo.",
    emailLabel: "Correo",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },
  footer: {
    rights: "Todos los derechos reservados.",
  },
  languageName: "Español",
} satisfies PortfolioContent;
