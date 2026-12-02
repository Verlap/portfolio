"use client";

import { useEffect, useRef, type ReactNode } from "react";

const STAGGER_MS = 120;

/**
 * An <ol> whose `.reveal` children fade in as they scroll into view, once.
 * One observer serves the whole list; items that enter together are
 * staggered in document order, so they always appear top to bottom.
 * The children stay server-rendered: only this wrapper runs on the client.
 */
export function RevealList({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>(".reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) => items.indexOf(a) - items.indexOf(b));

        entering.forEach((item, order) => {
          item.style.setProperty("--reveal-delay", `${order * STAGGER_MS}ms`);
          // Set on the DOM directly: React does not own this attribute, and
          // revealing should not re-render the list.
          item.setAttribute("data-revealed", "");
          observer.unobserve(item);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );

    items.forEach((item) => {
      if (!item.hasAttribute("data-revealed")) observer.observe(item);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={listRef} className={className}>
      {children}
    </ol>
  );
}
