import { Panel } from "@/components/dashboard/Panel";
import { AdminRegionsManager } from "@/components/admin/AdminRegionsManager";
import { listRegions } from "@/lib/data/regions";

export const dynamic = "force-dynamic";

export default async function AdminRegionsPage() {
  const regions = await listRegions();

  return (
    <Panel
      title="Մարզեր"
      description="Մարզեր և շրջաններ (օր. Երևան → Կենտրոն, Շենգավիթ)։ Սալոնները ընտրում են այս ծառից։"
    >
      <AdminRegionsManager regions={regions} />
    </Panel>
  );
}
