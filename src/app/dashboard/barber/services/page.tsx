import { prisma } from "@/lib/db";
import { requireBarber } from "@/lib/auth/api";
import { Panel } from "@/components/dashboard/Panel";
import {
  ServiceDurationsEditor,
  type ServiceOfferingInput,
} from "@/components/dashboard/barber/ServiceDurationsEditor";
import { listServices } from "@/lib/data/services";
import type { ServiceType } from "@/lib/types";

export default async function BarberServiceDurationsPage() {
  const { barberId } = await requireBarber();
  const [rows, catalog] = await Promise.all([
    prisma.serviceDuration.findMany({
      where: { barberId },
      orderBy: { service: "asc" },
    }),
    listServices(),
  ]);

  const initialSelected = rows.map((row) => row.service as ServiceType);
  const initialOfferings = rows.reduce(
    (acc, row) => {
      acc[row.service as ServiceType] = {
        minutes: row.minutes,
        priceDram: row.priceDram,
      };
      return acc;
    },
    {} as Partial<Record<ServiceType, ServiceOfferingInput>>,
  );

  return (
    <Panel
      title="Ծառայությունների տևողություն"
      description="Ընտրիր ծառայությունները, ապա նշիր տևողությունն ու արժեքը:"
    >
      <ServiceDurationsEditor
        catalog={catalog}
        initialSelected={initialSelected}
        initialOfferings={initialOfferings}
      />
    </Panel>
  );
}
