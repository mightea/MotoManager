import { Form, Link, useActionData, useLoaderData, useNavigation, useRevalidator, useSubmit } from "react-router";
import { useState } from "react";
import { ArrowLeft, BatteryCharging, Cpu, KeyRound, Plus, Trash2, TriangleAlert, Upload } from "lucide-react";
import { requireUser } from "~/services/auth";
import {
  createTelemetryToken,
  deleteBatteryFirmware,
  deleteBatteryMonitor,
  getBatteryFirmware,
  getBatteryMonitors,
  getTelemetryTokens,
  revokeTelemetryToken,
  updateBatteryMonitor,
  uploadBatteryFirmware,
} from "~/services/battery";
import { ApiError, cachedGet } from "~/utils/backend";
import {
  BATTERY_TYPE_LABELS,
  batteryStatus,
  formatPercent,
  formatVoltage,
  getTelemetryUrl,
  isStale,
} from "~/utils/battery";
import { formatDate, formatDateTime, formatRelativeTime } from "~/utils/mcp";
import { Button } from "~/components/button";
import { CopyField } from "~/components/copy-field";
import { Modal } from "~/components/modal";
import { useConfirm } from "~/components/confirm-provider";
import type { BatteryMonitorWithLatest, BatteryType, TelemetryToken } from "~/types/battery";
import type { Motorcycle } from "~/types/db";
import type { Route } from "./+types/settings.battery-monitors";

export function meta() {
  return [
    { title: "Batteriemonitore - Moto Manager" },
    { name: "description", content: "moto-monitor Batteriemonitore verwalten." },
  ];
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const { token, user } = await requireUser(request);
  const isAdmin = user.role === "admin";
  const [monitors, telemetryTokens, motorcycles, firmware] = await Promise.all([
    getBatteryMonitors(token),
    getTelemetryTokens(token),
    cachedGet<{ motorcycles: Motorcycle[] }>("/motorcycles", token).then((r) => r.motorcycles),
    // Only admins manage the images; everyone else gets them through the app.
    isAdmin ? getBatteryFirmware(token) : Promise.resolve([]),
  ]);
  return { monitors, telemetryTokens, motorcycles, firmware, isAdmin };
}

function describeApiError(e: unknown, fallback: string): string {
  if (e instanceof ApiError) {
    if (e.status === 403) return "Im Support-Modus (Impersonation) nicht möglich.";
    if (e.status === 409) return "Maximal 20 aktive Tokens. Bitte zuerst einen widerrufen.";
    if (e.status === 404) return "Nicht gefunden.";
    if (e.message) return e.message;
  }
  return e instanceof Error && e.message ? e.message : fallback;
}

type ActionResult = { error: string } | { success: string } | { token: string; telemetryToken: TelemetryToken };

/** Board variants, as the monitor's device info numbers them. */
const FIRMWARE_HARDWARE: Record<number, string> = { 0: "DK mit Testplatine", 1: "Rev A" };

const BATTERY_TYPES = Object.keys(BATTERY_TYPE_LABELS) as BatteryType[];

export async function clientAction({ request }: Route.ClientActionArgs): Promise<ActionResult | null> {
  const { token } = await requireUser(request);
  const formData = await request.formData();
  const intent = formData.get("intent");

  if (intent === "createToken") {
    const name = String(formData.get("name") ?? "").trim();
    if (!name) return { error: "Name ist erforderlich." };
    if (name.length > 64) return { error: "Name darf höchstens 64 Zeichen lang sein." };
    try {
      return await createTelemetryToken(token, name);
    } catch (e) {
      return { error: describeApiError(e, "Token konnte nicht erstellt werden.") };
    }
  }

  if (intent === "uploadFirmware") {
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) return { error: "Bitte eine Firmware-Datei wählen." };
    try {
      const firmware = await uploadBatteryFirmware(token, file, {
        hardware: Number(formData.get("hardware") ?? 0) || 0,
        notes: String(formData.get("notes") ?? "").trim(),
      });
      return { success: `Firmware ${firmware.version} hochgeladen.` };
    } catch (e) {
      if (e instanceof ApiError && (e.status === 409 || e.status === 400) && e.message) return { error: e.message };
      if (e instanceof ApiError && e.status === 403) return { error: "Nur für Administratoren." };
      return { error: describeApiError(e, "Firmware konnte nicht hochgeladen werden.") };
    }
  }

  const id = Number(formData.get("id"));
  if (!id) return { error: "Ungültige ID." };

  if (intent === "deleteFirmware") {
    try {
      await deleteBatteryFirmware(token, id);
      return { success: "Firmware gelöscht." };
    } catch (e) {
      return { error: describeApiError(e, "Firmware konnte nicht gelöscht werden.") };
    }
  }

  if (intent === "revokeToken") {
    try {
      await revokeTelemetryToken(token, id);
      return { success: "Token widerrufen." };
    } catch (e) {
      return { error: describeApiError(e, "Token konnte nicht widerrufen werden.") };
    }
  }

  if (intent === "updateMonitor") {
    const motorcycleRaw = String(formData.get("motorcycleId") ?? "");
    const typeRaw = String(formData.get("batteryType") ?? "");
    const name = String(formData.get("name") ?? "").trim();
    try {
      await updateBatteryMonitor(token, id, {
        motorcycleId: motorcycleRaw === "" ? null : Number(motorcycleRaw),
        batteryType: BATTERY_TYPES.find((t) => t === typeRaw) ?? null,
        name: name === "" ? null : name,
      });
      return { success: "Monitor gespeichert." };
    } catch (e) {
      return { error: describeApiError(e, "Monitor konnte nicht gespeichert werden.") };
    }
  }

  if (intent === "deleteMonitor") {
    try {
      await deleteBatteryMonitor(token, id);
      return { success: "Monitor gelöscht." };
    } catch (e) {
      return { error: describeApiError(e, "Monitor konnte nicht gelöscht werden.") };
    }
  }

  return null;
}

const SECTION =
  "relative rounded-sm border border-base-300/70 bg-base-100 p-6 shadow-[0_1px_0_0_rgba(15,23,42,0.03),0_8px_24px_-12px_rgba(15,23,42,0.08)] dark:border-navy-700 dark:bg-navy-800";
const inputClass =
  "block w-full rounded-sm border border-base-300 bg-base-100 p-3 text-sm text-base-content shadow-[0_1px_0_0_rgba(15,23,42,0.04)] transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:placeholder-navy-500";
const fieldLabelClass =
  "font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-base-content/60 dark:text-navy-400";

export default function BatteryMonitorsSettings() {
  const { monitors, telemetryTokens, motorcycles, firmware, isAdmin } = useLoaderData<typeof clientLoader>();
  const actionData = useActionData<typeof clientAction>();
  const navigation = useNavigation();
  const revalidator = useRevalidator();
  const submit = useSubmit();
  const confirmDialog = useConfirm();

  const [createOpen, setCreateOpen] = useState(false);
  // The action result that was current when the dialog was last opened or
  // closed; anything newer belongs to the open dialog (see settings.api-tokens).
  const [seenAction, setSeenAction] = useState<ActionResult | null | undefined>(undefined);
  const freshAction = actionData !== seenAction ? actionData : null;

  const isSubmitting = navigation.state === "submitting";
  const isCreating = isSubmitting && navigation.formData?.get("intent") === "createToken";
  const isUploading = isSubmitting && navigation.formData?.get("intent") === "uploadFirmware";
  const telemetryUrl = getTelemetryUrl();

  const secret = createOpen && freshAction && "token" in freshAction ? freshAction : null;
  const formError = createOpen && freshAction && "error" in freshAction ? freshAction.error : null;
  const pageError = !createOpen && freshAction && "error" in freshAction ? freshAction.error : null;
  const pageSuccess = actionData && "success" in actionData ? actionData.success : null;

  const openCreate = () => {
    setSeenAction(actionData);
    setCreateOpen(true);
  };
  const closeCreate = () => {
    setSeenAction(actionData);
    setCreateOpen(false);
    revalidator.revalidate();
  };

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 p-4 pt-4 sm:pt-28 pb-20">
      <div className="flex items-center gap-4">
        <Link
          to="/settings"
          aria-label="Zurück zu den Einstellungen"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-secondary transition-colors hover:border-primary hover:text-primary dark:border-navy-700 dark:bg-navy-800 dark:text-navy-300 dark:hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="space-y-1">
          <span className="label-tag">
            <span>Integration</span>
          </span>
          <h1 className="font-display text-4xl uppercase leading-none tracking-wide text-base-content dark:text-white">
            Batteriemonitore
          </h1>
          <p className="text-secondary dark:text-navy-300">
            moto-monitor am Motorrad: Spannung, Ladezustand und Startverhalten der Batterie.
          </p>
        </div>
      </div>

      {pageError && (
        <div className="relative flex items-start gap-3 rounded-sm border border-error/30 bg-error/5 px-4 py-3 text-sm text-error dark:border-error/40 dark:bg-error/10">
          <span aria-hidden="true" className="absolute inset-y-2 left-0 w-[3px] rounded-r-sm bg-error" />
          <span className="pt-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] opacity-70">ERR</span>
          <span>{pageError}</span>
        </div>
      )}
      {pageSuccess && (
        <output className="relative flex items-start gap-3 rounded-sm border border-success/30 bg-success/5 px-4 py-3 text-sm text-success dark:border-success/40 dark:bg-success/10">
          <span aria-hidden="true" className="absolute inset-y-2 left-0 w-[3px] rounded-r-sm bg-success" />
          <span className="pt-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] opacity-70">OK</span>
          <span>{pageSuccess}</span>
        </output>
      )}

      {/* Monitors */}
      <section className={SECTION}>
        <SectionHeader
          icon={<BatteryCharging className="h-5 w-5" />}
          iconClass="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
          title="Monitore"
          subtitle="Ein Monitor erscheint hier, sobald ein Relais ihn zum ersten Mal meldet. Weise ihn dann einem Motorrad zu."
        />
        <div className="space-y-3">
          {monitors.map((monitor) => (
            <MonitorRow
              key={`${monitor.id}-${monitor.updatedAt}`}
              monitor={monitor}
              motorcycles={motorcycles}
              disabled={isSubmitting}
              onDelete={async () => {
                const ok = await confirmDialog({
                  title: "Monitor löschen?",
                  description: `„${monitor.name ?? monitor.identifier}“ und alle gespeicherten Messwerte werden gelöscht. Meldet ein Relais den Monitor weiterhin, erscheint er neu und ohne Verlauf.`,
                  confirmLabel: "Löschen",
                });
                if (!ok) return;
                submit({ intent: "deleteMonitor", id: String(monitor.id) }, { method: "post" });
              }}
            />
          ))}
          {monitors.length === 0 && (
            <p className="py-4 text-center text-sm text-secondary dark:text-navy-400">
              Noch kein Monitor gemeldet.
            </p>
          )}
        </div>
      </section>

      {/* Tokens */}
      <section className={SECTION}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <SectionHeader
            icon={<KeyRound className="h-5 w-5" />}
            iconClass="bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400"
            title="Relais-Tokens"
            subtitle="Für Geräte, die Messwerte weiterleiten. Ein solcher Token kann nur Messwerte senden, nichts lesen oder ändern."
            className="mb-0"
          />
          <Button type="button" variant="secondary" onClick={openCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Token erstellen
          </Button>
        </div>
        <div className="space-y-3">
          {telemetryTokens.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-navy-700 dark:bg-navy-900"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground dark:text-white">{t.name}</p>
                <p className="mt-0.5 font-mono text-xs text-base-content/70 dark:text-navy-300">{t.tokenPrefix}…</p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-secondary/60 dark:text-navy-500">
                  Erstellt am {formatDate(t.createdAt)} • Zuletzt verwendet:{" "}
                  <span title={t.lastUsedAt ? formatDateTime(t.lastUsedAt) : undefined}>
                    {formatRelativeTime(t.lastUsedAt)}
                  </span>
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                aria-label={`Token „${t.name}“ widerrufen`}
                disabled={isSubmitting}
                onClick={async () => {
                  const ok = await confirmDialog({
                    title: "Token widerrufen?",
                    description: `Das Relais „${t.name}“ kann ab sofort keine Messwerte mehr senden.`,
                    confirmLabel: "Widerrufen",
                  });
                  if (!ok) return;
                  submit({ intent: "revokeToken", id: String(t.id) }, { method: "post" });
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          {telemetryTokens.length === 0 && (
            <p className="py-4 text-center text-sm text-secondary dark:text-navy-400">Noch keine Relais-Tokens.</p>
          )}
        </div>
      </section>

      {/* Firmware (admins) */}
      {isAdmin && (
        <section className={SECTION}>
          <SectionHeader
            icon={<Cpu className="h-5 w-5" />}
            iconClass="bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400"
            title="Firmware"
            subtitle="Die App bietet jedem Monitor die neueste Version für seine Hardware an und lädt sie über Bluetooth."
          />
          <Form
            key={firmware.length}
            method="post"
            encType="multipart/form-data"
            className="mb-4 grid gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 sm:grid-cols-[1fr_13rem] dark:border-navy-700 dark:bg-navy-900"
          >
            <input type="hidden" name="intent" value="uploadFirmware" />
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
              <select id="firmware-hardware" name="hardware" defaultValue="0" className={inputClass}>
                {Object.entries(FIRMWARE_HARDWARE).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="firmware-notes" className={fieldLabelClass}>
                Was ist neu? (optional)
              </label>
              <input id="firmware-notes" name="notes" type="text" maxLength={1000} className={inputClass} />
            </div>
            <div className="flex justify-end sm:col-span-2">
              <Button type="submit" variant="secondary" isLoading={isUploading} disabled={isSubmitting}>
                <Upload className="mr-2 h-4 w-4" />
                Hochladen
              </Button>
            </div>
          </Form>
          <div className="space-y-3">
            {firmware.map((f) => (
              <div
                key={f.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-navy-700 dark:bg-navy-900"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground dark:text-white">
                    <span className="font-mono">{f.version}</span>
                    <span className="ml-2 text-secondary dark:text-navy-300">
                      {FIRMWARE_HARDWARE[f.hardware] ?? `Hardware ${f.hardware}`}
                    </span>
                  </p>
                  {f.notes && <p className="mt-0.5 text-sm text-base-content/80 dark:text-navy-200">{f.notes}</p>}
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-secondary/60 dark:text-navy-500">
                    {formatDate(f.createdAt)} • {Math.round(f.size / 1024)} KB
                    {f.fileName ? ` • ${f.fileName}` : ""}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  aria-label={`Firmware ${f.version} löschen`}
                  disabled={isSubmitting}
                  onClick={async () => {
                    const ok = await confirmDialog({
                      title: `Firmware ${f.version} löschen?`,
                      description: "Die App bietet diese Version dann nicht mehr an. Monitore, die sie schon haben, laufen weiter.",
                      confirmLabel: "Löschen",
                    });
                    if (!ok) return;
                    submit({ intent: "deleteFirmware", id: String(f.id) }, { method: "post" });
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
            {firmware.length === 0 && (
              <p className="py-4 text-center text-sm text-secondary dark:text-navy-400">Noch keine Firmware hochgeladen.</p>
            )}
          </div>
        </section>
      )}

      <Modal
        isOpen={createOpen}
        onClose={closeCreate}
        title={secret ? "Token erstellt" : "Relais-Token erstellen"}
        code={secret ? "SECRET" : "TOKEN"}
        description={
          secret ? "Kopiere den Token jetzt. Er wird nie wieder angezeigt." : "Ein Token pro Relais."
        }
      >
        {secret ? (
          <div className="space-y-5">
            <div className="flex items-start gap-3 rounded-sm border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-base-content dark:text-white">
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
              <p>
                <span className="font-semibold">Dieser Token wird nur einmal angezeigt.</span> Er kann später
                nicht mehr abgerufen werden, nur widerrufen.
              </p>
            </div>
            <div className="space-y-1.5">
              <span className={fieldLabelClass}>Token · {secret.telemetryToken.name}</span>
              <CopyField value={secret.token} label="Token" />
            </div>
            <div className="space-y-1.5">
              <span className={fieldLabelClass}>Adresse für Messwerte</span>
              <CopyField value={telemetryUrl} label="Telemetrie-URL" />
            </div>
            <div className="flex justify-end pt-2">
              <Button type="button" onClick={closeCreate}>
                Fertig
              </Button>
            </div>
          </div>
        ) : (
          <Form method="post" className="space-y-5">
            <input type="hidden" name="intent" value="createToken" />
            {formError && (
              <div className="relative flex items-start gap-3 rounded-sm border border-error/30 bg-error/5 px-4 py-3 text-sm text-error dark:border-error/40 dark:bg-error/10">
                <span aria-hidden="true" className="absolute inset-y-2 left-0 w-[3px] rounded-r-sm bg-error" />
                <span>{formError}</span>
              </div>
            )}
            <div className="space-y-1.5">
              <label htmlFor="telemetryTokenName" className={fieldLabelClass}>
                Name
              </label>
              <input
                type="text"
                name="name"
                id="telemetryTokenName"
                required
                maxLength={64}
                autoComplete="off"
                placeholder="z.B. Gateway Garage"
                className={inputClass}
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={closeCreate}>
                Abbrechen
              </Button>
              <Button type="submit" isLoading={isCreating}>
                Token erstellen
              </Button>
            </div>
          </Form>
        )}
      </Modal>
    </div>
  );
}

function SectionHeader({
  icon,
  iconClass,
  title,
  subtitle,
  className = "mb-4",
}: {
  icon: React.ReactNode;
  iconClass: string;
  title: string;
  subtitle: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`rounded-lg p-2 ${iconClass}`}>{icon}</div>
      <div>
        <h2 className="font-display text-xl uppercase tracking-wide text-base-content dark:text-white">{title}</h2>
        <p className="text-sm text-secondary dark:text-navy-300">{subtitle}</p>
      </div>
    </div>
  );
}

const TONE_BADGE = {
  success: "bg-success/10 text-success",
  warning: "bg-warning/15 text-warning",
  error: "bg-error/10 text-error",
  secondary: "bg-base-200 text-base-content/70 dark:bg-navy-700 dark:text-navy-200",
} as const;

function MonitorRow({
  monitor,
  motorcycles,
  disabled,
  onDelete,
}: {
  monitor: BatteryMonitorWithLatest;
  motorcycles: Motorcycle[];
  disabled: boolean;
  onDelete: () => void;
}) {
  const status = batteryStatus(monitor.latest, isStale(monitor.lastSeenAt));
  const fieldId = (name: string) => `monitor-${monitor.id}-${name}`;
  return (
    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-navy-700 dark:bg-navy-900">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <p className="truncate text-sm font-medium text-foreground dark:text-white">
            {monitor.name ?? monitor.identifier}
          </p>
          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${TONE_BADGE[status.tone]}`}>
            {status.label}
          </span>
          {monitor.motorcycleId == null && (
            <span className="inline-flex items-center rounded-full bg-warning/15 px-2.5 py-0.5 text-[11px] font-medium text-warning">
              Nicht zugewiesen
            </span>
          )}
        </div>
        <p className="font-numeric text-sm tabular-nums text-base-content dark:text-white">
          {formatVoltage(monitor.latest?.voltage)} · {formatPercent(monitor.latest?.stateOfCharge)}
        </p>
      </div>
      <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-secondary/60 dark:text-navy-500">
        <span className="font-mono normal-case">{monitor.identifier}</span> • Zuletzt gehört:{" "}
        <span title={monitor.lastSeenAt ? formatDateTime(monitor.lastSeenAt) : undefined}>
          {formatRelativeTime(monitor.lastSeenAt)}
        </span>
      </p>

      <Form method="post" className="mt-3 grid grid-cols-1 items-end gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
        <input type="hidden" name="intent" value="updateMonitor" />
        <input type="hidden" name="id" value={monitor.id} />
        <div className="space-y-1.5">
          <label htmlFor={fieldId("bike")} className={fieldLabelClass}>
            Motorrad
          </label>
          <select id={fieldId("bike")} name="motorcycleId" defaultValue={monitor.motorcycleId ?? ""} className={inputClass}>
            <option value="">Nicht zugewiesen</option>
            {motorcycles.map((m) => (
              <option key={m.id} value={m.id}>
                {m.make} {m.model}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor={fieldId("type")} className={fieldLabelClass}>
            Batterietyp
          </label>
          <select id={fieldId("type")} name="batteryType" defaultValue={monitor.batteryType ?? ""} className={inputClass}>
            <option value="">Unbekannt</option>
            {BATTERY_TYPES.map((type) => (
              <option key={type} value={type}>
                {BATTERY_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor={fieldId("name")} className={fieldLabelClass}>
            Name
          </label>
          <input
            id={fieldId("name")}
            type="text"
            name="name"
            maxLength={64}
            defaultValue={monitor.name ?? ""}
            autoComplete="off"
            className={inputClass}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button type="submit" variant="secondary" disabled={disabled}>
            Speichern
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-10 w-10 shrink-0 text-red-500 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
            aria-label={`Monitor „${monitor.name ?? monitor.identifier}“ löschen`}
            disabled={disabled}
            onClick={onDelete}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </Form>
    </div>
  );
}

export { RouteErrorBoundary as ErrorBoundary } from "~/components/route-error-boundary";
