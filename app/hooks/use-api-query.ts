import { useQuery } from "@tanstack/react-query";
import { fetchFromBackend } from "~/utils/backend";
import { getSessionToken } from "~/services/auth";
import { apiQueryKey } from "~/utils/query-client";

/**
 * Subscribe a component to `GET /api{path}` — for data that is only needed
 * once the user asks for it (a dialog, a picker), so it does not belong in the
 * route loader. Shares its cache entry with `cachedGet`. Pass `null` to wait.
 */
export function useApiQuery<T>(path: string | null) {
  const token = getSessionToken();
  return useQuery({
    queryKey: apiQueryKey(path ?? "", token),
    queryFn: () => fetchFromBackend<T>(path as string, {}, token),
    enabled: path != null,
  });
}
