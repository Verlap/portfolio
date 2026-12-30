import Image from "next/image";
import { profile, type PortfolioContent } from "@/content";
import photo from "@/public/images/maria-camila.png";

/**
 * Editorial hero: condensed display type on both sides and the cut-out photo
 * in the middle. It is exactly one screen tall (minus the header), so one or
 * two scroll steps move past it.
 *
 * Grid areas keep the reading order in the DOM (name → title → actions →
 * photo) while the layout changes:
 *   mobile:  a / b / c / d stacked, photo fills what is left
 *   desktop: a d b   (actions sit right under the name)
 *            c d b
 */
export function Hero({ content }: { content: PortfolioContent }) {
  const { hero } = content;

  return (
    <section
      id="top"
      aria-labelledby="top-heading"
      className="grain scroll-mt-16 overflow-hidden"
    >
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-6xl grid-cols-1 grid-rows-[auto_auto_auto_1fr] gap-x-8 gap-y-4 px-6 pt-6 sm:gap-y-6 [grid-template-areas:'a''b''c''d'] sm:px-8 lg:h-[calc(100svh-4rem)] lg:min-h-[560px] lg:grid-cols-[minmax(0,1fr)_minmax(0,38%)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:pt-16 lg:[grid-template-areas:'a_d_b''c_d_b']">
        {/* a: who */}
        <div className="[grid-area:a]">
          <p className="text-caption text-ink-muted uppercase">
            {hero.location}
            <span aria-hidden="true"> · </span>
            <span className="sr-only">. </span>
            {hero.availability}
          </p>
          <h1
            id="top-heading"
            className="heading-display mt-4 text-[clamp(3rem,13vw,4.5rem)] leading-[0.92] lg:text-[clamp(4rem,min(6.6vw,11svh),7.5rem)]"
          >
            {profile.name}
          </h1>
        </div>

        {/* b: what */}
        <div className="[grid-area:b] lg:self-center lg:text-right">
          <span
            aria-hidden="true"
            className="mb-4 block h-1 w-16 rounded-full bg-accent lg:ml-auto"
          />
          {/* One line per part of the title, so the "·" never dangles. */}
          <p className="heading-display text-[clamp(1.5rem,6.5vw,2.5rem)] leading-[0.95] text-balance lg:text-[clamp(2.25rem,min(3.4vw,6svh),4rem)]">
            {hero.title.split(" · ").map((part, index) => (
              <span key={part} className="block">
                {index > 0 ? <span className="sr-only">, </span> : null}
                {part}
              </span>
            ))}
          </p>
          <p className="mt-4 max-w-sm text-ink-soft text-pretty lg:ml-auto">
            {hero.valueProposition}
          </p>
          <p className="mt-3 max-w-sm text-small text-ink-muted text-pretty lg:ml-auto">
            {hero.support}
          </p>
        </div>

        {/* c: actions. The only primary button of the view. */}
        <div className="flex max-w-sm flex-wrap content-start gap-3 [grid-area:c] lg:pt-2">
          <a href="#experience" className="btn btn-primary">
            {hero.viewExperience}
          </a>
          <a href="#contact" className="btn btn-secondary">
            {hero.contact}
          </a>
          <a
            href={hero.cv.href}
            hrefLang={hero.cv.lang}
            type="application/pdf"
            download
            className="btn btn-secondary"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
            </svg>
            {hero.downloadCv}
            <span className="text-caption text-ink-soft">({hero.cvFormat})</span>
          </a>
        </div>

        {/* d: photo, anchored to the bottom edge like a cut-out. On mobile
            the box is square, so the circles, sized from its width, stay
            below the actions. On desktop it fills the middle column and
            spills a little past it so the figure reads larger. */}
        <div className="relative mx-auto aspect-square w-full max-w-[26rem] self-end [grid-area:d] lg:-mx-8 lg:aspect-auto lg:w-auto lg:max-w-none lg:self-stretch">
          <div
            aria-hidden="true"
            className="absolute bottom-[-12%] left-1/2 aspect-square w-[88%] -translate-x-1/2 rounded-full bg-surface-sunken ring-1 ring-line lg:bottom-[-18%] lg:w-[96%]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-[-16%] left-1/2 aspect-square w-full -translate-x-1/2 rounded-full border border-dashed border-accent/40 lg:bottom-[-22%] lg:w-[110%]"
          />
          <Image
            src={photo}
            alt={hero.photoAlt}
            fill
            preload
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
