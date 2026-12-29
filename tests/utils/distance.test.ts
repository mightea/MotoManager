import { describe, expect, it } from "vitest";
import {
  distanceInputText,
  distanceInputToKm,
  formatDistance,
  formatDistanceWithKm,
  fromKm,
  toKm,
} from "~/utils/distance";

describe("distance conversion", () => {
  it("leaves kilometres alone", () => {
    expect(toKm(48000, "km")).toBe(48000);
    expect(fromKm(1703.5, undefined)).toBe(1703.5);
    expect(formatDistance(48000, undefined)).toBe("48’000 km");
    expect(formatDistanceWithKm(48000, "km")).toBe("48’000 km");
  });

  it("brings whole miles back unchanged", () => {
    expect(toKm(48000, "mi")).toBe(77249);
    const broken = [];
    for (let miles = 0; miles <= 300_000; miles++) if (fromKm(toKm(miles, "mi"), "mi") !== miles) broken.push(miles);
    expect(broken).toEqual([]);
  });

  it("formats miles with the kilometres alongside", () => {
    expect(formatDistance(77249, "mi")).toBe("48’000 mi");
    expect(formatDistanceWithKm(77249, "mi")).toBe("48’000 mi · 77’249 km");
  });
});

describe("distance inputs", () => {
  it("keeps a stored value the user did not touch", () => {
    // 102 km shows as 63 mi, which on its own would convert to 101 km.
    expect(distanceInputText(102, "mi")).toBe("63");
    expect(distanceInputToKm("63", "mi", 102)).toBe("102");
    expect(distanceInputToKm("63", "mi", null)).toBe("101");
    expect(distanceInputToKm("64", "mi", 102)).toBe("103");
  });

  it("passes empty text through", () => {
    expect(distanceInputText(null, "mi")).toBe("");
    expect(distanceInputToKm("", "mi", 102)).toBe("");
    expect(distanceInputToKm("120", "km", 100)).toBe("120");
  });
});
