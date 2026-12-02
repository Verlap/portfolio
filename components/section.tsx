import type { ReactNode } from "react";

export function Section({
  id,
  heading,
  intro,
  children,
}: {
  id: string;
  heading: string;
  intro?: string;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-16 border-t border-line"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
        <h2
          id={headingId}
          className="heading-display text-h2 font-normal sm:text-h1"
        >
          {heading}
        </h2>
        {intro ? <p className="mt-2 max-w-2xl text-ink-soft">{intro}</p> : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
