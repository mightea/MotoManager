import { useEffect, useId, useRef, useState } from "react";
import { useFetcher } from "react-router";
import { Button } from "~/components/button";
import { FormattedTextEditor } from "~/components/formatted-text-editor";
import type { DistanceUnit, Issue, OdometerChange } from "~/types/db";
import { OdometerField } from "~/components/odometer-field";
import { DeleteConfirmationDialog } from "~/components/delete-confirmation-dialog";

export type IssueIntent = "createIssue" | "updateIssue" | "deleteIssue";

interface IssueFormProps {
  motorcycleId: number;
  defaultOdo?: number | null;
  odometerChanges?: OdometerChange[];
  odometerUnit?: DistanceUnit;
  initialIssue?: Issue | null;
  onSuccess: (intent: IssueIntent) => void;
  onCancel: () => void;
}

const priorityOptions = [
  { value: "high", label: "Hoch" },
  { value: "medium", label: "Mittel" },
  { value: "low", label: "Niedrig" },
];
const statusOptions: { value: Issue["status"]; label: string }[] = [
  { value: "new", label: "Offen" },
  { value: "in_progress", label: "In Arbeit" },
  { value: "done", label: "Erledigt" },
];

export function IssueForm({ motorcycleId, defaultOdo, odometerChanges, odometerUnit, initialIssue, onSuccess, onCancel }: IssueFormProps) {
  const fetcher = useFetcher<{ success?: boolean; intent?: IssueIntent }>();
  // Every dialog on the page stays mounted, and several forms have a "title",
  // "date" or "description" field — ids must be unique per form instance or
  // the labels attach to another dialog's input.
  const idPrefix = useId();
  const [today] = useState(() => new Date().toISOString().split("T")[0]);
  const isSubmitting = fetcher.state !== "idle";
  const hasHandledSuccessRef = useRef(false);
  const intent = initialIssue ? "updateIssue" : "createIssue";
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  useEffect(() => {
    if (fetcher.state === "submitting") {
      hasHandledSuccessRef.current = false;
    }
  }, [fetcher.state]);

  useEffect(() => {
    if (
      fetcher.state === "idle" &&
      !hasHandledSuccessRef.current &&
      fetcher.data &&
      typeof fetcher.data === "object" &&
      "success" in fetcher.data &&
      fetcher.data.success
    ) {
      hasHandledSuccessRef.current = true;
      onSuccess(fetcher.data.intent ?? intent);
    }
  }, [fetcher.state, fetcher.data, onSuccess, intent]);

  const handleDelete = () => {
    if (!initialIssue) return;
    const formData = new FormData();
    formData.append("intent", "deleteIssue");
    formData.append("issueId", String(initialIssue.id));
    formData.append("motorcycleId", String(motorcycleId));
    fetcher.submit(formData, { method: "post" });
    setConfirmDeleteOpen(false);
  };

  return (
    <fetcher.Form method="post" className="space-y-6">
      <input type="hidden" name="intent" value={intent} />
      <input type="hidden" name="motorcycleId" value={motorcycleId} />
      {initialIssue && <input type="hidden" name="issueId" value={initialIssue.id} />}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor={`${idPrefix}-date`}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-base-content/60 dark:text-navy-400"
          >
            Datum
          </label>
          <input
            suppressHydrationWarning
            type="date"
            name="date"
            id={`${idPrefix}-date`}
            defaultValue={initialIssue?.date ?? today}
            className="block w-full rounded-sm border border-base-300 bg-base-100 p-3 text-sm text-base-content shadow-[0_1px_0_0_rgba(15,23,42,0.04)] transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:placeholder-navy-500 dark:[color-scheme:dark]"
          />
        </div>
        <OdometerField
          storedOdo={initialIssue?.odo}
          storedDate={initialIssue?.date}
          defaultOdo={defaultOdo}
          odometerChanges={odometerChanges}
          unit={odometerUnit}
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor={`${idPrefix}-status`}
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-base-content/60 dark:text-navy-400"
        >
          Status
        </label>
        <select
          id={`${idPrefix}-status`}
          name="status"
          defaultValue={initialIssue?.status ?? "new"}
          className="block w-full rounded-sm border border-base-300 bg-base-100 p-3 text-sm text-base-content shadow-[0_1px_0_0_rgba(15,23,42,0.04)] transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:placeholder-navy-500"
        >
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor={`${idPrefix}-priority`}
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-base-content/60 dark:text-navy-400"
        >
          Priorität
        </label>
        <select
          id={`${idPrefix}-priority`}
          name="priority"
          defaultValue={initialIssue?.priority ?? "medium"}
          className="block w-full rounded-sm border border-base-300 bg-base-100 p-3 text-sm text-base-content shadow-[0_1px_0_0_rgba(15,23,42,0.04)] transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:placeholder-navy-500"
        >
          {priorityOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor={`${idPrefix}-title`}
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-base-content/60 dark:text-navy-400"
        >
          Titel
        </label>
        <input
          type="text"
          id={`${idPrefix}-title`}
          name="title"
          required
          maxLength={200}
          placeholder="z. B. Ölverlust am Motor"
          defaultValue={initialIssue?.title ?? ""}
          className="block w-full rounded-sm border border-base-300 bg-base-100 p-3 text-sm text-base-content shadow-[0_1px_0_0_rgba(15,23,42,0.04)] transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 dark:border-navy-700 dark:bg-navy-900 dark:text-white dark:placeholder-navy-500"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor={`${idPrefix}-description`}
          className="flex items-baseline justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-base-content/60 dark:text-navy-400"
        >
          <span>Beschreibung</span>
          <span className="font-mono text-[11px] font-normal normal-case tracking-normal text-base-content/70 dark:text-navy-500">optional</span>
        </label>
        <FormattedTextEditor
          id={`${idPrefix}-description`}
          initialDescription={initialIssue?.description}
          initialMarkup={initialIssue?.descriptionMarkup}
          placeholder="Weitere Details (optional)..."
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {initialIssue && (
          <Button
            type="button"
            variant="destructive"
            onClick={() => setConfirmDeleteOpen(true)}
            disabled={isSubmitting}
          >
            Löschen
          </Button>
        )}
        <div className="flex flex-1 items-center justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onCancel}>
            Abbrechen
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            Speichern
          </Button>
        </div>
      </div>
      {confirmDeleteOpen && (
        <DeleteConfirmationDialog
          isOpen={confirmDeleteOpen}
          title="Mangel löschen"
          description="Dieser Mangel wird dauerhaft entfernt. Möchtest du fortfahren?"
          onCancel={() => setConfirmDeleteOpen(false)}
          onConfirm={handleDelete}
          confirmDisabled={isSubmitting}
          cancelDisabled={isSubmitting}
        />
      )}
    </fetcher.Form>
  );
}
