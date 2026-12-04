import { useEffect, useRef } from "react";
import { prefetchPage } from "~/utils/prefetch";

/** Long enough that sweeping the pointer across a nav bar fetches nothing. */
const INTENT_DELAY_MS = 80;

/**
 * Event handlers that warm the data for `href` once the user shows intent to
 * go there (pointer rests on the link, keyboard focus, touch start). Spread
 * them onto the `<Link>`.
 */
export function usePrefetchIntent(href: string) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancel = () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  };
  const schedule = () => {
    cancel();
    timer.current = setTimeout(() => {
      timer.current = null;
      prefetchPage(href);
    }, INTENT_DELAY_MS);
  };

  useEffect(() => cancel, []);

  return {
    onMouseEnter: schedule,
    onMouseLeave: cancel,
    onFocus: schedule,
    onBlur: cancel,
    onTouchStart: () => prefetchPage(href),
  };
}
