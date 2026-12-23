/** Battery telemetry from moto-monitor boards (`/api/battery-monitors`, `/api/motorcycles/{id}/battery`). */

export type BatteryType = "leadAcid" | "agm" | "lifepo4";
export type BatterySource = "homeAssistant" | "ios" | "gateway" | "other";

export interface BatteryReading {
  id: number;
  monitorId: number;
  /** UTC, ISO 8601. */
  recordedAt: string;
  voltage: number;
  stateOfCharge: number | null;
  temperature: number | null;
  /** Lowest voltage of the last valid crank; null before the first one. */
  crankMinimum: number | null;
  isRunning: boolean | null;
  isCharging: boolean | null;
  isLow: boolean | null;
  isCold: boolean | null;
  isOvervoltage: boolean | null;
  rssi: number | null;
  source: BatterySource;
}

export interface BatteryMonitor {
  id: number;
  /** null until the monitor is assigned to a motorcycle. */
  motorcycleId: number | null;
  /** What the relay knows the board by: its Bluetooth address or a chosen name. */
  identifier: string;
  name: string | null;
  batteryType: BatteryType | null;
  firmwareVersion: string | null;
  lastSeenAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BatteryMonitorWithLatest extends BatteryMonitor {
  latest: BatteryReading | null;
}

/** One averaged bucket of the history. */
export interface BatteryHistoryPoint {
  recordedAt: string;
  voltage: number;
  voltageMin: number;
  voltageMax: number;
  stateOfCharge: number | null;
  temperature: number | null;
  isRunning: boolean | null;
  isCharging: boolean | null;
}

export type BatteryEventKind = "crank" | "rideStart" | "rideEnd" | "chargeStart" | "chargeEnd";

export interface BatteryEvent {
  id: number;
  monitorId: number;
  kind: BatteryEventKind;
  occurredAt: string;
  /** Crank minimum for `crank`, otherwise null. */
  voltage: number | null;
}

export interface MotorcycleBattery {
  monitor: BatteryMonitor | null;
  latest: BatteryReading | null;
  days: number;
  readings: BatteryHistoryPoint[];
  /** Newest first. */
  events: BatteryEvent[];
}

export interface TelemetryToken {
  id: number;
  name: string;
  tokenPrefix: string;
  createdAt: string;
  lastUsedAt: string | null;
  revokedAt: string | null;
}

/** A firmware image for moto-monitor boards, as the server lists it. */
export interface BatteryFirmware {
  id: number;
  /** Board variant from the monitor's device info (0 = DK with test board). */
  hardware: number;
  version: string;
  fileName: string | null;
  size: number;
  sha256: string;
  notes: string | null;
  createdAt: string;
  /** null for a draft, which only admins see. */
  publishedAt: string | null;
  /** false when the server has no key to check signatures against. */
  signatureVerified: boolean;
}
