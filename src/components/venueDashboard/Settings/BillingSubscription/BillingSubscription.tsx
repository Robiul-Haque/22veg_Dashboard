import { useState } from "react";
import useBillingSubscription from "../../../../hooks/useBillingSubscription";
import Loading from "../../../ui/Loading";
import CurrentPlanCard from "./CurrentPlanCard";
import InvoiceTable from "./InvoiceTable";
import { UpgradePlanModal } from "../../../ui/UpgradePlanModal";

export default function BillingSubscription() {
  const { loading, saving, plan, infoCards, invoices, handleUpgrade, handleCancel } = useBillingSubscription();
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  if (loading) return <Loading />;

  if (!plan) return (<div className="rounded-2xl bg-white p-6 text-center text-gray-500">Billing information not found.</div>);

  const handleConfirmUpgrade = async (newName: string, newPrice: number) => {
    const success = await handleUpgrade(newName, newPrice);
    if (success) {
      setIsUpgradeModalOpen(false);
    }
  };

  return (
    <div className="space-y-8 ">
      {/* Header */}
      <div>
        <h2 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
          Billing & Subscription
        </h2>

        <p className="mt-1.5 text-[#64748B] text-[16px] font-normal leading-6 font-cormorant">
          Manage your subscription, invoices, payment methods, and billing
          preferences.
        </p>
      </div>

      <div className="h-px bg-gray-100" />

      {/* Current Plan */}
      <CurrentPlanCard
        plan={plan}
        saving={saving}
        infoCards={infoCards}
        onUpgrade={() => setIsUpgradeModalOpen(true)}
        onCancel={handleCancel}
      />

      <div className="h-px bg-gray-100" />

      {/* Invoice History */}
      <div className="space-y-6">
        <InvoiceTable invoices={invoices} />
      </div>

      {/* Upgrade Plan Modal */}
      <UpgradePlanModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
        currentPlanName={plan.name}
        onConfirmUpgrade={handleConfirmUpgrade}
        isSupplier={false}
      />
    </div>
  );
}