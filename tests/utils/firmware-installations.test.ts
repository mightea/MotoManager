import { describe, expect, it } from "vitest";
import { summarizeInstallations } from "~/utils/firmware-installations";

const boards = (...states: (boolean | null)[]) => states.map((updateAvailable) => ({ updateAvailable }));

describe("summarizeInstallations", () => {
  it("does not call a board with an unknown version current", () => {
    expect(summarizeInstallations(boards(null))).toBe("1 Monitor: 1 nicht beurteilbar.");
  });

  it("counts each state and leaves out empty ones", () => {
    expect(summarizeInstallations(boards(false, true, false, null))).toBe(
      "4 Monitore: 2 aktuell, 1 mit älterer Version, 1 nicht beurteilbar.",
    );
    expect(summarizeInstallations(boards(false))).toBe("1 Monitor: 1 aktuell.");
    expect(summarizeInstallations([])).toBe("Noch hat keine App einen Monitor gemeldet.");
  });
});
