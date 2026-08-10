import { useState } from "react";
import useBillingSubscription from "../../../../hooks/useBillingSubscription";
import Loading from "../../../ui/Loading";
import CurrentPlanCard from "./CurrentPlanCard";
import InvoiceTable from "./InvoiceTable";
import { UpgradePlanModal } from "../../../ui/UpgradePlanModal";

export default function BillingSubscription() {
  const {loading,saving,plan,infoCards,invoices,handleCancel} = useBillingSubscription();

  const [currentPlan, setCurrentPlan] = useState<{ name: string; price: number } | null>(null);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  if (loading) return <Loading />;

  if (!plan) return (<div className="rounded-2xl bg-white p-6 text-center text-gray-500">Billing information not found.</div>);

  const activePlan = {
    ...plan,
    name: currentPlan?.name || plan.name,
    price: currentPlan?.price ?? plan.price,
  };

  const handleConfirmUpgrade = (newName: string, newPrice: number) => {
    setCurrentPlan({ name: newName, price: newPrice });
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
        plan={activePlan}
        saving={saving}
        infoCards={infoCards}
        onUpgrade={() => setIsUpgradeModalOpen(true)}
        onCancel={handleCancel}
      />

      <div className="h-px bg-gray-100" />

      {/* Invoice History */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold text-neutral-900">
            Invoice History
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            View all your previous invoices and payment history.
          </p>
        </div>

        <InvoiceTable invoices={invoices} />
      </div>

      {/* Upgrade Plan Modal */}
      <UpgradePlanModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
        currentPlanName={activePlan.name}
        onConfirmUpgrade={handleConfirmUpgrade}
        isSupplier={false}
      />
    </div>
  );
}