import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "~/components/button";

/**
 * Read-only mono field with a copy button. Uses the async Clipboard API and
 * falls back to a hint (plus selecting the text) where it is unavailable, e.g.
 * on plain-http origins.
 */
export function CopyField({ value, label, multiline = false }: { value: string; label: string; multiline?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API nicht verfügbar");
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2500);
  };

  return (
    <div className="space-y-1">
      <div className="flex items-stretch gap-2">
        {multiline ? (
          <pre
            className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-all rounded-sm border border-base-300 bg-gray-50 p-3 font-mono text-xs text-base-content dark:border-navy-700 dark:bg-navy-900 dark:text-white"
            aria-label={label}
          >
            {value}
          </pre>
        ) : (
          <input
            type="text"
            readOnly
            value={value}
            aria-label={label}
            onFocus={(e) => e.currentTarget.select()}
            className="min-w-0 flex-1 rounded-sm border border-base-300 bg-gray-50 p-3 font-mono text-xs text-base-content dark:border-navy-700 dark:bg-navy-900 dark:text-white"
          />
        )}
        <Button
          type="button"
          variant="secondary"
          size="md"
          className="shrink-0 self-start"
          onClick={copy}
          aria-label={`${label} kopieren`}
        >
          {state === "copied" ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
          <span className="ml-2">{state === "copied" ? "Kopiert" : "Kopieren"}</span>
        </Button>
      </div>
      {state === "failed" && (
        <output className="block text-xs text-warning">
          Automatisches Kopieren nicht möglich — bitte den Text markieren und manuell kopieren.
        </output>
      )}
    </div>
  );
}
