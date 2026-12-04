import { Link, type LinkProps } from "react-router";
import { usePrefetchIntent } from "~/hooks/use-prefetch-intent";

/**
 * A `<Link>` that preloads its target on intent: the route's code (the
 * router's `prefetch="intent"`) and the data its loader reads (query cache).
 * Only for string targets, which is what the prefetch map is keyed by.
 */
export function PrefetchLink({ to, ...props }: Omit<LinkProps, "to" | "prefetch"> & { to: string }) {
  const intent = usePrefetchIntent(to);
  return <Link to={to} prefetch="intent" {...props} {...intent} />;
}
