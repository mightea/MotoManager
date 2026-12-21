import { cachedGet, fetchFromBackend } from "~/utils/backend";
import type { BatteryMonitor, BatteryMonitorWithLatest, BatteryType, TelemetryToken } from "~/types/battery";

/** Every monitor of the user with its latest reading, assigned or not. */
export async function getBatteryMonitors(token: string): Promise<BatteryMonitorWithLatest[]> {
  const response = await cachedGet<{ batteryMonitors: BatteryMonitorWithLatest[] }>("/battery-monitors", token);
  return response.batteryMonitors;
}

/** Changes only the keys that are passed; `motorcycleId: null` takes it off its bike. */
export async function updateBatteryMonitor(
  token: string,
  id: number,
  values: { motorcycleId?: number | null; name?: string | null; batteryType?: BatteryType | null },
): Promise<BatteryMonitor> {
  const response = await fetchFromBackend<{ batteryMonitor: BatteryMonitor }>(
    `/battery-monitors/${id}`,
    { method: "PUT", body: JSON.stringify(values) },
    token,
  );
  return response.batteryMonitor;
}

/** Deletes the monitor with its history. */
export async function deleteBatteryMonitor(token: string, id: number): Promise<void> {
  await fetchFromBackend<{ message: string }>(`/battery-monitors/${id}`, { method: "DELETE" }, token);
}

export async function getTelemetryTokens(token: string): Promise<TelemetryToken[]> {
  const response = await fetchFromBackend<{ telemetryTokens: TelemetryToken[] }>(
    "/settings/telemetry-tokens",
    {},
    token,
  );
  return response.telemetryTokens;
}

/** The returned `token` secret is shown once; the backend never returns it again. */
export async function createTelemetryToken(
  token: string,
  name: string,
): Promise<{ telemetryToken: TelemetryToken; token: string }> {
  return fetchFromBackend<{ telemetryToken: TelemetryToken; token: string }>(
    "/settings/telemetry-tokens",
    { method: "POST", body: JSON.stringify({ name }) },
    token,
  );
}

export async function revokeTelemetryToken(token: string, id: number): Promise<void> {
  await fetchFromBackend<{ message: string }>(`/settings/telemetry-tokens/${id}`, { method: "DELETE" }, token);
}
