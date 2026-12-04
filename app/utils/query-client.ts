import { QueryClient, type QueryKey } from "@tanstack/react-query";

/**
 * The app's one query cache. Route loaders read the API through it (see
 * `cachedGet` in `~/utils/backend`), so navigations inside the freshness window
 * reuse responses instead of refetching them, and components can subscribe to
 * the same entries with `useQuery`.
 *
 * Freshness rules:
 *  - a response is reused for `DEFAULT_STALE_TIME_MS`;
 *  - every write to the backend marks all of them stale (`invalidateApiCache`),
 *    so the app never shows data older than its own last change;
 *  - returning to the tab after a while refreshes the page (`useRefreshOnReturn`),
 *    which picks up changes made elsewhere, e.g. in the iOS app.
 */
export const DEFAULT_STALE_TIME_MS = 60_000;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: DEFAULT_STALE_TIME_MS,
      gcTime: 10 * 60_000,
      // Loaders surface errors (and the 401 redirect) themselves; a silent
      // retry would only delay them.
      retry: false,
      // Refreshing is driven by the router (loaders), not by observers.
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
  },
});

const SESSION_PATH = "/auth/me";

/** Key of a cached `GET /api{path}` for the session identified by `token`. */
export function apiQueryKey(path: string, token?: string | null): QueryKey {
  return ["api", token ?? "", path];
}

/**
 * Mark every cached API response stale. Called after each write: nearly every
 * mutation changes several derived reads (a maintenance entry moves odometer,
 * costs, intervals, stock, …), so targeted invalidation is easy to get wrong
 * and saves little in an app with few writes.
 *
 * The session lookup is exempt — a write does not change who is signed in, and
 * sign-in/out clear the cache altogether.
 */
export function invalidateApiCache(): void {
  void queryClient.invalidateQueries({
    predicate: (query) => query.queryKey[2] !== SESSION_PATH,
  });
}

/** Drop everything. Used when the signed-in user changes, and in tests. */
export function clearApiCache(): void {
  queryClient.clear();
}
