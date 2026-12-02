import { useSyncExternalStore } from "react";

/**
 * Scroll-spy shared by every nav that needs it: one IntersectionObserver for
 * the whole page, started by the first subscriber and stopped by the last.
 * A section is "active" while it crosses a thin band around the middle of the
 * viewport. At the very bottom of the page the last section wins, because a
 * short final section may never reach that band.
 */
let active: string | null = null;
const listeners = new Set<() => void>();
let teardown: (() => void) | null = null;

function setActive(id: string | null) {
  if (id === active) return;
  active = id;
  listeners.forEach((listener) => listener());
}

function start() {
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("main section[id]"),
  );
  if (sections.length === 0) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  sections.forEach((section) => observer.observe(section));

  const onScroll = () => {
    const { scrollY, innerHeight } = window;
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      setActive(sections[sections.length - 1].id);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
  };
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) teardown = start();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      teardown?.();
      teardown = null;
    }
  };
}

const getSnapshot = () => active;
const getServerSnapshot = () => null;

/** The id of the section currently in view, or null before hydration. */
export function useActiveSection() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
