"use client";

import Image from "next/image";
import { useServiceLabel } from "@/components/services/ServiceLabelsProvider";
import { formatPriceDram } from "@/lib/services";
import type { Barber, ServiceType } from "@/lib/types";

interface BarberCardProps {
  readonly barber: Barber;
  readonly onSelect: (barber: Barber) => void;
}

export function BarberCard({ barber, onSelect }: BarberCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(barber)}
      className="group flex items-center gap-4 rounded-card border border-line bg-panel p-4 text-left transition-colors hover:border-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
    >
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
        <Image
          src={barber.photoUrl}
          alt={`${barber.firstName} ${barber.lastName}`}
          fill
          sizes="80px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="font-display text-lg font-semibold group-hover:text-gold">
          {barber.firstName} {barber.lastName}
        </h3>
        <p className="text-sm text-muted">{barber.specialty}</p>
        <p className="text-xs text-gold">{barber.yearsExperience} տարվա փորձ</p>
        {barber.offeredServices.length > 0 ? (
          <ul className="mt-1 flex flex-wrap gap-1.5">
            {barber.offeredServices.map((service) => (
              <BarberServiceChip
                key={service}
                service={service}
                priceDram={barber.servicePrices[service] ?? 0}
              />
            ))}
          </ul>
        ) : null}
      </div>
      <span
        aria-hidden="true"
        className="text-gold opacity-0 transition-opacity group-hover:opacity-100"
      >
        →
      </span>
    </button>
  );
}

function BarberServiceChip({
  service,
  priceDram,
}: {
  readonly service: ServiceType;
  readonly priceDram: number;
}) {
  const label = useServiceLabel(service);
  return (
    <li className="rounded-full border border-line bg-ink px-2 py-0.5 text-[11px] text-muted">
      {label} · <span className="text-gold">{formatPriceDram(priceDram)}</span>
    </li>
  );
}
