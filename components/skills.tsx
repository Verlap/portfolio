import type { CSSProperties } from "react";
import type { PortfolioContent } from "@/content";
import { Section } from "./section";

/** Neon border colors, in order; they follow the active theme. */
const neonColors = [
  "var(--primary)",
  "var(--secondary)",
  "var(--accent)",
  "var(--success)",
  "var(--warning)",
];

export function Skills({ content }: { content: PortfolioContent["skills"] }) {
  return (
    <Section id="skills" heading={content.heading} intro={content.intro}>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {content.groups.map((group, index) => (
          <li
            key={group.title}
            className="card neon p-6"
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
          </li>
        ))}
      </ul>
    </Section>
  );
}
