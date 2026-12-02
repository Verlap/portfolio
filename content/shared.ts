/**
 * Data that is identical in every language.
 * Edit names, links and file paths here.
 */
export const profile = {
  name: "Maria Camila Mesa Rojas",

  email: "mariamesarojas@gmail.com",
  linkedin: "https://www.linkedin.com/in/maria-mesa-rojas/",
  github: "https://github.com/Verlap",

  /** The CV lives in /public/cv. There is one, in English, for every locale. */
  cv: { href: "/cv/CV_Maria_Mesa_Rojas.pdf", lang: "en" },
} as const;
