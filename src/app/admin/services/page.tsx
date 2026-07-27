import { Panel } from "@/components/dashboard/Panel";
import { AdminServicesManager } from "@/components/admin/AdminServicesManager";
import { listServices } from "@/lib/data/services";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const services = await listServices();

  return (
    <Panel
      title="Ծառայություններ"
      description="Ավելացրու, խմբագրիր կամ ջնջիր ծառայությունները։ Սալոնի տերերը ընտրում են այս ցանկից։"
    >
      <AdminServicesManager services={services} />
    </Panel>
  );
}
