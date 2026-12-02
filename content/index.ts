import { en } from "./en";
import { es } from "./es";
import type { PortfolioContent, YearMonth } from "./types";

const content = { en, es } satisfies Record<string, PortfolioContent>;

export type Locale = keyof typeof content;

export const locales = Object.keys(content) as Locale[];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  Object.hasOwn(content, value);

export const getContent = (locale: Locale): PortfolioContent => content[locale];

/** The other locale, used by the language switcher. */
export const otherLocale = (locale: Locale): Locale =>
  locale === "en" ? "es" : "en";

/** Formats "2025-08" as "Aug 2025" / "ago 2025" for the given locale. */
export function formatYearMonth(value: YearMonth, locale: Locale): string {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export { profile } from "./shared";
export type * from "./types";
