/** Lets an admin hand the firmware tools to an MCP token. Off unless ticked. */
export function FirmwareAccessOption({
  checked,
  disabled,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="rounded-sm border border-base-300 p-3 has-[:checked]:border-warning has-[:checked]:bg-warning/5 dark:border-navy-700">
      <label htmlFor="firmwareAccess" className="flex cursor-pointer items-center gap-3">
        <input
          type="checkbox"
          id="firmwareAccess"
          name="firmwareAccess"
          value="true"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
          className="checkbox checkbox-warning checkbox-sm"
        />
        <span className="text-sm font-medium text-base-content dark:text-white">Monitor-Firmware verwalten</span>
      </label>
      <p className="mt-1 pl-8 text-xs text-secondary dark:text-navy-300">
        Admin-Funktion: Firmware hochladen, an alle Nutzer veröffentlichen und zurückziehen.
      </p>
    </div>
  );
}

export function FirmwareAccessBadge() {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full bg-warning/15 px-2.5 py-0.5 text-[11px] font-medium text-warning">
      Firmware
    </span>
  );
}
