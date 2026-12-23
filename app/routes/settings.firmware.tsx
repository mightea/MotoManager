import { Form, Link, useActionData, useLoaderData, useNavigation, useSubmit } from "react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Cpu, Pencil, ShieldAlert, ShieldCheck, Trash2, Upload } from "lucide-react";
import { requireAdmin, requireUser } from "~/services/auth";
import {
  deleteBatteryFirmware,
  getBatteryFirmware,
  getFirmwareInstallations,
  updateBatteryFirmware,
  uploadBatteryFirmware,
} from "~/services/battery";
import { parseChangelog } from "~/utils/changelog";
import { formatDate, formatDateTime, formatRelativeTime } from "~/utils/mcp";
import { Button } from "~/components/button";
import { useConfirm } from "~/components/confirm-provider";
import type { BatteryFirmware, FirmwareInstallation } from "~/types/battery";
import type { Route } from "./+types/settings.firmware";

export function meta() {
  return [
    { title: "Monitor-Firmware - Moto Manager" },
    { name: "description", content: "Firmware für moto-monitor hochladen und verteilen." },
  ];
}

/** Board variants, as the monitor's device info numbers them. */
const HARDWARE: Record<number, string> = { 0: "DK mit Testplatine", 1: "Rev A" };
const MAX_NOTES = 4000;
const NOTES_PLACEHOLDER = "- Erkennt den Motorstart zuverlässiger\n- Braucht geparkt weniger Strom";

const hardwareLabel = (hardware: number) => HARDWARE[hardware] ?? `Hardware ${hardware}`;

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const { user, token } = await requireUser(request);
  requireAdmin(user);
  const [firmware, installations] = await Promise.all([getBatteryFirmware(token), getFirmwareInstallations(token)]);
  return { firmware, installations };
}

type ActionResult = { error: string } | { success: string };

export async function clientAction({ request }: Route.ClientActionArgs): Promise<ActionResult | null> {
  const { user, token } = await requireUser(request);
  requireAdmin(user);
  const formData = await request.formData();
  const intent = formData.get("intent");
  const notes = String(formData.get("notes") ?? "").trim();

  try {
    if (intent === "upload") {
      const file = formData.get("file");
      if (!(file instanceof File) || file.size === 0) return { error: "Bitte eine Firmware-Datei wählen." };
      const hardware = formData.get("hardware");
      if (!hardware) return { error: "Bitte die Hardware wählen." };
      const created = await uploadBatteryFirmware(token, file, { hardware: Number(hardware), notes, draft: true });
      return { success: `Firmware ${created.version} als Entwurf gespeichert. Nutzer sehen sie erst nach dem Veröffentlichen.` };
    }

    const id = Number(formData.get("id"));
    if (!id) return { error: "Ungültige ID." };
    if (intent === "publish") {
      const updated = await updateBatteryFirmware(token, id, { isPublished: true });
      return { success: `Firmware ${updated.version} ist veröffentlicht.` };
    }
    if (intent === "withdraw") {
      const updated = await updateBatteryFirmware(token, id, { isPublished: false });
      return { success: `Firmware ${updated.version} ist zurückgezogen.` };
    }
    if (intent === "saveNotes") {
      await updateBatteryFirmware(token, id, { notes });
      return { success: "Änderungen gespeichert." };
    }
    if (intent === "delete") {
      await deleteBatteryFirmware(token, id);
      return { success: "Firmware gelöscht." };
    }
  } catch (e) {
    return { error: e instanceof Error && e.message ? e.message : "Das hat nicht geklappt." };
  }
  return null;
}

const SECTION =
  "relative rounded-sm border border-base-300/70 bg-base-100 p-6 shadow-[0_1px_0_0_rgba(15,23,42,0.03),0_8px_24px_-12px_rgba(15,23,42,0.08)] dark:border-navy-700 dark:bg-navy-800";
const inputClass =
  "block w-full rounded-sm border border-base-300 bg-base-100 p-3 text-sm text-base-content shadow-[0_1px_0_0_rgba(15,23,42,0.04)] transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:placeholder-navy-500";
const fieldLabelClass =
  "font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-base-content/60 dark:text-navy-400";
const headingClass = "font-display text-xl uppercase tracking-wide text-base-content dark:text-white";

export default function FirmwareSettings() {
  const { firmware, installations } = useLoaderData<typeof clientLoader>();
  const actionData = useActionData<typeof clientAction>();
  const navigation = useNavigation();
  const submit = useSubmit();
  const confirmDialog = useConfirm();

  const isSubmitting = navigation.state !== "idle" && navigation.formData != null;
  const isUploading = isSubmitting && navigation.formData?.get("intent") === "upload";

  // The buttons sit further down than the message their action leads to.
  const messageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (actionData) messageRef.current?.scrollIntoView({ block: "center" });
  }, [actionData]);

  // The list comes newest first, so the first published image of a board
  // variant is the one the app offers.
  const offered = new Set<number>();
  const seen = new Set<number>();
  for (const f of firmware) {
    if (f.publishedAt && !seen.has(f.hardware)) {
      seen.add(f.hardware);
      offered.add(f.id);
    }
  }

  const run = async (
    f: BatteryFirmware,
    intent: "publish" | "withdraw" | "delete",
    question: { title: string; description: string; confirmLabel: string },
  ) => {
    if (await confirmDialog(question)) submit({ intent, id: String(f.id) }, { method: "post" });
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 p-4 pt-4 pb-20 sm:pt-10">
      <div className="flex items-center gap-4">
        <Link
          to="/settings/admin"
          aria-label="Zurück zum Admin-Bereich"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-secondary transition-colors hover:border-primary hover:text-primary dark:border-navy-700 dark:bg-navy-800 dark:text-navy-300 dark:hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="space-y-1">
          <span className="label-tag">
            <span>Admin</span>
          </span>
          <h1 className="font-display text-4xl uppercase leading-none tracking-wide text-base-content dark:text-white">
            Monitor-Firmware
          </h1>
          <p className="text-secondary dark:text-navy-300">
            Die App bietet jedem moto-monitor die neueste veröffentlichte Version für seine Hardware an.
          </p>
        </div>
      </div>

      <div ref={messageRef} className="empty:hidden">
        {actionData && "error" in actionData && (
          <div
            role="alert"
            className="rounded-sm border border-error/30 bg-error/5 px-4 py-3 text-sm text-error dark:border-error/40 dark:bg-error/10"
          >
            {actionData.error}
          </div>
        )}
        {actionData && "success" in actionData && (
          <output className="block rounded-sm border border-success/30 bg-success/5 px-4 py-3 text-sm text-success dark:border-success/40 dark:bg-success/10">
            {actionData.success}
          </output>
        )}
      </div>

      <section className={SECTION} aria-labelledby="upload-h">
        <h2 id="upload-h" className={`${headingClass} mb-4`}>
          Neue Version
        </h2>
        {/* A stored image empties the form. */}
        <Form
          key={firmware.length}
          method="post"
          encType="multipart/form-data"
          className="grid gap-4 sm:grid-cols-[1fr_13rem]"
        >
          <input type="hidden" name="intent" value="upload" />
          <div className="space-y-1.5">
            <label htmlFor="firmware-file" className={fieldLabelClass}>
              Signiertes Image (zephyr.signed.bin)
            </label>
            <input
              id="firmware-file"
              name="file"
              type="file"
              accept=".bin,application/octet-stream"
              required
              className={`${inputClass} file:mr-3 file:rounded-sm file:border-0 file:bg-primary/10 file:px-3 file:py-1 file:text-sm file:font-medium file:text-primary`}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="firmware-hardware" className={fieldLabelClass}>
              Hardware
            </label>
            {/* No default: the image does not say which board it is for. */}
            <select id="firmware-hardware" name="hardware" defaultValue="" required className={inputClass}>
              <option value="" disabled>
                Bitte wählen
              </option>
              {Object.entries(HARDWARE).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <label htmlFor="firmware-notes" className={fieldLabelClass}>
              Was ist neu? (eine Änderung pro Zeile, erscheint in der App)
            </label>
            <textarea
              id="firmware-notes"
              name="notes"
              rows={4}
              maxLength={MAX_NOTES}
              placeholder={NOTES_PLACEHOLDER}
              className={inputClass}
            />
          </div>
          <div className="flex justify-end sm:col-span-2">
            <Button type="submit" isLoading={isUploading} disabled={isSubmitting}>
              <Upload className="mr-2 h-4 w-4" />
              Als Entwurf hochladen
            </Button>
          </div>
        </Form>
      </section>

      <InstallationsSection installations={installations} />

      <section className={SECTION} aria-labelledby="versions-h">
        <h2 id="versions-h" className={`${headingClass} mb-4`}>
          Versionen
        </h2>
        <ul className="space-y-3">
          {firmware.map((f) => (
            <FirmwareRow
              key={f.id}
              firmware={f}
              isOffered={offered.has(f.id)}
              disabled={isSubmitting}
              onPublish={() =>
                run(f, "publish", {
                  title: `Firmware ${f.version} veröffentlichen?`,
                  description:
                    `Alle Nutzer mit „${hardwareLabel(f.hardware)}“ und einer älteren Version bekommen sie in der App angeboten.` +
                    (f.notes ? "" : " Es ist noch nicht beschrieben, was neu ist.") +
                    (f.signatureVerified
                      ? ""
                      : " Die Signatur ist nicht geprüft: Ist das Image falsch signiert, lehnen die Monitore es ab."),
                  confirmLabel: "Veröffentlichen",
                })
              }
              onWithdraw={() =>
                run(f, "withdraw", {
                  title: `Firmware ${f.version} zurückziehen?`,
                  description: "Die App bietet sie nicht mehr an. Monitore, die sie schon haben, behalten sie.",
                  confirmLabel: "Zurückziehen",
                })
              }
              onDelete={() =>
                run(f, "delete", {
                  title: `Firmware ${f.version} löschen?`,
                  description: "Das Image wird endgültig vom Server gelöscht.",
                  confirmLabel: "Löschen",
                })
              }
            />
          ))}
        </ul>
        {firmware.length === 0 && (
          <p className="py-4 text-center text-sm text-secondary dark:text-navy-400">Noch keine Firmware hochgeladen.</p>
        )}
      </section>
    </div>
  );
}

/** Which version the users' boards run, for judging whether a release has arrived. */
function InstallationsSection({ installations }: { installations: FirmwareInstallation[] }) {
  const outdated = installations.filter((i) => i.updateAvailable).length;
  return (
    <section className={SECTION} aria-labelledby="installations-h">
      <h2 id="installations-h" className={headingClass}>
        Installiert
      </h2>
      <p className="mb-4 text-sm text-secondary dark:text-navy-300">
        {installations.length === 0
          ? "Noch hat keine App einen Monitor gemeldet."
          : `${installations.length} ${installations.length === 1 ? "Monitor" : "Monitore"}, ${
              outdated === 0 ? "keiner" : outdated
            } mit einer älteren Version als der angebotenen.`}
      </p>
      {installations.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-base-300/70 dark:border-navy-700">
                {["Nutzer", "Motorrad", "Version", "Gemeldet"].map((label) => (
                  <th key={label} scope="col" className={`${fieldLabelClass} py-2 pr-4`}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-base-300/50 dark:divide-navy-700/60">
              {installations.map((i) => (
                <tr key={i.monitorId} className="align-top text-base-content dark:text-white">
                  <td className="py-2.5 pr-4">{i.userName || i.username}</td>
                  <td className="py-2.5 pr-4">
                    {i.motorcycle ?? <span className="text-secondary dark:text-navy-400">Nicht zugewiesen</span>}
                    {i.monitorName && (
                      <span className="block text-xs text-secondary dark:text-navy-400">{i.monitorName}</span>
                    )}
                  </td>
                  <td className="py-2.5 pr-4">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      {i.firmwareVersion ? (
                        <span className="font-mono">{i.firmwareVersion}</span>
                      ) : (
                        <span className="text-secondary dark:text-navy-400">Unbekannt</span>
                      )}
                      {i.updateAvailable && (
                        <span className="rounded-full bg-warning/15 px-2.5 py-0.5 text-[11px] text-warning">
                          Update auf {i.latestVersion}
                        </span>
                      )}
                    </span>
                    {i.hardware != null && (
                      <span className="block text-xs text-secondary dark:text-navy-400">{hardwareLabel(i.hardware)}</span>
                    )}
                  </td>
                  <td
                    className="whitespace-nowrap py-2.5 text-secondary dark:text-navy-300"
                    title={i.firmwareReportedAt ? formatDateTime(i.firmwareReportedAt) : undefined}
                  >
                    {formatRelativeTime(i.firmwareReportedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function Changelog({ notes }: { notes: string }) {
  return (
    <div className="mt-3 space-y-1.5 text-sm text-base-content/80 dark:text-navy-200">
      {parseChangelog(notes).map((block) =>
        block.kind === "text" ? (
          <p key={block.text}>{block.text}</p>
        ) : (
          <ul key={block.items.join()} className="list-disc space-y-1 pl-5 marker:text-primary">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}

function FirmwareRow({
  firmware: f,
  isOffered,
  disabled,
  onPublish,
  onWithdraw,
  onDelete,
}: {
  firmware: BatteryFirmware;
  isOffered: boolean;
  disabled: boolean;
  onPublish: () => void;
  onWithdraw: () => void;
  onDelete: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const status = !f.publishedAt
    ? { label: "Entwurf", tone: "bg-warning/15 text-warning" }
    : isOffered
      ? { label: "Wird angeboten", tone: "bg-success/10 text-success" }
      : { label: "Ältere Version", tone: "bg-base-200 text-base-content/70 dark:bg-navy-700 dark:text-navy-200" };

  return (
    <li className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-navy-700 dark:bg-navy-900">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-foreground dark:text-white">
            <Cpu className="h-4 w-4 text-secondary dark:text-navy-400" aria-hidden="true" />
            <span className="font-mono">{f.version}</span>
            <span className="text-secondary dark:text-navy-300">{hardwareLabel(f.hardware)}</span>
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] ${status.tone}`}>{status.label}</span>
          </p>
          <p className="flex flex-wrap items-center gap-x-1.5 text-xs text-secondary dark:text-navy-300">
            {f.signatureVerified ? (
              <>
                <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" /> Signatur geprüft
              </>
            ) : (
              <>
                <ShieldAlert className="h-3.5 w-3.5 text-warning" aria-hidden="true" /> Signatur nicht geprüft
              </>
            )}
            <span>• {Math.round(f.size / 1024)} KB</span>
            <span>
              •{" "}
              {f.publishedAt ? (
                <span title={formatDateTime(f.publishedAt)}>veröffentlicht am {formatDate(f.publishedAt)}</span>
              ) : (
                <span title={formatDateTime(f.createdAt)}>hochgeladen am {formatDate(f.createdAt)}</span>
              )}
            </span>
          </p>
        </div>
        <div className="flex items-center gap-1">
          {f.publishedAt ? (
            <Button type="button" variant="secondary" size="sm" disabled={disabled} onClick={onWithdraw}>
              Zurückziehen
            </Button>
          ) : (
            <Button type="button" size="sm" disabled={disabled} onClick={onPublish}>
              Veröffentlichen
            </Button>
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            aria-label={`Was ist neu in ${f.version} bearbeiten`}
            aria-expanded={editing}
            disabled={disabled}
            onClick={() => setEditing(!editing)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          {/* A published image has to be withdrawn before it can be deleted. */}
          {!f.publishedAt && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
              aria-label={`Firmware ${f.version} löschen`}
              disabled={disabled}
              onClick={onDelete}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
      {editing ? (
        <Form method="post" className="mt-3 space-y-2" onSubmit={() => setEditing(false)}>
          <input type="hidden" name="intent" value="saveNotes" />
          <input type="hidden" name="id" value={f.id} />
          <label htmlFor={`notes-${f.id}`} className={fieldLabelClass}>
            Was ist neu?
          </label>
          <textarea
            id={`notes-${f.id}`}
            name="notes"
            rows={6}
            maxLength={MAX_NOTES}
            placeholder={NOTES_PLACEHOLDER}
            defaultValue={f.notes ?? ""}
            className={inputClass}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" size="sm" onClick={() => setEditing(false)}>
              Abbrechen
            </Button>
            <Button type="submit" size="sm" disabled={disabled}>
              Speichern
            </Button>
          </div>
        </Form>
      ) : f.notes ? (
        <Changelog notes={f.notes} />
      ) : (
        <p className="mt-3 text-sm italic text-secondary dark:text-navy-400">
          Noch nicht beschrieben, was neu ist.
        </p>
      )}
    </li>
  );
}

export { RouteErrorBoundary as ErrorBoundary } from "~/components/route-error-boundary";
