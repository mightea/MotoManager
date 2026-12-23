import { cachedGet, fetchFromBackend } from "~/utils/backend";
import {
  type ApiToken,
  type ApiTokenScope,
  type AppUpgradeSettings,
  type CurrencySetting,
  type McpAuditEntry,
  type Location,
  type LocationType,
  type NewCurrencySetting,
  type NewLocation,
  type NewUserSettings,
  type OauthConsentInfo,
  type OauthConsentRequest,
  type OauthConsentResponse,
  type UserSettings,
} from "~/types/db";


// Exchange rates change at most daily (server-side refresh).
const CURRENCIES_STALE_TIME_MS = 5 * 60_000;

export async function getUserSettings(token: string, _userId: number) {
  const response = await cachedGet<{ settings: UserSettings }>("/settings", token);
  return response.settings;
}

export async function updateUserSettings(
  token: string,
  _userId: number,
  values: Partial<Omit<NewUserSettings, "id" | "userId" | "updatedAt">>,
) {
  const response = await fetchFromBackend<{ settings: UserSettings }>("/settings", {
    method: "PUT",
    body: JSON.stringify(values),
  }, token);
  return response.settings;
}

export async function getLocations(token: string, _userId: number) {
  const response = await cachedGet<{ locations: Location[] }>("/locations", token);
  return response.locations;
}

/**
 * Proximity search for locations that have coordinates, nearest-first. Unlike
 * `getLocations` this is intentionally NOT cached: the result depends on
 * the caller's live coordinates, so caching by token alone would return a stale
 * neighbourhood for a different position.
 */
export async function getNearbyLocations(
  token: string,
  { lat, lon, radius, type }: { lat: number; lon: number; radius: number; type: LocationType },
): Promise<Location[]> {
  const response = await fetchFromBackend<{ locations: Location[] }>(
    `/locations?types=${type}&lat=${lat}&lon=${lon}&radius=${radius}`,
    {},
    token,
  );
  return response.locations;
}

export async function createLocation(token: string, values: NewLocation) {
  const response = await fetchFromBackend<{ location: Location }>("/locations", {
    method: "POST",
    body: JSON.stringify(values),
  }, token);
  return response.location;
}

export async function getCurrencies() {
  const response = await cachedGet<{ currencies: CurrencySetting[] }>("/currencies", null, {
    staleTime: CURRENCIES_STALE_TIME_MS,
  });
  return response.currencies;
}

export async function getAppUpgradeSettings(token: string) {
  const response = await fetchFromBackend<{ appUpgrade: AppUpgradeSettings }>(
    "/admin/app-upgrade",
    {},
    token,
  );
  return response.appUpgrade;
}

export async function updateAppUpgradeSettings(
  token: string,
  values: Partial<Pick<AppUpgradeSettings, "softUpgradeBuild" | "hardUpgradeBuild">>,
) {
  const response = await fetchFromBackend<{ appUpgrade: AppUpgradeSettings }>(
    "/admin/app-upgrade",
    {
      method: "PUT",
      body: JSON.stringify(values),
    },
    token,
  );
  return response.appUpgrade;
}

export async function createCurrencySetting(
  token: string,
  values: NewCurrencySetting,
) {
  const response = await fetchFromBackend<{ currency: CurrencySetting }>("/admin/currencies", {
    method: "POST",
    body: JSON.stringify(values),
  }, token);
  return response.currency;
}

export async function updateLocation(
  token: string,
  locationId: number,
  _userId: number,
  values: Partial<NewLocation>,
) {
  const response = await fetchFromBackend<{ location: Location }>(`/locations/${locationId}`, {
    method: "PUT",
    body: JSON.stringify(values),
  }, token);
  return response.location;
}

export async function deleteLocation(
  token: string,
  locationId: number,
  _userId: number,
) {
  const result = await fetchFromBackend<{ message: string }>(`/locations/${locationId}`, {
    method: "DELETE",
  }, token);
  return result;
}

/**
 * Merge duplicate locations into a canonical one. The backend re-points every
 * referencing row (maintenance entries, location markers, storage places) at
 * `canonicalId` and then deletes the duplicates — so links are preserved rather
 * than detached the way a plain delete would.
 */
export async function mergeLocations(
  token: string,
  canonicalId: number,
  duplicateIds: number[],
) {
  const result = await fetchFromBackend<{ merged: number; canonicalId: number }>(
    "/locations/merge",
    {
      method: "POST",
      body: JSON.stringify({ canonicalId, duplicateIds }),
    },
    token,
  );
  return result;
}

export async function updateCurrencySetting(
  token: string,
  currencyId: number,
  values: Partial<NewCurrencySetting>,
) {
  const response = await fetchFromBackend<{ currency: CurrencySetting }>(`/admin/currencies/${currencyId}`, {
    method: "PUT",
    body: JSON.stringify(values),
  }, token);
  return response.currency;
}

export interface CurrencyRefreshResult {
  currencies: CurrencySetting[];
  /** Codes whose rate was refetched. */
  updated: string[];
  /** Codes whose rate could not be fetched; those rows are unchanged. */
  failed: { code: string; error: string }[];
}

/** Refetch every non-base exchange rate now (admin only). */
export async function refreshCurrencyRates(token: string) {
  const result = await fetchFromBackend<Partial<CurrencyRefreshResult>>(
    "/admin/currencies/refresh",
    { method: "POST" },
    token,
  );
  return {
    currencies: result.currencies ?? [],
    updated: result.updated ?? [],
    failed: result.failed ?? [],
  } satisfies CurrencyRefreshResult;
}

export async function deleteCurrencySetting(
  token: string,
  currencyId: number,
) {
  const result = await fetchFromBackend<{ message: string }>(`/admin/currencies/${currencyId}`, {
    method: "DELETE",
  }, token);
  return result;
}

// ---------------------------------------------------------------------------
// Personal API tokens (MCP). Intentionally NOT cached: the list must
// reflect a creation/revocation immediately, and the audit log is live data.
// ---------------------------------------------------------------------------

/** Active (non-revoked) API tokens of the current user. */
export async function getApiTokens(token: string): Promise<ApiToken[]> {
  const response = await fetchFromBackend<{ apiTokens: ApiToken[] }>(
    "/settings/api-tokens",
    {},
    token,
  );
  return response.apiTokens;
}

/**
 * Create a token. The returned `token` secret is shown exactly once — the
 * backend never returns it again.
 */
export async function createApiToken(
  token: string,
  values: { name: string; scope?: ApiTokenScope; expiresInDays?: number; firmwareAccess?: boolean },
): Promise<{ apiToken: ApiToken; token: string }> {
  return fetchFromBackend<{ apiToken: ApiToken; token: string }>(
    "/settings/api-tokens",
    { method: "POST", body: JSON.stringify(values) },
    token,
  );
}

export async function revokeApiToken(token: string, id: number): Promise<{ message: string }> {
  return fetchFromBackend<{ message: string }>(
    `/settings/api-tokens/${id}`,
    { method: "DELETE" },
    token,
  );
}

/** Newest-first MCP tool invocations of the current user (max 200). */
export async function getMcpAuditLog(token: string, limit = 50): Promise<McpAuditEntry[]> {
  const response = await fetchFromBackend<{ entries: McpAuditEntry[] }>(
    `/settings/mcp-audit?limit=${limit}`,
    {},
    token,
  );
  return response.entries;
}

/** Verified client details for the OAuth consent page. 404 when the client is
 *  unknown or the redirect URI is not registered for it. */
export async function getOauthConsent(
  token: string,
  clientId: string,
  redirectUri: string,
): Promise<OauthConsentInfo> {
  const params = new URLSearchParams({ clientId, redirectUri });
  return fetchFromBackend<OauthConsentInfo>(`/oauth/consent?${params.toString()}`, {}, token);
}

/** Records the user's allow/deny decision; the backend builds the redirect. */
export async function submitOauthConsent(
  token: string,
  body: OauthConsentRequest,
): Promise<OauthConsentResponse> {
  return fetchFromBackend<OauthConsentResponse>(
    "/oauth/consent",
    { method: "POST", body: JSON.stringify(body) },
    token,
  );
}
