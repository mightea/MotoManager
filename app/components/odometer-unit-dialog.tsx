import { useState } from "react";
import { Form } from "react-router";
import { Button } from "./button";
import { Modal } from "./modal";
import type { DistanceUnit } from "~/types/db";
import { formatDistance } from "~/utils/distance";
import { formatNumber } from "~/utils/numberUtils";

interface OdometerUnitDialogProps {
  isOpen: boolean;
  onClose: () => void;
  motorcycleId: number;
  /** The bike's current unit; the dialog switches to the other one. */
  unit: DistanceUnit;
  /** Latest stored reading (km), used as the example. */
  lastKnownOdo: number;
  onSubmit?: () => void;
}

/**
 * Switches a bike between a km and a mile instrument. Stored distances are
 * kilometres; on the way to miles the user says whether the existing numbers
 * really are, or were mile readings typed into the km fields.
 */
export function OdometerUnitDialog({ isOpen, onClose, motorcycleId, unit, lastKnownOdo, onSubmit }: OdometerUnitDialogProps) {
  const toMiles = unit !== "mi";
  const [convert, setConvert] = useState<"" | "false" | "true">("");
  const close = () => {
    setConvert("");
    onClose();
  };
  const asIs = `${formatNumber(lastKnownOdo)} km`;
  const options = [
    {
      value: "false" as const,
      title: "Kilometer",
      text: `Die Werte bleiben gespeichert und werden in Meilen angezeigt: ${asIs} erscheint als ${formatDistance(lastKnownOdo, "mi")}.`,
    },
    {
      value: "true" as const,
      title: "Meilen",
      text: `Die Zahlen wurden vom Meilentacho abgelesen: aus ${asIs} wird ${formatNumber(lastKnownOdo)} mi. Alle Stände werden einmalig umgerechnet und der Verbrauch neu berechnet.`,
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={close}
      title={toMiles ? "Auf Meilen umstellen" : "Auf Kilometer umstellen"}
      description={
        toMiles
          ? "Der Tacho dieses Motorrads zählt Meilen. Eingaben und Anzeigen wechseln auf Meilen."
          : "Eingaben und Anzeigen wechseln auf Kilometer. Gespeicherte Werte ändern sich nicht."
      }
    >
      <Form
        method="post"
        className="space-y-5"
        onSubmit={() => {
          setConvert("");
          onSubmit?.();
        }}
      >
        <input type="hidden" name="intent" value="setOdometerUnit" />
        <input type="hidden" name="motorcycleId" value={motorcycleId} />
        <input type="hidden" name="unit" value={toMiles ? "mi" : "km"} />
        {toMiles && (
          <fieldset className="space-y-2">
            <legend className="mb-2 text-sm font-semibold text-base-content dark:text-white">
              Was sind die bisher erfassten Stände?
            </legend>
            {options.map((option) => (
              <label
                key={option.value}
                htmlFor={`convert-readings-${option.value}`}
                className="flex cursor-pointer gap-3 border border-base-300 p-3 has-[:checked]:border-primary has-[:checked]:bg-primary/10 dark:border-navy-700"
              >
                <input
                  type="radio"
                  id={`convert-readings-${option.value}`}
                  aria-labelledby={`convert-readings-${option.value}-title`}
                  aria-describedby={`convert-readings-${option.value}-text`}
                  name="convertReadings"
                  value={option.value}
                  required
                  checked={convert === option.value}
                  onChange={() => setConvert(option.value)}
                  className="mt-1 h-4 w-4 shrink-0 border-base-300 text-primary focus:ring-primary"
                />
                <span>
                  <span id={`convert-readings-${option.value}-title`} className="block text-sm font-semibold text-base-content dark:text-white">{option.title}</span>
                  <span id={`convert-readings-${option.value}-text`} className="block text-[13px] text-base-content/70 dark:text-navy-300">{option.text}</span>
                </span>
              </label>
            ))}
          </fieldset>
        )}
        {convert === "true" && (
          <output className="block border border-warning/40 bg-warning/10 px-3 py-2.5 text-[13px] text-base-content dark:text-white">
            Das Umrechnen lässt sich nicht rückgängig machen. Synchronisiere vorher alle iPhones und iPads, damit dort keine
            Einträge mehr ausstehen.
          </output>
        )}
        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="ghost" onClick={close} className="w-full sm:w-auto">
            Abbrechen
          </Button>
          <Button type="submit" disabled={toMiles && convert === ""} className="w-full sm:w-auto">
            Umstellen
          </Button>
        </div>
      </Form>
    </Modal>
  );
}
