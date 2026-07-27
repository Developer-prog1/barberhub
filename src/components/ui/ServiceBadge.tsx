"use client";

import { useServiceLabel } from "@/components/services/ServiceLabelsProvider";
import type { ServiceType } from "@/lib/types";

interface ServiceBadgeProps {
  readonly service: ServiceType;
}

export function ServiceBadge({ service }: ServiceBadgeProps) {
  const label = useServiceLabel(service);
  return (
    <span className="rounded-full border border-line bg-ink px-2.5 py-1 text-xs text-muted">
      {label}
    </span>
  );
}
