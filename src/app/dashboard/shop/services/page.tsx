import { requireOwnerShop } from "@/lib/auth/api";
import { getCurrentUser } from "@/lib/auth/current-user";
import { Panel } from "@/components/dashboard/Panel";
import { ShopServicesForm } from "@/components/dashboard/owner/ShopServicesForm";
import { listServices } from "@/lib/data/services";
import type { ServiceType } from "@/lib/types";

export default async function OwnerServicesPage() {
  const user = await getCurrentUser();
  if (!user?.shop) {
    return (
      <Panel
        title="Ծառայություններ"
        description="Նախ ստեղծիր վարսավիրանոց՝ ծառայություններ ավելացնելու համար:"
      >
        <p className="text-sm text-muted">Վարսավիրանոց դեռ չկա:</p>
      </Panel>
    );
  }

  await requireOwnerShop();
  const catalog = await listServices();

  return (
    <Panel
      title="Ծառայություններ"
      description="Ընտրիր այն ծառայությունները, որոնք տրամադրում է քո վարսավիրանոցը:"
    >
      <ShopServicesForm
        catalog={catalog}
        initialServices={user.shop.services as ServiceType[]}
      />
    </Panel>
  );
}
