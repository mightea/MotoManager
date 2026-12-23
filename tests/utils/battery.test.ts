import { describe, expect, it } from "vitest";
import {
  availableRanges,
  batteryState,
  batteryStatus,
  crankRating,
  defaultHistoryDays,
  formatPercent,
  formatTimeTick,
  formatVoltage,
  isStale,
  stateSpans,
  timeTicks,
  voltageTicks,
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

describe("history ranges", () => {
  const now = Date.parse("2026-12-20T12:00:00Z");
  const ago = (days: number) => new Date(now - days * 86_400_000).toISOString();
  const offered = (days: number) => availableRanges(ago(days), now).map((range) => range.days);

  it("offers no range beyond the one that holds the whole history", () => {
    expect(offered(0.5)).toEqual([1]);
    expect(offered(3)).toEqual([1, 7]);
    expect(offered(20)).toEqual([1, 7, 30]);
    expect(offered(500)).toEqual([1, 7, 30, 90, 365]);
    expect(availableRanges(undefined, now)).toEqual([]);
  });

  it("opens with 30 days, or less while the history is short", () => {
    expect(defaultHistoryDays(ago(0.5), ago(0), now)).toBe(1);
    expect(defaultHistoryDays(ago(3), ago(0), now)).toBe(7);
    expect(defaultHistoryDays(ago(20), ago(0), now)).toBe(30);
    expect(defaultHistoryDays(ago(200), ago(0), now)).toBe(30);
    expect(defaultHistoryDays(undefined, undefined, now)).toBe(30);
  });

  it("reaches back far enough if the last reading is old", () => {
    expect(defaultHistoryDays(ago(80), ago(45), now)).toBe(90);
  });
});

describe("timeTicks", () => {
  const at = (day: number, hour = 0, minute = 0) => new Date(2026, 11, day, hour, minute).getTime();

  it("lands on round local hours within a day", () => {
    expect(timeTicks(at(20, 9, 10), at(20, 14, 20))).toEqual([10, 11, 12, 13, 14].map((hour) => at(20, hour)));
  });

  it("lands on midnights over several days", () => {
    expect(timeTicks(at(14, 9), at(20, 14))).toEqual([15, 16, 17, 18, 19, 20].map((day) => at(day)));
  });

  it("stays at a readable number for every range", () => {
    for (const days of [0.05, 1, 3, 7, 30, 90, 365]) {
      const count = timeTicks(at(1, 5), at(1, 5) + days * 86_400_000).length;
      expect(count).toBeGreaterThanOrEqual(3);
      expect(count).toBeLessThanOrEqual(8);
    }
    expect(timeTicks(at(1), at(1))).toEqual([]);
  });

  it("names the day at midnight and the time otherwise", () => {
    expect(formatTimeTick(at(20))).toBe("20.12.");
    expect(formatTimeTick(at(20, 6))).toBe("06:00");
  });
});

describe("voltageTicks", () => {
  it("uses round, even steps around the values", () => {
    expect(voltageTicks(12.38, 14.2)).toEqual([12, 12.5, 13, 13.5, 14, 14.5]);
    expect(voltageTicks(9.8, 14.4)).toEqual([9, 10, 11, 12, 13, 14, 15]);
  });

  it("does not blow up a flat line", () => {
    const ticks = voltageTicks(12.6, 12.6);
    expect(ticks[ticks.length - 1] - ticks[0]).toBeGreaterThanOrEqual(0.5);
  });
});
