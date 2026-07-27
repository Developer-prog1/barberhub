import { Panel } from "@/components/dashboard/Panel";
import { DeleteShopButton } from "@/components/dashboard/owner/DeleteShopButton";

export default function OwnerSettingsPage() {
  return (
    <Panel
      title="Վտանգավոր գոտի"
      description="Վարսավիրանոցի ջնջումը հեռացնում է էջը, հաշիվը և ամրագրումները. նույն email-ով կարող ես նորից գրանցվել:"
    >
      <DeleteShopButton />
    </Panel>
  );
}
