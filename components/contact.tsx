import { profile, type PortfolioContent } from "@/content";
import { Section } from "./section";

const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

export function Contact({
  content,
  ui,
}: {
  content: PortfolioContent["contact"];
  ui: PortfolioContent["ui"];
}) {
  const links = [
    {
      label: content.emailLabel,
      href: `mailto:${profile.email}`,
      text: profile.email,
      external: false,
    },
    {
      label: content.linkedinLabel,
      href: profile.linkedin,
      text: displayUrl(profile.linkedin),
      external: true,
    },
    {
      label: content.githubLabel,
      href: profile.github,
      text: displayUrl(profile.github),
      external: true,
    },
  ];

  return (
    <Section id="contact" heading={content.heading} intro={content.intro}>
      <address className="not-italic">
        <ul className="grid gap-6 sm:grid-cols-3">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex h-full flex-col card p-6 hover:border-line-strong hover:bg-surface-sunken motion-safe:transition-colors"
              >
                <span className="text-base font-semibold">{link.label}</span>
                <span className="mt-1 text-small break-all text-ink-soft group-hover:text-ink">
                  {link.text}
                </span>
                {link.external ? (
                  <span className="sr-only"> {ui.opensInNewTab}</span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </address>
    </Section>
  );
}
