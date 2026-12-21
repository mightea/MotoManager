import { describe, expect, it } from "vitest";
import {
  batteryState,
  batteryStatus,
  crankRating,
  formatPercent,
  formatVoltage,
  isStale,
  stateSpans,
} from "~/utils/battery";

const parked = {
  isRunning: false,
  isCharging: false,
  isLow: false,
  isCold: false,
  isOvervoltage: false,
  stateOfCharge: 90,
};

describe("isStale", () => {
  const now = Date.parse("2026-12-20T12:00:00Z");

  it("accepts a reading from the last hour", () => {
    expect(isStale("2026-12-20T11:30:00Z", now)).toBe(false);
  });

  it("flags older, missing and unreadable times", () => {
    expect(isStale("2026-12-20T10:30:00Z", now)).toBe(true);
    expect(isStale(null, now)).toBe(true);
    expect(isStale("gestern", now)).toBe(true);
  });
});

describe("batteryState", () => {
  it("tells the alternator from an external charger", () => {
    expect(batteryState({ isRunning: true, isCharging: true })).toBe("running");
    expect(batteryState({ isRunning: false, isCharging: true })).toBe("onCharger");
    expect(batteryState({ isRunning: false, isCharging: false })).toBe("parked");
    expect(batteryState({ isRunning: null, isCharging: null })).toBe("parked");
  });
});

describe("batteryStatus", () => {
  it("reports the state of a healthy battery", () => {
    expect(batteryStatus(parked, false)).toEqual({ tone: "success", label: "Geparkt" });
    expect(batteryStatus({ ...parked, isCharging: true }, false).label).toBe("Am Ladegerät");
  });

  it("puts the worst finding first", () => {
    expect(batteryStatus({ ...parked, isLow: true, isCold: true }, false)).toEqual({
      tone: "error",
      label: "Batterie schwach",
    });
    expect(batteryStatus({ ...parked, isOvervoltage: true, isLow: true }, false).label).toBe("Überspannung");
    expect(batteryStatus({ ...parked, isCold: true }, false).tone).toBe("warning");
  });

  it("suggests the charger below 75 % only while parked", () => {
    expect(batteryStatus({ ...parked, stateOfCharge: 60 }, false).label).toBe("Ladegerät anschliessen");
    expect(batteryStatus({ ...parked, stateOfCharge: 60, isCharging: true }, false).label).toBe("Am Ladegerät");
    expect(batteryStatus({ ...parked, stateOfCharge: 60, isRunning: true }, false).label).toBe("Motor läuft");
  });

  it("does not judge a stale or missing reading", () => {
    expect(batteryStatus({ ...parked, isLow: true }, true)).toEqual({ tone: "secondary", label: "Kein Signal" });
    expect(batteryStatus(null, true).label).toBe("Noch keine Messwerte");
  });
});

describe("crankRating", () => {
  it("uses the board's lead-acid limits", () => {
    expect(crankRating(10.2, "agm")).toBe("good");
    expect(crankRating(10.0, "leadAcid")).toBe("good");
    expect(crankRating(9.8, null)).toBe("weak");
    expect(crankRating(9.5, "agm")).toBe("replace");
  });

  it("has no rating for LiFePO4 or without a crank", () => {
    expect(crankRating(9.0, "lifepo4")).toBeNull();
    expect(crankRating(null, "agm")).toBeNull();
  });
});

describe("formatting", () => {
  it("formats values and gaps", () => {
    expect(formatVoltage(12.7)).toBe("12.70 V");
    expect(formatVoltage(null)).toBe("–");
    expect(formatPercent(84.6)).toBe("85 %");
  });
});

describe("stateSpans", () => {
  const point = (time: string, isRunning: boolean, isCharging: boolean) => ({
    recordedAt: `2026-12-20T${time}:00Z`,
    isRunning,
    isCharging,
  });
  const at = (time: string) => Date.parse(`2026-12-20T${time}:00Z`);

  it("finds rides and charger sessions and leaves parked time out", () => {
    const spans = stateSpans([
      point("08:00", false, false),
      point("09:00", true, true),
      point("09:30", true, true),
      point("10:00", false, false),
      point("12:00", false, true),
      point("14:00", false, true),
    ]);
    expect(spans).toEqual([
      { state: "running", from: at("09:00"), to: at("10:00") },
      { state: "onCharger", from: at("12:00"), to: at("14:00") },
    ]);
  });

  it("switches straight from running to the charger", () => {
    const spans = stateSpans([point("09:00", true, true), point("10:00", false, true), point("11:00", false, false)]);
    expect(spans.map((s) => s.state)).toEqual(["running", "onCharger"]);
    expect(spans[0].to).toBe(at("10:00"));
    expect(spans[1]).toEqual({ state: "onCharger", from: at("10:00"), to: at("11:00") });
  });

  it("returns nothing for a parked bike", () => {
    expect(stateSpans([point("09:00", false, false), point("10:00", false, false)])).toEqual([]);
  });
});
