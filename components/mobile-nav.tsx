"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useActiveSection } from "./active-section";
import type { NavItem } from "./nav-links";

export function MobileNav({
  items,
  menuLabel,
}: {
  items: NavItem[];
  menuLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    // Close when focus moves out of the menu, e.g. by tabbing past the last link.
    function onFocusIn(event: FocusEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 items-center gap-2 rounded-md border border-line-strong px-3 text-sm font-medium hover:bg-surface-sunken motion-safe:transition-colors"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
        {menuLabel}
      </button>

      <ul
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-surface px-6 py-4 shadow-lg"
      >
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={active === item.href.slice(1) ? "true" : undefined}
              className="block rounded-md border-l-2 border-transparent px-3 py-3 text-base font-medium text-ink-soft hover:bg-surface-sunken hover:text-ink aria-[current=true]:border-accent aria-[current=true]:text-ink"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
