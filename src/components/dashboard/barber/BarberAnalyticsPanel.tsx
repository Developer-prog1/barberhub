"use client";

import { Panel } from "@/components/dashboard/Panel";
import { formatPriceDram } from "@/lib/services";
import type { PeriodStats } from "@/lib/dashboard/analytics";

const PERIOD_LABEL: Record<PeriodStats["period"], string> = {
  day: "Այսօր",
  week: "Այս շաբաթ",
  month: "Այս ամիս",
};

interface BarberAnalyticsPanelProps {
  readonly stats: readonly PeriodStats[];
}

export function BarberAnalyticsPanel({ stats }: BarberAnalyticsPanelProps) {
  return (
    <Panel
      title="Անալիտիկա"
      description="Այցելուների քանակ և գումար՝ օր, շաբաթ, ամիս:"
    >
      <ul className="grid gap-3 sm:grid-cols-3">
        {stats.map((item) => (
          <li
            key={item.period}
            className="rounded-xl border border-line bg-ink-soft p-4"
          >
            <p className="text-sm text-muted">{PERIOD_LABEL[item.period]}</p>
            <p className="mt-2 font-display text-2xl font-semibold text-cream">
              {item.visitors}
            </p>
            <p className="text-xs text-muted">այցելու</p>
            <p className="mt-3 text-sm font-medium text-gold">
              {formatPriceDram(item.revenueDram)}
            </p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
