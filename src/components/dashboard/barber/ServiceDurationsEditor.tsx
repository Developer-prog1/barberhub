"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ServicePickerDropdown } from "@/components/dashboard/ServicePickerDropdown";
import { useDashboardAction } from "@/hooks/use-dashboard-action";
import type { ServiceCatalogRow, ServiceType } from "@/lib/types";

const SAVE_KEY = "service-durations";
const MIN_MINUTES = 15;
const MAX_MINUTES = 360;
const MINUTES_STEP = 15;
const MAX_PRICE_DRAM = 1_000_000;

export interface ServiceOfferingInput {
  readonly minutes: number;
  readonly priceDram: number;
}

interface ServiceDurationsEditorProps {
  readonly catalog: readonly ServiceCatalogRow[];
  readonly initialSelected: readonly ServiceType[];
  readonly initialOfferings: Readonly<
    Partial<Record<ServiceType, ServiceOfferingInput>>
  >;
}

export function ServiceDurationsEditor({
  catalog,
  initialSelected,
  initialOfferings,
}: ServiceDurationsEditorProps) {
  const { run, isPending } = useDashboardAction();
  const [selected, setSelected] = useState<readonly ServiceType[]>([
    ...initialSelected,
  ]);
  const [offerings, setOfferings] = useState(() => ({ ...initialOfferings }));

  const defaultsBySlug = Object.fromEntries(
    catalog.map((item) => [
      item.slug,
      { minutes: item.defaultMinutes, priceDram: item.defaultPriceDram },
    ]),
  );
  const labelBySlug = Object.fromEntries(
    catalog.map((item) => [item.slug, item.name]),
  );

  const defaultFor = (service: ServiceType): ServiceOfferingInput =>
    defaultsBySlug[service] ?? { minutes: MIN_MINUTES, priceDram: 0 };

  const setField = (
    service: ServiceType,
    field: keyof ServiceOfferingInput,
    value: number,
  ) =>
    setOfferings((prev) => ({
      ...prev,
      [service]: {
        ...defaultFor(service),
        ...prev[service],
        [field]: value,
      },
    }));

  const toggleService = (service: ServiceType) => {
    setSelected((prev) => {
      if (prev.includes(service)) {
        return prev.filter((item) => item !== service);
      }
      setOfferings((current) => ({
        ...current,
        [service]: current[service] ?? defaultFor(service),
      }));
      return [...prev, service];
    });
  };

  const save = () => {
    void run(SAVE_KEY, {
      action: async () =>
        fetch("/api/dashboard/service-durations", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            selected.map((service) => {
              const offering = offerings[service] ?? defaultFor(service);
              return {
                service,
                minutes: offering.minutes,
                priceDram: offering.priceDram,
              };
            }),
          ),
        }),
      isSuccess: (response) => response.ok,
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <ServicePickerDropdown
        options={catalog}
        selected={selected}
        onToggle={toggleService}
      />

      {selected.length === 0 ? (
        <p className="text-sm text-muted">
          Դեռ ծառայություն չես ընտրել: Սեղմիր «Ավելացնել ծառայություն»:
        </p>
      ) : (
        selected.map((service) => {
          const offering = offerings[service] ?? defaultFor(service);
          return (
            <ServiceOfferingRow
              key={service}
              label={labelBySlug[service] ?? service}
              service={service}
              offering={offering}
              onChange={setField}
            />
          );
        })
      )}

      <div>
        <Button
          onClick={save}
          loading={isPending(SAVE_KEY)}
          loadingLabel="Պահպանում..."
        >
          Պահպանել
        </Button>
      </div>
    </div>
  );
}

function ServiceOfferingRow({
  label,
  service,
  offering,
  onChange,
}: {
  readonly label: string;
  readonly service: ServiceType;
  readonly offering: ServiceOfferingInput;
  readonly onChange: (
    service: ServiceType,
    field: keyof ServiceOfferingInput,
    value: number,
  ) => void;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-line bg-ink-soft p-3 text-sm sm:flex-row sm:items-center sm:justify-between">
      <span className="font-medium text-cream">{label}</span>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2">
          <input
            type="number"
            min={MIN_MINUTES}
            max={MAX_MINUTES}
            step={MINUTES_STEP}
            value={offering.minutes}
            onChange={(e) =>
              onChange(service, "minutes", Number(e.target.value))
            }
            className="w-20 rounded-lg border border-line bg-ink px-2 py-1.5 text-right text-cream"
          />
          <span className="text-muted">րոպե</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            max={MAX_PRICE_DRAM}
            step={100}
            value={offering.priceDram}
            onChange={(e) =>
              onChange(service, "priceDram", Number(e.target.value))
            }
            className="w-24 rounded-lg border border-line bg-ink px-2 py-1.5 text-right text-cream"
          />
          <span className="text-muted">֏</span>
        </label>
      </div>
    </div>
  );
}
