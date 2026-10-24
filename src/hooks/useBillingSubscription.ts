import { toast } from "sonner";
import { showErrorToast } from "../utils/toastError";
import {
  useGetBillingSubscriptionQuery,
  useUpgradeBillingPlanMutation,
  useCancelBillingSubscriptionMutation,
} from "../redux/features/settings/supplierSettingsApi";
import type { BillingPlanInfo, BillingInfoCard, BillingInvoiceItem } from "../types/supplierSettings";

const DEFAULT_PLAN: BillingPlanInfo = {
  name: "Venue Free Plan",
  price: 0,
  status: "ACTIVE",
};

export default function useBillingSubscription() {
  const { data: response, isLoading: loading, refetch } = useGetBillingSubscriptionQuery();
  const [upgradePlanMutation] = useUpgradeBillingPlanMutation();
  const [cancelSubscriptionMutation, { isLoading: saving }] = useCancelBillingSubscriptionMutation();

  const billingData = response?.data;
  const plan: BillingPlanInfo = billingData?.plan || DEFAULT_PLAN;
  const infoCards: BillingInfoCard[] = billingData?.infoCards || [
    { id: 1, label: "Billing cycle", value: "Monthly" },
    { id: 2, label: "Next payment", value: "N/A" },
    { id: 3, label: "Payment method", value: "Direct Debit / Stripe" },
  ];
  const invoices: BillingInvoiceItem[] = billingData?.invoices || [];

  const handleUpgrade = async (planName: string, price = 0): Promise<boolean> => {
    try {
      await upgradePlanMutation({ planName, price }).unwrap();
      toast.success("Subscription plan upgraded successfully!");
      return true;
    } catch (error) {
      showErrorToast(error, "Failed to upgrade subscription plan");
      return false;
    }
  };

  const handleCancel = async (): Promise<boolean> => {
    try {
      await cancelSubscriptionMutation().unwrap();
      toast.success("Subscription cancelled successfully");
      return true;
    } catch (error) {
      showErrorToast(error, "Failed to cancel subscription");
      return false;
    }
  };

  return {
    loading,
    saving,
    plan,
    infoCards,
    invoices,
    handleUpgrade,
    handleCancel,
    refetch,
  };
}