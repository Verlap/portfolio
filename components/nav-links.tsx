"use client";

import { useActiveSection } from "./active-section";

export interface NavItem {
  href: `#${string}`;
  label: string;
}

/** Desktop section links; the one in view gets aria-current and an underline. */
export function NavLinks({ items }: { items: NavItem[] }) {
  const active = useActiveSection();

  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {items.map((item) => {
        const current = active === item.href.slice(1);
        return (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={current ? "true" : undefined}
              className="relative block rounded-md px-3 py-2 text-sm font-medium text-ink-soft after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent hover:text-ink aria-[current=true]:text-ink aria-[current=true]:after:scale-x-100 motion-safe:transition-colors motion-safe:after:transition-transform motion-safe:after:duration-200"
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
