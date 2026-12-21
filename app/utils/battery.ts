import { getBackendUrl } from "~/config";
import type { BatteryEventKind, BatteryReading, BatteryType } from "~/types/battery";

export const BATTERY_TYPE_LABELS: Record<BatteryType, string> = {
  leadAcid: "Blei-Säure",
  agm: "AGM",
  lifepo4: "LiFePO4",
};

export const BATTERY_EVENT_LABELS: Record<BatteryEventKind, string> = {
  crank: "Motorstart",
  rideStart: "Motor läuft",
  rideEnd: "Motor aus",
  chargeStart: "Ladegerät angeschlossen",
  chargeEnd: "Ladegerät getrennt",
};

export const HISTORY_RANGES: { days: number; label: string }[] = [
  { days: 7, label: "7 T" },
  { days: 30, label: "30 T" },
  { days: 90, label: "90 T" },
  { days: 365, label: "1 J" },
];

/** Where relays post readings. */
export function getTelemetryUrl(): string {
  return `${getBackendUrl()}/api/telemetry/battery`;
}

/** A parked board is relayed every 15 minutes; after an hour of silence the bike is away or the relay is down. */
const STALE_AFTER_MS = 60 * 60 * 1000;

export function isStale(lastSeenAt: string | null | undefined, now: number = Date.now()): boolean {
  if (!lastSeenAt) return true;
  const t = new Date(lastSeenAt).getTime();
  return isNaN(t) || now - t > STALE_AFTER_MS;
}

export type BatteryState = "running" | "onCharger" | "parked";

type Flags = Pick<BatteryReading, "isRunning" | "isCharging">;

/** The board reports "charging" both for the alternator and for an external charger. */
export function batteryState(reading: Flags): BatteryState {
  if (reading.isRunning) return "running";
  if (reading.isCharging) return "onCharger";
  return "parked";
}

export const BATTERY_STATE_LABELS: Record<BatteryState, string> = {
  running: "Motor läuft",
  onCharger: "Am Ladegerät",
  parked: "Geparkt",
};

export type BatteryTone = "success" | "warning" | "error" | "secondary";

export interface BatteryStatus {
  tone: BatteryTone;
  label: string;
}

type StatusInput = Pick<
  BatteryReading,
  "isRunning" | "isCharging" | "isLow" | "isCold" | "isOvervoltage" | "stateOfCharge"
>;

/**
 * One line for the card header, worst finding first. A stale reading is not
 * judged: the bike may simply be out of the relay's range.
 */
export function batteryStatus(latest: StatusInput | null, stale: boolean): BatteryStatus {
  if (!latest) return { tone: "secondary", label: "Noch keine Messwerte" };
  if (stale) return { tone: "secondary", label: "Kein Signal" };
  if (latest.isOvervoltage) return { tone: "error", label: "Überspannung" };
  if (latest.isLow) return { tone: "error", label: "Batterie schwach" };
  if (latest.isCold) return { tone: "warning", label: "Kalt und entladen" };
  const state = batteryState(latest);
  if (state === "parked" && latest.stateOfCharge != null && latest.stateOfCharge < 75) {
    return { tone: "warning", label: "Ladegerät anschliessen" };
  }
  return { tone: "success", label: BATTERY_STATE_LABELS[state] };
}

export type CrankRating = "good" | "weak" | "replace";

export const CRANK_RATING_LABELS: Record<CrankRating, string> = {
  good: "gut",
  weak: "schwach",
  replace: "Batterie ersetzen",
};

/**
 * The board's default rating at 20 °C for lead-acid and AGM (>= 10.0 V good,
 * below 9.6 V replace). LiFePO4 has no rating yet.
 */
export function crankRating(voltage: number | null | undefined, type: BatteryType | null | undefined): CrankRating | null {
  if (voltage == null || type === "lifepo4") return null;
  if (voltage >= 10.0) return "good";
  if (voltage >= 9.6) return "weak";
  return "replace";
}

const voltageFormatter = new Intl.NumberFormat("de-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const temperatureFormatter = new Intl.NumberFormat("de-CH", { maximumFractionDigits: 0 });

export function formatVoltage(value: number | null | undefined): string {
  return value == null ? "–" : `${voltageFormatter.format(value)} V`;
}

export function formatPercent(value: number | null | undefined): string {
  return value == null ? "–" : `${Math.round(value)} %`;
}

export function formatTemperature(value: number | null | undefined): string {
  return value == null ? "–" : `${temperatureFormatter.format(value)} °C`;
}

export interface StateSpan {
  state: Exclude<BatteryState, "parked">;
  /** Epoch milliseconds. */
  from: number;
  to: number;
}

/**
 * Stretches of the history spent on a charger or with the engine running,
 * for shading the chart. A stretch lasts until the first later point in
 * another state; one that is still on at the end stops at the last point.
 */
export function stateSpans(points: { recordedAt: string; isRunning: boolean | null; isCharging: boolean | null }[]): StateSpan[] {
  const spans: StateSpan[] = [];
  let open: StateSpan | null = null;
  for (const point of points) {
    const time = new Date(point.recordedAt).getTime();
    if (isNaN(time)) continue;
    const state = batteryState(point);
    if (open) {
      open.to = time;
      if (open.state === state) continue;
      spans.push(open);
      open = null;
    }
    if (state !== "parked") open = { state, from: time, to: time };
  }
  if (open) spans.push(open);
  return spans;
}
