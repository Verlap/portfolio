import type { PortfolioContent } from "@/content";
import { Section } from "./section";

export function Projects({
  content,
  ui,
}: {
  content: PortfolioContent["projects"];
  ui: PortfolioContent["ui"];
}) {
  return (
    <Section id="projects" heading={content.heading} intro={content.intro}>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {content.items.map((project) => {
          const links = [
            { href: project.repo, label: content.codeLabel },
            { href: project.demo, label: content.demoLabel },
          ].filter((link): link is { href: string; label: string } =>
            Boolean(link.href),
          );

          return (
            <li key={project.title} className="card flex flex-col p-6">
              <article className="flex flex-1 flex-col">
                <h3 className="text-h3">{project.title}</h3>
                <p className="mt-2 text-ink-soft">{project.description}</p>

                <ul
                  aria-label={content.techLabel}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {project.tech.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                {links.length > 0 ? (
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary h-10 px-4"
                      >
                        {link.label}
                        <span className="sr-only">
                          : {project.title} {ui.opensInNewTab}
                        </span>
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
                          <path d="M7 17 17 7M9 7h8v8" />
                        </svg>
                      </a>
                    ))}
                  </div>
                ) : null}
              </article>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
