import { useMemo, useState } from "react";
import { Link } from "react-router";
import clsx from "clsx";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardBody, CardHeading } from "~/components/card";
import { useTheme } from "~/components/theme-provider";
import { useApiQuery } from "~/hooks/use-api-query";
import type { BatteryEvent, BatteryHistoryPoint, MotorcycleBattery } from "~/types/battery";
import {
  availableRanges,
  BATTERY_EVENT_LABELS,
  BATTERY_STATE_LABELS,
  batteryState,
  BATTERY_TYPE_LABELS,
  batteryStatus,
  CRANK_RATING_LABELS,
  crankRating,
  DEFAULT_HISTORY_DAYS,
  defaultHistoryDays,
  formatPercent,
  formatTemperature,
  formatTimeTick,
  formatVoltage,
  HISTORY_RANGES,
  isStale,
  MAX_HISTORY_DAYS,
  stateSpans,
  timeTicks,
  voltageTicks,
  type BatteryState,
  type BatteryTone,
} from "~/utils/battery";
import { SERIES_COLORS } from "~/utils/map-analysis";
import { formatDateTime, formatRelativeTime } from "~/utils/mcp";

const CHROME = {
  light: { grid: "#e2e8f0", axis: "#64748b" },
  dark: { grid: "#262134", axis: "#9b96ad" },
} as const;

const CAPTION = "font-mono text-[11px] font-semibold uppercase tracking-[0.08em]";

const TONE_TEXT: Record<BatteryTone, string> = {
  success: "text-success",
  warning: "text-warning",
  error: "text-error",
  secondary: "text-base-content/70 dark:text-navy-300",
};

const EVENTS_SHOWN = 30;
/** Up to this many readings each one gets a dot, so a sparse line shows what was measured. */
const MAX_DOTS = 40;

type ChartRow = { time: number; voltage: number; range: [number, number]; state: BatteryState };

/** Shading per state; parked time stays plain. */
const STATE_COLORS = {
  onCharger: SERIES_COLORS[2],
  running: SERIES_COLORS[1],
} as const;

/** Above this many engine starts the marker lines would only be noise. */
const MAX_CRANK_MARKERS = 60;

function toRows(readings: BatteryHistoryPoint[]): ChartRow[] {
  return readings.map((r) => ({
    time: new Date(r.recordedAt).getTime(),
    voltage: r.voltage,
    range: [r.voltageMin, r.voltageMax],
    state: batteryState(r),
  }));
}

/**
 * One line on the motorcycle overview: status, voltage, state of charge and
 * a link to the battery page. Renders nothing for a bike without a monitor,
 * so the page looks as before for everyone else.
 */
export default function BatterySummaryCard({
  motorcycleId,
  detailsHref,
  className,
}: {
  motorcycleId: number;
  detailsHref: string;
  className?: string;
}) {
  const { data: battery } = useApiQuery<MotorcycleBattery>(`/motorcycles/${motorcycleId}/battery?days=${DEFAULT_HISTORY_DAYS}`);
  if (!battery?.monitor) return null;
  const { monitor, latest } = battery;
  const status = batteryStatus(latest, isStale(monitor.lastSeenAt));

  return (
    <Card className={className} accent={status.tone}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3 pl-5 pr-4">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="font-subdisplay text-[15px] uppercase tracking-[0.06em] text-base-content dark:text-white">
            Batterie
          </h2>
          <span className={clsx("font-mono text-[12px] font-bold uppercase tracking-[0.08em]", TONE_TEXT[status.tone])}>
            {status.label}
          </span>
          {latest && (
            <span className="font-numeric text-sm tabular-nums text-base-content/80 dark:text-navy-200">
              {formatVoltage(latest.voltage)}
              {latest.stateOfCharge != null && ` · ${formatPercent(latest.stateOfCharge)}`}
            </span>
          )}
        </div>
        <Link
          to={detailsHref}
          className="inline-flex items-center gap-1.5 rounded-sm bg-primary/10 px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary transition-all hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:bg-primary/15 dark:text-primary-light dark:hover:bg-primary/25"
        >
          Details →
        </Link>
      </div>
    </Card>
  );
}

/**
 * The battery page of one motorcycle: latest values, voltage history and
 * events. `null` while loading; a hint if the bike has no monitor.
 */
export function BatteryDetails({ motorcycleId, className }: { motorcycleId: number; className?: string }) {
  // The longest range tells how far the history goes back, and so which range to open with.
  const { data: overview, isError: overviewFailed } = useApiQuery<MotorcycleBattery>(
    `/motorcycles/${motorcycleId}/battery?days=${MAX_HISTORY_DAYS}`,
  );
  const firstReadingAt = overview?.readings[0]?.recordedAt;
  const [chosenDays, setChosenDays] = useState<number | null>(null);
  let days = chosenDays;
  if (days == null && overview) days = defaultHistoryDays(firstReadingAt, overview.latest?.recordedAt);
  if (days == null && overviewFailed) days = DEFAULT_HISTORY_DAYS;
  const ranges = overviewFailed ? HISTORY_RANGES : availableRanges(firstReadingAt);
  const { data, isPending } = useApiQuery<MotorcycleBattery>(
    days == null ? null : `/motorcycles/${motorcycleId}/battery?days=${days}`,
  );
  // Keep showing the previous range while the next one loads.
  const [shown, setShown] = useState<MotorcycleBattery | null>(null);
  if (data && data !== shown) setShown(data);
  const battery = data ?? shown;

  const { theme } = useTheme();
  const mode = theme === "dark" ? "dark" : "light";
  const rows = useMemo(() => toRows(battery?.readings ?? []), [battery?.readings]);
  const ticks = useMemo(
    () => (rows.length > 1 ? timeTicks(rows[0].time, rows[rows.length - 1].time) : []),
    [rows],
  );
  const voltages = useMemo(
    () =>
      rows.length > 1
        ? voltageTicks(Math.min(...rows.map((row) => row.range[0])), Math.max(...rows.map((row) => row.range[1])))
        : [],
    [rows],
  );
  const spans = useMemo(() => stateSpans(battery?.readings ?? []), [battery?.readings]);
  const cranks = useMemo(() => {
    const first = rows[0]?.time ?? 0;
    const times = (battery?.events ?? [])
      .filter((event) => event.kind === "crank")
      .map((event) => new Date(event.occurredAt).getTime())
      .filter((time) => time >= first);
    return times.length <= MAX_CRANK_MARKERS ? times : [];
  }, [battery?.events, rows]);

  if (!battery) return isPending ? null : <NoMonitor className={className} />;
  if (!battery.monitor) return <NoMonitor className={className} />;
  const { monitor, latest, events } = battery;

  const stale = isStale(monitor.lastSeenAt);
  const status = batteryStatus(latest, stale);
  const rating = crankRating(latest?.crankMinimum, monitor.batteryType);
  const line = SERIES_COLORS[0][mode];
  const rangeDescription = HISTORY_RANGES.find((range) => range.days === days)?.description;

  return (
    <Card className={className} accent={status.tone}>
      <CardHeading
        title="Batterie"
        meta={<span className={TONE_TEXT[status.tone]}>{status.label}</span>}
        trailing={ranges.length > 1 && (
          <fieldset className="flex items-center gap-1">
            <legend className="sr-only">Zeitraum</legend>
            {ranges.map((range) => (
              <button
                key={range.days}
                type="button"
                title={range.description}
                aria-pressed={days === range.days}
                onClick={() => setChosenDays(range.days)}
                className={clsx(
                  CAPTION,
                  "rounded-sm px-2 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                  days === range.days
                    ? "bg-primary/10 text-primary dark:bg-primary/15 dark:text-primary-light"
                    : "text-base-content/60 hover:text-base-content dark:text-navy-300 dark:hover:text-white",
                )}
              >
                {range.label}
              </button>
            ))}
          </fieldset>
        )}
      />
      <CardBody className="space-y-4">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
          <Stat label="Spannung" value={formatVoltage(latest?.voltage)} />
          <Stat label="Ladezustand" value={formatPercent(latest?.stateOfCharge)} />
          <Stat
            label="Letzter Start"
            value={formatVoltage(latest?.crankMinimum)}
            note={rating ? CRANK_RATING_LABELS[rating] : undefined}
            noteTone={rating === "good" ? "success" : rating === "weak" ? "warning" : "error"}
          />
          <Stat label="Temperatur" value={formatTemperature(latest?.temperature)} />
        </dl>

        {rows.length > 1 ? (
          <figure>
            <div className="h-72">
            <figcaption className="sr-only">Batteriespannung in Volt, {rangeDescription}</figcaption>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={rows} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid stroke={CHROME[mode].grid} vertical={false} />
                <XAxis
                  dataKey="time"
                  type="number"
                  scale="time"
                  domain={["dataMin", "dataMax"]}
                  ticks={ticks}
                  tickFormatter={formatTimeTick}
                  tick={{ fill: CHROME[mode].axis, fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: CHROME[mode].grid }}
                  minTickGap={16}
                />
                <YAxis
                  domain={[voltages[0], voltages[voltages.length - 1]]}
                  ticks={voltages}
                  interval={0}
                  tickFormatter={(v: number) => v.toFixed(1)}
                  tick={{ fill: CHROME[mode].axis, fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  width={30}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    const row = active ? (payload?.[0]?.payload as ChartRow | undefined) : undefined;
                    if (!row) return null;
                    const spread = row.range[1] - row.range[0] > 0.02;
                    return (
                      <div className="rounded-sm border border-base-300/70 bg-base-100 px-3 py-2 text-xs shadow-[0_8px_18px_-10px_rgba(15,23,42,0.5)] dark:border-navy-700 dark:bg-navy-900">
                        <div className={clsx(CAPTION, "mb-1 text-base-content/60 dark:text-navy-300")}>
                          {formatDateTime(new Date(row.time).toISOString())}
                        </div>
                        <div className="font-numeric font-semibold tabular-nums text-base-content dark:text-white">
                          {formatVoltage(row.voltage)}
                          <span className="ml-2 font-sans font-normal text-base-content/70 dark:text-navy-300">
                            {BATTERY_STATE_LABELS[row.state]}
                          </span>
                        </div>
                        {spread && (
                          <div className="tabular-nums text-base-content/70 dark:text-navy-300">
                            {formatVoltage(row.range[0])} bis {formatVoltage(row.range[1])}
                          </div>
                        )}
                      </div>
                    );
                  }}
                />
                {spans.map((span) => (
                  <ReferenceArea
                    key={`${span.state}-${span.from}`}
                    x1={span.from}
                    x2={span.to}
                    fill={STATE_COLORS[span.state][mode]}
                    fillOpacity={0.16}
                    stroke="none"
                    ifOverflow="hidden"
                  />
                ))}
                {cranks.map((time) => (
                  <ReferenceLine
                    key={time}
                    x={time}
                    stroke={CHROME[mode].axis}
                    strokeDasharray="2 3"
                    strokeWidth={1}
                    ifOverflow="hidden"
                  />
                ))}
                <Area dataKey="range" stroke="none" fill={line} fillOpacity={0.18} isAnimationActive={false} />
                <Line
                  dataKey="voltage"
                  stroke={line}
                  strokeWidth={2}
                  dot={rows.length <= MAX_DOTS ? { r: 3, fill: line, strokeWidth: 0 } : false}
                  isAnimationActive={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
            </div>
            <ul className={clsx(CAPTION, "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-base-content/70 dark:text-navy-300")}>
              <li className="flex items-center gap-1.5">
                <span aria-hidden="true" className="h-0.5 w-4" style={{ backgroundColor: line }} />
                Spannung
              </li>
              {(["onCharger", "running"] as const).map((state) => (
                <li key={state} className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="h-3 w-4 rounded-[2px]"
                    style={{ backgroundColor: STATE_COLORS[state][mode], opacity: 0.35 }}
                  />
                  {BATTERY_STATE_LABELS[state]}
                </li>
              ))}
              {cranks.length > 0 && (
                <li className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="h-3 border-l border-dashed"
                    style={{ borderColor: CHROME[mode].axis }}
                  />
                  Motorstart
                </li>
              )}
            </ul>
          </figure>
        ) : (
          <p className="text-sm text-base-content/70 dark:text-navy-300">
            In diesem Zeitraum gibt es noch zu wenige Messwerte für einen Verlauf.
          </p>
        )}

        {events.length > 0 && (
          <ul className="divide-y divide-base-200 border-t border-base-200 dark:divide-navy-700 dark:border-navy-700">
            {events.slice(0, EVENTS_SHOWN).map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
          </ul>
        )}

        <p className={clsx(CAPTION, "text-base-content/60 dark:text-navy-400")}>
          {monitor.name ?? monitor.identifier}
          {monitor.batteryType && ` · ${BATTERY_TYPE_LABELS[monitor.batteryType]}`} · Zuletzt gehört:{" "}
          <span title={monitor.lastSeenAt ? formatDateTime(monitor.lastSeenAt) : undefined}>
            {formatRelativeTime(monitor.lastSeenAt)}
          </span>
        </p>
      </CardBody>
    </Card>
  );
}

function NoMonitor({ className }: { className?: string }) {
  return (
    <Card className={className}>
      <CardHeading title="Batterie" />
      <CardBody className="space-y-2 text-sm text-base-content/80 dark:text-navy-200">
        <p>Diesem Motorrad ist kein Batteriemonitor zugewiesen.</p>
        <Link to="/settings/battery-monitors" className="font-medium text-primary hover:underline">
          Batteriemonitore einrichten →
        </Link>
      </CardBody>
    </Card>
  );
}

function Stat({
  label,
  value,
  note,
  noteTone = "secondary",
}: {
  label: string;
  value: string;
  note?: string;
  noteTone?: BatteryTone;
}) {
  return (
    <div className="min-w-0">
      <dt className={clsx(CAPTION, "text-base-content/60 dark:text-navy-400")}>{label}</dt>
      <dd className="font-numeric text-xl font-semibold tabular-nums text-base-content dark:text-white">{value}</dd>
      {note && <dd className={clsx("text-xs font-medium", TONE_TEXT[noteTone])}>{note}</dd>}
    </div>
  );
}

function EventRow({ event }: { event: BatteryEvent }) {
  return (
    <li className="flex items-baseline justify-between gap-3 py-2 text-sm">
      <span className="text-base-content dark:text-white">
        {BATTERY_EVENT_LABELS[event.kind] ?? event.kind}
        {event.voltage != null && (
          <span className="ml-2 font-numeric tabular-nums text-base-content/70 dark:text-navy-300">
            {formatVoltage(event.voltage)}
          </span>
        )}
      </span>
      <span className="shrink-0 text-xs text-base-content/70 dark:text-navy-300">
        {formatDateTime(event.occurredAt)}
      </span>
    </li>
  );
}
