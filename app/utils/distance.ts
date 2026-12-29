import type { DistanceUnit } from "~/types/db";
import { formatNumber } from "~/utils/numberUtils";

/**
 * Every stored distance is in kilometres. A bike whose instrument counts miles
 * (`odometerUnit: "mi"`) is shown and edited in miles; these helpers convert
 * at that edge and nowhere else.
 */

const KM_PER_MILE = 1.609344;

/** A distance in the bike's unit, in whole units. */
export function fromKm(km: number, unit: DistanceUnit | undefined): number {
  return unit === "mi" ? Math.round(km / KM_PER_MILE) : km;
}

/**
 * Whole kilometres for a distance in the bike's unit. Whole miles survive the
 * round trip: `fromKm(toKm(x))` is always `x`.
 */
export function toKm(value: number, unit: DistanceUnit | undefined): number {
  return unit === "mi" ? Math.round(value * KM_PER_MILE) : value;
}

/** "48’000 mi" / "77’249 km" for a stored kilometre value. */
export function formatDistance(km: number, unit: DistanceUnit | undefined): string {
  return `${formatNumber(Math.round(fromKm(km, unit)))} ${unit ?? "km"}`;
}

/** Like `formatDistance`, with the kilometres added on a mile bike. */
export function formatDistanceWithKm(km: number, unit: DistanceUnit | undefined): string {
  return unit === "mi" ? `${formatDistance(km, "mi")} · ${formatDistance(km, "km")}` : formatDistance(km, unit);
}

/** What an input shows for a stored kilometre value. */
export function distanceInputText(km: number | null | undefined, unit: DistanceUnit | undefined): string {
  return typeof km === "number" ? String(fromKm(km, unit)) : "";
}

/**
 * Kilometres to store for an input's text, as a form value ("" when empty).
 * Text the user left as it was keeps the stored value: a reading recorded in
 * km is usually not a whole number of miles, and re-saving must not move it.
 */
export function distanceInputToKm(
  text: string,
  unit: DistanceUnit | undefined,
  storedKm?: number | null,
): string {
  if (typeof storedKm === "number" && text === distanceInputText(storedKm, unit)) return String(storedKm);
  const value = Number(text);
  if (text.trim() === "" || !Number.isFinite(value)) return text;
  return String(toKm(value, unit));
}
