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
          {/* Email: the mailto: link plus a copy button, since a mailto: link
              does nothing for visitors without a mail app. A button cannot
              go inside a link, so this card is not a link as a whole. */}
          <li className="flex h-full flex-col card p-6">
            <span className="text-base font-semibold">{content.emailLabel}</span>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
              <a
                href={`mailto:${profile.email}`}
                className="min-w-0 flex-1 text-small break-all text-ink-soft underline-offset-4 hover:text-ink hover:underline"
              >
                {profile.email}
              </a>
              <CopyEmailButton
                email={profile.email}
                labels={{
                  copy: content.copyEmail,
                  copied: content.emailCopied,
                  failed: content.copyEmailFailed,
                }}
              />
            </div>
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
