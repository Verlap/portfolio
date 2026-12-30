import Image from "next/image";
import type { PortfolioContent } from "@/content";
import { Section } from "./section";

function ExternalIcon() {
  return (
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
  );
}

export function Projects({
  content,
  ui,
}: {
  content: PortfolioContent["projects"];
  ui: PortfolioContent["ui"];
}) {
  return (
    <Section id="projects" heading={content.heading} intro={content.intro}>
      <ul className="grid gap-6 md:grid-cols-2">
        {content.items.map((project) => {
          // The live demo comes first: it's what visitors can actually use.
          const links = [
            { href: project.demo, label: content.demoLabel },
            { href: project.repo, label: content.codeLabel },
          ].filter((link): link is { href: string; label: string } =>
            Boolean(link.href),
          );
          const story = [
            { label: content.problemLabel, text: project.problem },
            { label: content.decisionLabel, text: project.decision },
            { label: content.resultLabel, text: project.result },
          ];
          const imageHref = project.demo ?? project.repo;

          return (
            <li
              key={project.title}
              className="card group flex flex-col overflow-hidden"
            >
              <article className="flex flex-1 flex-col">
                {project.image ? (
                  imageHref ? (
                    // Mouse shortcut to the demo. The labelled buttons below
                    // are the accessible way in, so this link is skipped by
                    // keyboard and screen readers instead of repeating them.
                    <a
                      href={imageHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={-1}
                      aria-hidden="true"
                      className="block overflow-hidden border-b border-line"
                    >
                      <Image
                        src={project.image.src}
                        alt=""
                        width={1200}
                        height={750}
                        sizes="(min-width: 1152px) 34rem, (min-width: 768px) 50vw, 100vw"
                        className="aspect-[16/10] w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-[1.03]"
                      />
                    </a>
                  ) : (
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={1200}
                      height={750}
                      sizes="(min-width: 1152px) 34rem, (min-width: 768px) 50vw, 100vw"
                      className="aspect-[16/10] w-full border-b border-line object-cover object-top"
                    />
                  )
                ) : null}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold">{project.title}</h3>
                    {project.inProgress ? (
                      <span className="tag">{content.inProgressLabel}</span>
                    ) : null}
                  </div>
                  {project.image && imageHref ? (
                    <p className="sr-only">{project.image.alt}</p>
                  ) : null}
                  <dl className="mt-2 space-y-2 text-small text-ink-soft">
                    {story.map(({ label, text }) => (
                      <div key={label}>
                        <dt className="inline font-semibold text-ink">
                          {label}:
                        </dt>{" "}
                        <dd className="inline">{text}</dd>
                      </div>
                    ))}
                  </dl>

                  <ul
                    aria-label={content.techLabel}
                    className="mt-3 flex flex-wrap gap-1.5"
                  >
                    {project.tech.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {links.length > 0 ? (
                    <div className="mt-auto flex flex-wrap gap-2 pt-4">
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
                          <ExternalIcon />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
