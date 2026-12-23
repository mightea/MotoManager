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

export interface HistoryRange {
  days: number;
  label: string;
  description: string;
}

/** Shortest first. */
export const HISTORY_RANGES: HistoryRange[] = [
  { days: 1, label: "24 h", description: "letzte 24 Stunden" },
  { days: 7, label: "7 T", description: "letzte 7 Tage" },
  { days: 30, label: "30 T", description: "letzte 30 Tage" },
  { days: 90, label: "90 T", description: "letzte 90 Tage" },
  { days: 365, label: "1 J", description: "letztes Jahr" },
];

export const MAX_HISTORY_DAYS = HISTORY_RANGES[HISTORY_RANGES.length - 1].days;
export const DEFAULT_HISTORY_DAYS = 30;

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

/**
 * The ranges worth offering: up to the first one that holds the whole
 * history. A longer one would show the same readings, only averaged more.
 */
export function availableRanges(firstReadingAt: string | null | undefined, now: number = Date.now()): HistoryRange[] {
  const first = firstReadingAt ? new Date(firstReadingAt).getTime() : NaN;
  if (isNaN(first)) return [];
  const covering = HISTORY_RANGES.findIndex((range) => now - first <= range.days * DAY_MS);
  return covering === -1 ? HISTORY_RANGES : HISTORY_RANGES.slice(0, covering + 1);
}

/**
 * The range to open with: 30 days, less if the history is shorter, and more
 * if the last reading is older than that (a bike in storage).
 */
export function defaultHistoryDays(
  firstReadingAt: string | null | undefined,
  lastReadingAt: string | null | undefined,
  now: number = Date.now(),
): number {
  const ranges = availableRanges(firstReadingAt, now);
  if (ranges.length === 0) return DEFAULT_HISTORY_DAYS;
  const longest = ranges[ranges.length - 1].days;
  const last = lastReadingAt ? new Date(lastReadingAt).getTime() : NaN;
  if (now - last > DEFAULT_HISTORY_DAYS * DAY_MS) return longest;
  return Math.min(longest, DEFAULT_HISTORY_DAYS);
}

const TICK_HOURS = [0.25, 0.5, 1, 2, 3, 6, 12];
const TICK_DAYS = [1, 2, 7, 14, 30, 60];

/** Round local times (quarter hours to days) between two times, at most about `max`. */
export function timeTicks(from: number, to: number, max = 7): number[] {
  const span = to - from;
  if (!(span > 0)) return [];
  const ticks: number[] = [];
  const midnight = new Date(from);
  midnight.setHours(0, 0, 0, 0);

  const hours = TICK_HOURS.find((step) => span / (step * HOUR_MS) <= max);
  if (hours != null) {
    // Through the local calendar, so ticks stay on round hours when the clocks change.
    for (let i = 0; ; i++) {
      const tick = new Date(midnight);
      tick.setMinutes(i * hours * 60);
      const time = tick.getTime();
      if (time > to) break;
      if (time >= from && time !== ticks[ticks.length - 1]) ticks.push(time);
    }
    return ticks;
  }

  const days = TICK_DAYS.find((step) => span / (step * DAY_MS) <= max) ?? TICK_DAYS[TICK_DAYS.length - 1];
  const tick = midnight;
  if (tick.getTime() < from) tick.setDate(tick.getDate() + 1);
  for (; tick.getTime() <= to; tick.setDate(tick.getDate() + days)) ticks.push(tick.getTime());
  return ticks;
}

const VOLTAGE_STEPS = [0.1, 0.2, 0.5, 1, 2, 5, 10];
/** A flat line stays flat: the axis never spans less than this. */
const MIN_VOLTAGE_SPAN = 0.5;

/** Evenly spaced round voltages that enclose all values; the outer two bound the axis. */
export function voltageTicks(min: number, max: number): number[] {
  const padding = Math.max(0, MIN_VOLTAGE_SPAN - (max - min)) / 2;
  const low = min - padding;
  const high = max + padding;
  const step = VOLTAGE_STEPS.find((s) => (high - low) / s <= 5) ?? VOLTAGE_STEPS[VOLTAGE_STEPS.length - 1];
  const first = Math.floor(low / step + 1e-6);
  const last = Math.ceil(high / step - 1e-6);
  return Array.from({ length: last - first + 1 }, (_, i) => Number(((first + i) * step).toFixed(1)));
}

const tickDayFormatter = new Intl.DateTimeFormat("de-CH", { day: "2-digit", month: "2-digit" });
const tickTimeFormatter = new Intl.DateTimeFormat("de-CH", { hour: "2-digit", minute: "2-digit" });

/** The date at midnight, otherwise the time: a day boundary reads as one. */
export function formatTimeTick(time: number): string {
  const date = new Date(time);
  const isMidnight = date.getHours() === 0 && date.getMinutes() === 0;
  return (isMidnight ? tickDayFormatter : tickTimeFormatter).format(date);
}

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
