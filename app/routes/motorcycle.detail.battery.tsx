import { data, Link, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import type { Route } from "./+types/motorcycle.detail.battery";
import { requireUser } from "~/services/auth";
import { fetchMotorcycleDetailResponse } from "~/services/motorcycles";
import { BatteryDetails } from "~/components/battery-card";
import { MotorcycleDetailHeader } from "~/components/motorcycle-detail-header";
import { buildMotorcycleHero } from "~/components/motorcycle-hero-stats";
import { createMotorcycleSlug } from "~/utils/motorcycle";
import { computeMotorcycleHeaderStats } from "~/utils/motorcycle-header-stats";
import type { Issue, MaintenanceRecord, Motorcycle } from "~/types/db";

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData?.motorcycle) return [{ title: "Batterie - Moto Manager" }];
  const { make, model } = loaderData.motorcycle;
  return [
    { title: `Batterie: ${make} ${model} - Moto Manager` },
    { name: "description", content: `Batteriespannung, Ladezustand und Startverhalten für ${make} ${model}.` },
  ];
}

export async function clientLoader({ request, params }: Route.ClientLoaderArgs) {
  const { user, token } = await requireUser(request);
  const motorcycleId = Number(params.id);
  if (!params.id || !Number.isFinite(motorcycleId)) {
    throw new Response("Invalid motorcycle ID", { status: 400 });
  }

  const response = await fetchMotorcycleDetailResponse<{
    motorcycle: Motorcycle;
    maintenanceRecords?: MaintenanceRecord[];
    issues?: Pick<Issue, "odo">[];
    previousOwners?: unknown[];
  }>(token, motorcycleId);
  if (!response?.motorcycle) {
    throw new Response("Motorrad nicht gefunden.", { status: 404 });
  }

  const headerStats = await computeMotorcycleHeaderStats(response, token, user.id);
  const hero = buildMotorcycleHero({
    motorcycle: response.motorcycle,
    maintenanceRecords: response.maintenanceRecords,
    issues: response.issues,
    previousOwnerCount: response.previousOwners?.length ?? null,
    nextInspection: headerStats.nextInspection,
  });

  return data({ motorcycle: response.motorcycle, ...headerStats, hero });
}

export default function MotorcycleBatteryPage({ loaderData }: Route.ComponentProps) {
  const { motorcycle, hero, nextInspection, currentLocationName } = loaderData;
  const params = useParams<{ slug?: string; id?: string }>();
  const slug = params.slug ?? createMotorcycleSlug(motorcycle.make, motorcycle.model);
  const basePath = `/motorcycle/${slug}/${params.id ?? motorcycle.id}`;
  // The battery page hangs off the overview; it has no tab of its own.
  const navLinks = [
    { label: "Dokumente", to: `${basePath}/documents`, isActive: false },
    { label: "Werkstattdaten", shortLabel: "Werkstatt", to: `${basePath}/torque-specs`, isActive: false },
    { label: "Teile", to: `${basePath}/parts`, isActive: false },
  ];

  return (
    <div className="container mx-auto max-w-7xl space-y-6 px-4 pt-0 pb-20 md:p-6 md:pb-12 md:space-y-6">
      <MotorcycleDetailHeader
        motorcycle={motorcycle}
        nextInspection={nextInspection}
        currentLocationName={currentLocationName}
        navLinks={navLinks}
        overviewLink={{ to: basePath, isActive: false }}
        stats={hero.stats}
        facts={hero.facts}
        compact
      />

      <div className="space-y-4">
        <Link
          to={basePath}
          className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-base-content/70 transition-colors hover:text-base-content dark:text-navy-300 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Übersicht
        </Link>
        <BatteryDetails motorcycleId={motorcycle.id} />
      </div>
    </div>
  );
}

export { RouteErrorBoundary as ErrorBoundary } from "~/components/route-error-boundary";
