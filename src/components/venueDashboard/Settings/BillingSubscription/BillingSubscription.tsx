import useBillingSubscription from "../../../../hooks/useBillingSubscription";
import Loading from "../../../ui/Loading";
import BillingInfoCards from "./BillingInfoCards";
import CurrentPlanCard from "./CurrentPlanCard";
import InvoiceTable from "./InvoiceTable";

export default function BillingSubscription() {
  const {
    loading,
    saving,
    plan,
    infoCards,
    invoices,
    handleUpgrade,
    handleCancel,
  } = useBillingSubscription();

  if (loading) {
    return <Loading />;
  }

  if (!plan) {
    return (
      <div className="rounded-2xl bg-white p-6 text-center text-gray-500">
        Billing information not found.
      </div>
    );
  }

  return (
    <div className="space-y-8 ">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold text-neutral-900">
          Billing & Subscription
        </h2>

        <p className="mt-2 text-base text-slate-500">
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
        onUpgrade={handleUpgrade}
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
    </div>
  );
}