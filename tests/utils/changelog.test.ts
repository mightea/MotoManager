import { describe, expect, it } from "vitest";
import { parseChangelog } from "~/utils/changelog";

describe("parseChangelog", () => {
  it("collects dash lines into lists and keeps other lines as paragraphs", () => {
    expect(parseChangelog("Mehr Laufzeit.\n\n- Funkt seltener\n* Schläft tiefer\nDanke!")).toEqual([
      { kind: "text", text: "Mehr Laufzeit." },
      { kind: "list", items: ["Funkt seltener", "Schläft tiefer"] },
      { kind: "text", text: "Danke!" },
    ]);
  });

  it("does not take a negative number for a point and has nothing for no notes", () => {
    expect(parseChangelog("-5 °C sind jetzt kein Fehler mehr")).toEqual([
      { kind: "text", text: "-5 °C sind jetzt kein Fehler mehr" },
    ]);
    expect(parseChangelog(null)).toEqual([]);
    expect(parseChangelog(" \n ")).toEqual([]);
  });
});
