import { prefetchGet } from "~/utils/backend";
import { getSessionToken } from "~/services/auth";

/**
 * API reads behind the app's main pages, keyed by route. Hovering or focusing a
 * link to one of them warms the query cache so the page's loader finds its data
 * ready. (`<Link prefetch="intent">` only preloads the route's code here: the
 * loaders are client loaders, which the router does not prefetch.)
 *
 * This is a best-effort list, not a contract — a path missing here just loads
 * on navigation as before; a path the page no longer reads costs one request.
 */
const PAGE_READS: { pattern: RegExp; paths: (match: RegExpMatchArray) => string[] }[] = [
  {
    pattern: /^\/$/,
    paths: () => ["/home", "/model-series", "/settings"],
  },
  {
    pattern: /^\/motorcycle\/[^/]+\/(\d+)\/?$/,
    paths: ([, id]) => [
      `/motorcycles/${id}`,
      "/settings",
      "/locations",
      "/expenses",
      "/model-series",
      "/parts",
      "/part-consumptions",
    ],
  },
  {
    pattern: /^\/parts\/?$/,
    paths: () => [
      "/parts",
      "/model-series",
      "/storage-locations",
      "/part-stocks",
      "/part-consumptions",
      "/motorcycles",
    ],
  },
  { pattern: /^\/documents\/?$/, paths: () => ["/documents", "/motorcycles"] },
  { pattern: /^\/fleet-expenses\/?$/, paths: () => ["/expenses", "/motorcycles"] },
  { pattern: /^\/fleet-stats\/?$/, paths: () => ["/stats/fleet"] },
  { pattern: /^\/map\/?$/, paths: () => ["/map"] },
];

/** API paths the page at `href` reads; empty for pages without an entry. */
export function pageReads(href: string): string[] {
  const pathname = href.split(/[?#]/)[0];
  for (const { pattern, paths } of PAGE_READS) {
    const match = pathname.match(pattern);
    if (match) return paths(match);
  }
  return [];
}

/** Warm the query cache for the page at `href`. No-op when signed out. */
export function prefetchPage(href: string): void {
  const token = getSessionToken();
  if (!token) return;
  for (const path of pageReads(href)) {
    void prefetchGet(path, token);
  }
}
