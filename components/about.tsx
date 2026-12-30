import type { PortfolioContent } from "@/content";
import { Section } from "./section";

export function About({
  content,
  ui,
}: {
  content: PortfolioContent["about"];
  ui: PortfolioContent["ui"];
}) {
  return (
    <Section id="about" heading={content.heading}>
      <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
        {content.paragraphs.map((paragraph, index) => (
          <p key={index}>
            {typeof paragraph === "string"
              ? paragraph
              : paragraph.map((part) =>
                  typeof part === "string" ? (
                    part
                  ) : (
                    <a
                      key={part.href}
                      href={part.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
                    >
                      {part.text}
                      <span className="sr-only"> {ui.opensInNewTab}</span>
                    </a>
                  ),
                )}
          </p>
        ))}
      </div>
    </Section>
  );
}
