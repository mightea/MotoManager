import type { FirmwareInstallation } from "~/types/battery";

/** One line on how far a release has arrived. A board that cannot be judged is not called current. */
export function summarizeInstallations(installations: Pick<FirmwareInstallation, "updateAvailable">[]): string {
  const total = installations.length;
  if (total === 0) return "Noch hat keine App einen Monitor gemeldet.";
  const count = (state: boolean | null) => installations.filter((i) => i.updateAvailable === state).length;
  const parts = [
    { n: count(false), label: "aktuell" },
    { n: count(true), label: "mit älterer Version" },
    { n: count(null), label: "nicht beurteilbar" },
  ].filter((part) => part.n > 0);
  return `${total} ${total === 1 ? "Monitor" : "Monitore"}: ${parts.map((p) => `${p.n} ${p.label}`).join(", ")}.`;
}
