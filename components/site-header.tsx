import {
  getContent,
  otherLocale,
  profile,
  type Locale,
  type PortfolioContent,
  type SectionId,
} from "@/content";
import { MobileNav } from "./mobile-nav";
import { NavLinks, type NavItem } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

const sectionIds: SectionId[] = [
  "about",
  "experience",
  "skills",
  "projects",
  "contact",
];

/**
 * Always visible: sticky, never hidden on scroll. The translucent background
 * is blurred so text stays readable over the hero photo; browsers without
 * backdrop-filter get a near-opaque background instead.
 */
export function SiteHeader({
  locale,
  content,
}: {
  locale: Locale;
  content: PortfolioContent;
}) {
  const items: NavItem[] = sectionIds.map((id) => ({
    href: `#${id}`,
    label: content.nav[id],
  }));
  const target = otherLocale(locale);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 supports-[backdrop-filter]:bg-surface/75 supports-[backdrop-filter]:backdrop-blur-xl supports-[backdrop-filter]:backdrop-saturate-150">
      <div className="relative mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6 sm:px-8">
        {/* Hidden on phones: it wraps to three lines there, and the hero
            right below shows the name in large type anyway. */}
        <a
          href="#top"
          className="hidden rounded-md leading-tight font-semibold tracking-tight sm:block"
        >
          {profile.name}
        </a>

        <div className="ml-auto flex items-center gap-2">
          <nav aria-label={content.ui.primaryNav}>
            <NavLinks items={items} />
            <MobileNav items={items} menuLabel={content.ui.menu} />
          </nav>

          <a
            href={`/${target}`}
            hrefLang={target}
            className="inline-flex h-10 items-center rounded-md border border-line-strong px-3 text-sm font-medium hover:bg-surface-sunken motion-safe:transition-colors"
          >
            <span className="sr-only">{content.ui.switchLanguage}: </span>
            <span lang={target}>{getContent(target).languageName}</span>
          </a>

          <ThemeToggle label={content.ui.darkMode} />
        </div>
      </div>
    </header>
  );
}
