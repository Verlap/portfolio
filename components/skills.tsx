import type { CSSProperties } from "react";
import type { PortfolioContent } from "@/content";
import { Section } from "./section";

/** Neon border colors, in order; they follow the active theme (globals.css). */
const neonColors = [
  "var(--skill-1)",
  "var(--skill-2)",
  "var(--skill-3)",
  "var(--skill-4)",
  "var(--skill-5)",
  "var(--skill-6)",
  "var(--skill-7)",
];

export function Skills({ content }: { content: PortfolioContent["skills"] }) {
  return (
    <Section id="skills" heading={content.heading} intro={content.intro}>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {content.groups.map((group, index) => (
          <li
            key={group.title}
            className="card neon flex flex-col p-6"
            style={
              { "--neon": neonColors[index % neonColors.length] } as CSSProperties
            }
          >
            <h3 className="text-base font-semibold">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md bg-surface-sunken px-3 py-1 text-small text-ink"
                >
                  {skill}
                </li>
              ))}
            </ul>
            {group.also ? (
              // Pinned to the bottom so they line up across a row of cards.
              <ul
                aria-label={content.alsoLabel}
                className="mt-auto flex flex-wrap gap-1.5 pt-5"
              >
                {group.also.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-line px-2 py-0.5 text-xs text-ink-soft"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
