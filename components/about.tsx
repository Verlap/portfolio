import type { PortfolioContent } from "@/content";
import { Section } from "./section";

export function About({ content }: { content: PortfolioContent["about"] }) {
  return (
    <Section id="about" heading={content.heading}>
      <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
