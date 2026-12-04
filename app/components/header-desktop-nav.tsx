import { useLocation } from "react-router";
import { PrefetchLink } from "~/components/prefetch-link";
import clsx from "clsx";
import type { NavItem } from "./header-nav-config";

/**
 * Desktop nav — a tabular row of section codes. Each item carries a small
 * mono numeral (01 · OVERVIEW) above its label; the active item is anchored
 * by the motorsport stripe drawn just under the labels.
 */
export function HeaderDesktopNav({ items }: { items: NavItem[] }) {
  const location = useLocation();

  return (
    <nav className="hidden md:block" aria-label="Hauptnavigation">
      <ul className="flex items-stretch gap-1">
        {items.map((item, index) => {
          const isActive = location.pathname === item.href;
          const code = String(index + 1).padStart(2, "0");

          return (
            <li key={item.label} className="flex">
              <PrefetchLink
                to={item.href}
                aria-current={isActive ? "page" : undefined}
                className={clsx(
                  "group relative flex flex-col items-start justify-end gap-0.5 px-3 pb-2 pt-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm",
                  isActive
                    ? "text-base-content"
                    : "text-base-content/55 hover:text-base-content"
                )}
              >
                <span
                  className={clsx(
                    "font-mono text-[11px] font-semibold tracking-[0.08em] uppercase tabular-nums transition-colors",
                    isActive ? "text-primary" : "text-base-content/45 group-hover:text-base-content/65"
                  )}
                >
                  {code}
                </span>
                <span className="font-subdisplay text-sm leading-none">
                  {item.label}
                </span>
                {/* Active marker — a single primary bar; the 4-band stripe is reserved for the window edge and hero */}
                <span
                  aria-hidden="true"
                  className={clsx(
                    "absolute inset-x-2 bottom-0 h-[3px] bg-primary origin-left transition-transform duration-300",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                  )}
                />
              </PrefetchLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
