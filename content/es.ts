import type { PortfolioContent } from "./types";

export const es = {
  meta: {
    title: "Maria Camila Mesa Rojas · Software Engineer",
    description:
      "Software Engineer enfocada en frontend con React, React Native y TypeScript: interfaces accesibles, probadas y fáciles de mantener. Desde Colombia, disponible para trabajo remoto.",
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
    title: "Software Engineer · Frontend con React, React Native y TypeScript",
    valueProposition:
      "Construyo interfaces en React accesibles, probadas y fáciles de mantener a medida que el producto crece.",
    support:
      "Más de 5 años en aplicaciones en producción para salud, cumplimiento y gestión de propiedades, incluido trabajo remoto para empresas de EE. UU.",
    location: "Floridablanca, Santander, Colombia",
    availability: "Disponible para trabajo remoto · zonas horarias de EE. UU. y Europa",
    viewExperience: "Ver experiencia",
    downloadCv: "Descargar CV",
    cvFormat: "PDF",
    cv: { href: "/cv/CV_Maria_Mesa_Rojas_ES.pdf", lang: "es" },
    contact: "Contacto",
    photoAlt:
      "Maria Camila sonriendo, con gafas redondas y un buzo verde oliva con un pato estampado.",
  },
  about: {
    heading: "Sobre mí",
    paragraphs: [
      "Soy Software Engineer enfocada en frontend, con más de cinco años construyendo aplicaciones en producción con React, React Native y Next.js. Mi punto más fuerte es mejorar productos que ya existen: pasar pantallas de Angular y jQuery a React, y hacer crecer librerías de componentes en las que todo el equipo pueda confiar.",
      "En un equipo, soy la que nota lo que falta. Busco la causa antes de cambiar algo y aviso cuando algo se puede mejorar. En las revisiones de código soy directa: digo qué hay que cambiar, propongo una solución y pregunto por qué se eligió ese camino.",
      "Soy autodidacta y ahora estoy ampliando hacia full stack con Python y FastAPI. Busco un equipo remoto que valore los procesos claros, la revisión de código y la calidad a largo plazo. Hablo español (nativo) e inglés (B2 alto).",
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
          "Lideré de principio a fin la migración del Partner Command Center de Angular a React, con una arquitectura modular basada en DDD.",
          "Migré cerca del 70% de los componentes de la plataforma y mantuve la librería compartida documentada en Storybook.",
          "Construí y mantuve las pruebas en Jest y Karate que validan cada despliegue.",
        ],
      },
      {
        company: "Dasnuve",
        location: "Denver, CO (remoto)",
        role: "Frontend Web Developer",
        start: "2024-04",
        end: "2025-05",
        highlights: [
          "Construí una aplicación web para un proyecto de investigación sobre cáncer con React, Next.js y TypeScript.",
          "Trabajé en plataformas de gestión de propiedades con chat en tiempo real y pagos con Stripe.",
          "Creé una herramienta interna de mensajes de video tipo Loom.",
        ],
      },
      {
        company: "Soltec Salud",
        location: "Cali, Colombia (remoto)",
        role: "Frontend Engineer",
        start: "2022-09",
        end: "2024-05",
        highlights: [
          "Líder técnica de la renovación de la interfaz de SIIS, una plataforma de salud, de jQuery/PHP a React.",
          "Reconstruí la autenticación, el layout principal y la navegación, y modernicé el agendamiento de citas y la vista del médico.",
        ],
      },
      {
        company: "Linknovus",
        location: "Bucaramanga, Colombia (remoto)",
        role: "Frontend Engineer (medio tiempo)",
        start: "2021-04",
        end: "2024-12",
        highlights: [
          "Construí una app en React Native y Expo con lectura de documentos de identidad (OCR) para autocompletar el registro, y pagos bancarios ACH.",
        ],
      },
    ],
  },
  skills: {
    heading: "Habilidades",
    intro: "Las herramientas que mejor manejo y, en pequeño, otras con las que he trabajado.",
    alsoLabel: "También he trabajado con",
    groups: [
      {
        title: "Lenguajes y frameworks",
        items: ["React", "TypeScript", "JavaScript", "React Native", "Next.js", "Expo", "Redux Toolkit"],
        also: ["Angular", "TanStack Query", "Zod", "Vite"],
      },
      {
        title: "UI y estilos",
        items: ["Sistemas de diseño", "Tailwind CSS", "Material UI", "Bootstrap", "Sass", "styled-components", "Storybook", "HTML5", "CSS3", "Figma"],
      },
      {
        title: "Accesibilidad",
        items: ["WCAG", "ARIA live regions", "Gestión del foco", "HTML semántico", "axe", "NVDA"],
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
        title: "Arquitectura y flujo de trabajo",
        items: ["DDD", "Git", "GitHub", "GitLab", "CI/CD"],
        also: ["AWS", "Kubernetes", "GitHub Actions"],
      },
      {
        title: "Desarrollo asistido por IA",
        items: ["Claude Code", "Cursor", "GitHub Copilot", "Gemini API"],
      },
    ],
  },
  projects: {
    heading: "Proyectos",
    intro: "De cada proyecto: el problema, una decisión y el resultado.",
    problemLabel: "Problema",
    decisionLabel: "Decisión",
    resultLabel: "Resultado",
    techLabel: "Tecnologías",
    codeLabel: "Código",
    demoLabel: "Demo",
    inProgressLabel: "En desarrollo",
    items: [
      {
        title: "ClinicFlow",
        problem: "Las clínicas pierden tiempo y confianza cuando dos pacientes reciben el mismo horario.",
        decision:
          "La regla vive en PostgreSQL, así que las citas que se cruzan se rechazan aunque dos solicitudes lleguen a la vez.",
        result:
          "Una app full stack funcionando, con un frontend accesible en React, un backend en FastAPI y más de 900 pruebas automatizadas.",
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
        problem: "Mostrar muchos datos del clima sin que cueste leerlos.",
        decision:
          "Componentes pequeños documentados en Storybook y un fondo en CSS que cambia con el cielo.",
        result:
          "El clima actual, las próximas horas, 7 días y la calidad del aire de cualquier ciudad, en una sola pantalla.",
        tech: ["React", "TypeScript", "Vite", "Vitest", "Storybook", "Open-Meteo API", "CSS animations"],
        repo: "https://github.com/Verlap/weather-app",
        demo: "https://weather-app-mmesa.vercel.app/",
        image: {
          src: "/images/projects/clima.png",
          alt: "App de clima mostrando Tokio despejado a 13°, con los próximos 7 días, las próximas horas, el arco del sol y la calidad del aire.",
        },
      },
      {
        title: "LearnLoop",
        inProgress: true,
        problem: "Cuesta confiar en un resumen hecho con IA si no ves de dónde salió cada idea.",
        decision:
          "La idea principal y los temas enlazan a su fuente, con el material original al lado. Construida escribiendo las pruebas primero.",
        result:
          "Los resúmenes desde PDF, DOCX o texto ya funcionan. Los quizzes, las flashcards y la programación de repasos vienen después.",
        tech: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Gemini API", "Docker"],
        repo: "https://github.com/Verlap/learnloop",
        image: {
          src: "/images/projects/learnloop.png",
          alt: "Estudio sobre la fotosíntesis en LearnLoop, en inglés: la idea principal y los temas con enlaces a su fuente, el inicio de un resumen breve y el material original al lado.",
        },
      },
    ],
  },
  contact: {
    heading: "Contacto",
    intro:
      "¿Buscas a alguien que cuide los detalles? Estoy abierta a roles frontend remotos. La mejor forma de contactarme es por correo.",
    emailLabel: "Correo",
    copyEmail: "Copiar correo",
    emailCopied: "Copiado",
    copyEmailFailed: "No se pudo copiar. Selecciona la dirección para copiarla.",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },
  footer: {
    rights: "Todos los derechos reservados.",
  },
  languageName: "Español",
} satisfies PortfolioContent;
