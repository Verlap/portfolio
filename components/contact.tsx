import { profile, type PortfolioContent } from "@/content";
import { CopyEmailButton } from "./copy-email-button";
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
          {/* Email: the whole card is the mailto: link, like the others, plus
              a copy button for visitors without a mail app. A button cannot
              go inside a link, so it sits over the card as a sibling; the
              card keeps its hover look while the pointer is on the button. */}
          <li className="group/email relative flex flex-col">
            <a
              href={`mailto:${profile.email}`}
              className="flex h-full flex-col card p-6 pr-16 group-hover/email:border-line-strong group-hover/email:bg-surface-sunken motion-safe:transition-colors"
            >
              <span className="text-base font-semibold">{content.emailLabel}</span>
              <span className="mt-1 text-small break-all text-ink-soft group-hover/email:text-ink">
                {profile.email}
              </span>
            </a>
            <CopyEmailButton
              email={profile.email}
              labels={{
                copy: content.copyEmail,
                copied: content.emailCopied,
                failed: content.copyEmailFailed,
              }}
              className="absolute top-1/2 right-4 -translate-y-1/2"
            />
          </li>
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
