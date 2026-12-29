import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { OdometerField } from "~/components/odometer-field";

afterEach(cleanup);

function submittedOdo() {
  return new FormData(screen.getByTestId<HTMLFormElement>("form")).getAll("odo");
}

function renderField(props: React.ComponentProps<typeof OdometerField>) {
  render(
    <form data-testid="form">
      <input type="date" name="date" defaultValue="2024-05-01" />
      <OdometerField {...props} />
    </form>,
  );
}

describe("OdometerField", () => {
  it("submits what was typed on a km bike", () => {
    renderField({ defaultOdo: 1000 });
    fireEvent.change(screen.getByLabelText("Kilometerstand"), { target: { value: "1200" } });
    expect(submittedOdo()).toEqual(["1200"]);
  });

  it("takes miles and submits kilometres", () => {
    renderField({ defaultOdo: 77249, unit: "mi" });
    const input = screen.getByLabelText<HTMLInputElement>("Tachostand (mi)");
    expect(input.value).toBe("48000");
    fireEvent.change(input, { target: { value: "48100" } });
    expect(submittedOdo()).toEqual(["77409"]);
    expect(screen.getByText("= 77’409 km")).toBeTruthy();
  });

  it("does not move an untouched reading recorded in km", () => {
    renderField({ storedOdo: 102, storedDate: "2024-05-01", unit: "mi" });
    expect(submittedOdo()).toEqual(["102"]);
  });

  it("shows the instrument reading in miles after an odometer change", () => {
    const change = {
      id: 1, motorcycleId: 1, date: "2020-06-01", readingBefore: 112654, readingAfter: 5,
      offset: 112649, kind: "replacement" as const, createdAt: "", updatedAt: "",
    };
    renderField({ storedOdo: 1986 + 112649, storedDate: "2024-05-01", odometerChanges: [change], unit: "mi" });
    expect(screen.getByLabelText<HTMLInputElement>("Tachostand (mi)").value).toBe("1234");
    expect(submittedOdo()).toEqual(["1986"]);
  });
});
