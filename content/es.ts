import type { PortfolioContent } from "./types";

export const es = {
  meta: {
    title: "Maria Camila Mesa Rojas · Frontend Engineer",
    description:
      "Frontend Engineer especializada en React, React Native y Next.js, que ahora también construye full stack con Python y FastAPI: interfaces accesibles, sistemas de diseño y arquitectura DDD. Desde Colombia, disponible para trabajo remoto.",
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
    title: "Frontend Engineer · React, React Native y Next.js · Python/FastAPI",
    valueProposition:
      "Construyo interfaces en React accesibles y mantenibles, que escalan con el producto y con el equipo.",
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
      "Soy frontend engineer con más de cinco años construyendo aplicaciones React en producción (React, React Native y Next.js) con TypeScript, incluido trabajo remoto para empresas de EE. UU. Soy autodidacta: aprendo con documentación oficial y proyectos prácticos desde 2019.",
      "He liderado migraciones de Angular a React, construido librerías de componentes reutilizables y sistemas de diseño, y aplicado diseño orientado al dominio (DDD) en equipos Agile/Scrum. Me importan las pruebas y la accesibilidad, y ahora también construyo full stack con Python y FastAPI.",
      "Uso a diario herramientas de desarrollo con IA (Cursor, Claude Code, GitHub Copilot) con un flujo que prioriza la planificación y las pruebas: planifico la estructura antes de implementar, escribo y valido las pruebas primero, y mantengo el lint y el tipado estricto en CI.",
      "Hablo español (nativo) e inglés (B2 alto, EF SET 60/100), y estoy aprendiendo catalán (A2).",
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
          "Migré cerca del 70% de los componentes de la plataforma de Angular a React, reduciendo el tiempo de desarrollo por ticket y el consumo de tokens de las herramientas de IA del equipo.",
          "Lideré de principio a fin la migración del módulo Partner Command Center de Angular a React, mejorando el rendimiento y la mantenibilidad con una arquitectura modular basada en DDD.",
          "Entregué una pestaña GRC (Governance, Risk & Compliance) en la vista principal multi-tenant que reúne en un solo lugar las tareas pendientes, auditorías y documentos de cada cliente, con proyecciones de crecimiento en cumplimiento, recomendaciones por cliente y un ranking de los mejores clientes por cumplimiento.",
          "Mantuve y evolucioné la librería interna de componentes, documentándolos y probándolos de forma aislada con Storybook para mantener coherente el sistema de diseño.",
          "Construí y mantuve la suite de pruebas automatizadas (unitarias con Jest, end-to-end con Karate) que valida cada despliegue a staging y producción.",
          "Usé Cursor y Claude Code a diario para analizar bugs de producción e implementar y migrar módulos y componentes reutilizables.",
        ],
      },
      {
        company: "Dasnuve",
        location: "Denver, CO (remoto)",
        role: "Frontend Web Developer",
        start: "2024-04",
        end: "2025-05",
        highlights: [
          "Construí la aplicación de una sola página de la startup y una aplicación web para un proyecto de investigación sobre cáncer con React, Next.js y TypeScript, con estilos en Bootstrap y Sass a partir de diseños en Figma.",
          "Desarrollé herramientas internas, entre ellas una app de mensajes de video tipo Loom y un generador de presupuestos de proyectos que produce cotizaciones imprimibles en PDF.",
          "Trabajé en plataformas de gestión de propiedades e inquilinos con chat en tiempo real sobre WebSockets, notificaciones y pagos con Stripe, integrados mediante APIs REST.",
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
          "Líder técnica principal de la renovación UI/UX de SIIS, plataforma de salud usada por cerca del 70% de las clínicas en Colombia y otras en Ecuador: definí decisiones de arquitectura frontend y modernicé interfaces heredadas en jQuery/PHP con React.",
          "Reconstruí por completo la autenticación, el layout principal y el menú de navegación de módulos, y modernicé pantallas como el agendamiento de citas y la vista del médico.",
          "Construí reportes de agendamiento de citas analizando la estructura de la base de datos PostgreSQL y relacionando datos de distintas tablas con SQL.",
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
          "Construí una app móvil multiplataforma con React Native y Expo, y una aplicación web de una sola página, a medio tiempo junto con roles de tiempo completo.",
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
        title: "Backend, bases de datos y APIs",
        items: ["Python", "PHP", "FastAPI", "Pydantic v2", "SQLAlchemy 2", "PostgreSQL", "SQL", "Alembic", "REST", "OpenAPI", "WebSockets"],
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
        title: "Desarrollo asistido por IA",
        items: ["Claude Code", "Cursor", "GitHub Copilot", "Gemini API"],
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
        demo: "https://weather-app-mmesa.vercel.app/",
        image: {
          src: "/images/projects/clima.png",
          alt: "App de clima mostrando Tokio despejado a 13°, con los próximos 7 días, las próximas horas, el arco del sol y la calidad del aire.",
        },
      },
    ],
  },
  contact: {
    heading: "Contacto",
    intro:
      "Estoy abierta a roles frontend remotos y colaboraciones. La mejor forma de contactarme es por correo.",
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
