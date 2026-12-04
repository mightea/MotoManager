import { useEffect, useRef } from "react";
import { useNavigation, useRevalidator } from "react-router";
import { invalidateApiCache } from "~/utils/query-client";

/** Shorter absences are covered by the cache's own stale time. */
const MIN_AWAY_MS = 30_000;

/**
 * Reload the current page's data when the user comes back to the tab after a
 * while. The same account is edited from the iOS app, so a tab left open would
 * otherwise keep showing what it loaded until the next navigation.
 *
 * Skipped while a dialog is open or a navigation/submission is running: a
 * reload replaces the loader data underneath, and forms that seed their state
 * from it must not be reset mid-edit. The next return (or navigation) catches up.
 */
export function useRefreshOnReturn() {
  const revalidator = useRevalidator();
  const navigation = useNavigation();
  const hiddenAt = useRef<number | null>(null);
  const busy = navigation.state !== "idle" || revalidator.state !== "idle";
  const revalidate = revalidator.revalidate;

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        hiddenAt.current = Date.now();
        return;
      }
      const awayFor = hiddenAt.current == null ? 0 : Date.now() - hiddenAt.current;
      hiddenAt.current = null;
      if (awayFor < MIN_AWAY_MS) return;
      if (busy || document.querySelector("dialog[open]")) return;
      invalidateApiCache();
      void revalidate();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
    // Re-subscribing keeps `hiddenAt` (a ref), so an absence spanning a state
    // change is still measured from when the tab was hidden.
  }, [busy, revalidate]);
}
