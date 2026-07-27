import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { requireBarber } from "@/lib/auth/api";
import { BarberAnalyticsPanel } from "@/components/dashboard/barber/BarberAnalyticsPanel";
import { computeBookingAnalytics } from "@/lib/dashboard/analytics";
import { mapPrices } from "@/lib/data/mappers";
import { PanelSkeleton } from "@/components/ui/PanelSkeleton";
import type { ServiceType } from "@/lib/types";

async function AnalyticsData() {
  const { barberId } = await requireBarber();
  const [bookings, durations] = await Promise.all([
    prisma.booking.findMany({
      where: { barberId },
      orderBy: { startsAt: "asc" },
    }),
    prisma.serviceDuration.findMany({ where: { barberId } }),
  ]);

  const dto = bookings.map((booking) => ({
    id: booking.id,
    startsAt: booking.startsAt.toISOString(),
    durationMinutes: booking.durationMinutes,
    clientName: booking.clientName,
    clientPhone: booking.clientPhone,
    services: booking.services as ServiceType[],
    status: booking.status,
    createdByBarber: booking.createdByBarber,
  }));

  const stats = computeBookingAnalytics(dto, mapPrices(durations));

  return <BarberAnalyticsPanel stats={stats} />;
}

export default function BarberAnalyticsPage() {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <AnalyticsData />
    </Suspense>
  );
}
