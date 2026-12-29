import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { ImportRoadTripDialog } from "~/components/import-roadtrip-dialog";
import { OdometerChangeDialog } from "~/components/odometer-change-dialog";
import type { MaintenanceRecord } from "~/types/db";

// The test DOM has no modal dialogs.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; };
});
afterEach(cleanup);

const noop = () => {};

const CSV = `FUEL RECORDS
Odometer (mi),Trip Distance,Date,Fill Amount,Fill Units,Price per Unit,Total Price,Partial Fill,L/100 km,Note,Octane,Location,Payment,Conditions,Reset,Categories,Flags,Currency Code,Currency Rate,Latitude,Longitude,ID,Trip Comp Fuel Economy,Trip Comp Avg. Speed,Trip Comp Temperature,Trip Comp Drive Time,Tank Number
48000,,"2019-6-15 9:51",10.4,L,1.66,17.26,,,,,,,,Reset,,9,,1,47.041214,9.432396,2,,,,,0
48150,150,"2019-7-6 15:20",12,L,1.67,20.04,,,,,,,,,,0,,1,47.367582,8.494134,4,,,,,0
`;

async function dropCsv() {
  const input = document.querySelector<HTMLInputElement>("input[type=file]")!;
  fireEvent.change(input, { target: { files: [new File([CSV], "trip.csv", { type: "text/csv" })] } });
  await screen.findByText(/48.150 (mi|km)/);
}

describe("ImportRoadTripDialog", () => {
  it("follows the form's unit and hands over kilometres", async () => {
    const onImport = vi.fn();
    const dialog = (unit: "km" | "mi") => (
      <ImportRoadTripDialog isOpen onClose={noop} onImport={onImport} odometerUnit={unit} />
    );
    const { rerender } = render(dialog("km"));
    rerender(dialog("mi"));
    expect(screen.getByLabelText<HTMLSelectElement>("Tachostände in der Datei").value).toBe("mi");

    await dropCsv();
    fireEvent.click(screen.getByRole("button", { name: /importieren/i }));
    expect(onImport.mock.calls[0][0].map((entry: { odo: number }) => entry.odo)).toEqual([77249, 77490]);
  });

  it("finds duplicates by their stored kilometres and re-checks when the unit changes", async () => {
    const onImport = vi.fn();
    const existing = [
      { id: 1, type: "fuel", date: "2019-06-15", odo: 77249, fuelAmount: 10.4 },
    ] as MaintenanceRecord[];
    render(
      <ImportRoadTripDialog isOpen onClose={noop} onImport={onImport} existingMaintenance={existing} odometerUnit="km" />,
    );
    await dropCsv();
    fireEvent.change(screen.getByLabelText("Tachostände in der Datei"), { target: { value: "mi" } });
    fireEvent.click(screen.getByRole("button", { name: /importieren/i }));
    expect(onImport.mock.calls[0][0].map((entry: { odo: number }) => entry.odo)).toEqual([77490]);
  });
});

describe("OdometerChangeDialog on a mile bike", () => {
  const change = {
    id: 7, motorcycleId: 1, date: "2020-06-01", readingBefore: 102, readingAfter: 0,
    offset: 102, kind: "replacement" as const, createdAt: "", updatedAt: "",
  };

  async function submitted(edit: () => void) {
    const action = vi.fn(async ({ request }: { request: Request }) => {
      const form = await request.formData();
      return [form.getAll("readingBefore"), form.getAll("readingAfter")];
    });
    const Stub = createRoutesStub([{
      path: "/",
      Component: () => (
        <OdometerChangeDialog isOpen onClose={noop} motorcycleId={1} initialData={change} unit="mi" />
      ),
      action,
    }]);
    render(<Stub />);
    edit();
    fireEvent.submit(screen.getByLabelText("Alter Tacho zeigte (mi)").closest("form")!);
    await waitFor(() => expect(action).toHaveBeenCalled());
    return action.mock.results[0].value;
  }

  it("keeps untouched readings and converts edited ones", async () => {
    expect(await submitted(noop)).toEqual([["102"], ["0"]]);
    cleanup();
    expect(await submitted(() => {
      fireEvent.change(screen.getByLabelText("Alter Tacho zeigte (mi)"), { target: { value: "48000" } });
    })).toEqual([["77249"], ["0"]]);
  });
});
