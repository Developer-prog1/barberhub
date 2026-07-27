"use client";

import { useServiceLabel } from "@/components/services/ServiceLabelsProvider";
import { formatDuration, formatPriceDram } from "@/lib/services";
import { cn } from "@/lib/cn";
import type { ServiceType } from "@/lib/types";

interface ServiceSelectorProps {
  readonly services: readonly ServiceType[];
  readonly selected: readonly ServiceType[];
  readonly durations: Readonly<Record<ServiceType, number>>;
  readonly prices: Readonly<Record<ServiceType, number>>;
  readonly onToggle: (service: ServiceType) => void;
}

export function ServiceSelector({
  services,
  selected,
  durations,
  prices,
  onToggle,
}: ServiceSelectorProps) {
  if (services.length === 0) {
    return (
      <p className="text-sm text-muted">
        Վարպետը դեռ ծառայություն չի ավելացրել:
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {services.map((service) => (
        <ServiceChip
          key={service}
          service={service}
          active={selected.includes(service)}
          duration={durations[service] ?? 0}
          price={prices[service] ?? 0}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

function ServiceChip({
  service,
  active,
  duration,
  price,
  onToggle,
}: {
  readonly service: ServiceType;
  readonly active: boolean;
  readonly duration: number;
  readonly price: number;
  readonly onToggle: (service: ServiceType) => void;
}) {
  const label = useServiceLabel(service);
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => onToggle(service)}
      className={cn(
        "flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
        active
          ? "border-gold bg-gold/10 text-gold"
          : "border-line text-cream hover:border-gold/50",
      )}
    >
      <span>{label}</span>
      <span className="text-xs text-muted">
        {formatDuration(duration)} · {formatPriceDram(price)}
      </span>
    </button>
  );
}
