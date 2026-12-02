import {
  formatYearMonth,
  type Locale,
  type PortfolioContent,
} from "@/content";
import { RevealList } from "./reveal-list";
import { Section } from "./section";

export function Experience({
  locale,
  content,
}: {
  locale: Locale;
  content: PortfolioContent["experience"];
}) {
  return (
    <Section id="experience" heading={content.heading}>
      <RevealList className="relative max-w-3xl space-y-10 border-l border-line-strong pl-6 sm:pl-8">
        {content.items.map((item) => (
          <li key={`${item.company}-${item.start}`} className="reveal relative">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-surface bg-accent ring-1 ring-line-strong sm:-left-[39px]"
            />
            <article>
              <p className="text-small font-medium text-ink-muted">
                <time dateTime={item.start}>
                  {formatYearMonth(item.start, locale)}
                </time>
                {" – "}
                <time dateTime={item.end}>
                  {formatYearMonth(item.end, locale)}
                </time>
              </p>
              <h3 className="mt-1 text-lg font-semibold">
                {item.role}
                <span className="sr-only">, </span>
                <span className="block text-base font-medium text-accent">
                  {item.company}
                </span>
              </h3>
              <p className="text-small text-ink-muted">{item.location}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-ink-soft marker:text-line-strong">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </RevealList>
    </Section>
  );
}
