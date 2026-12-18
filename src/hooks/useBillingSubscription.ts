import { toast } from "sonner";
import { showErrorToast } from "../utils/toastError";
import {
  useGetBillingSubscriptionQuery,
  useCancelBillingSubscriptionMutation,
  useCreateStripeSubscriptionCheckoutMutation,
} from "../redux/features/settings/supplierSettingsApi";
import type { BillingPlanInfo, BillingInfoCard, BillingInvoiceItem } from "../types/supplierSettings";

interface StripeError {
  message?: string;
  type?: string;
  code?: string;
}

const DEFAULT_PLAN: BillingPlanInfo = {
  name: "Venue Free Plan",
  price: 0,
  status: "ACTIVE",
};

export default function useBillingSubscription() {
  const { data: response, isLoading: loading, refetch } = useGetBillingSubscriptionQuery();
  const [createStripeSubscriptionCheckout] = useCreateStripeSubscriptionCheckoutMutation();
  const [cancelSubscriptionMutation, { isLoading: saving }] = useCancelBillingSubscriptionMutation();

  const billingData = response?.data;
  const plan: BillingPlanInfo = billingData?.plan || DEFAULT_PLAN;
  const infoCards: BillingInfoCard[] = billingData?.infoCards || [
    { id: 1, label: "Billing cycle", value: "Monthly" },
    { id: 2, label: "Next payment", value: "N/A" },
    { id: 3, label: "Payment method", value: "Direct Debit / Stripe" },
  ];
  const invoices: BillingInvoiceItem[] = billingData?.invoices || [];

  const handleUpgrade = async (planName: string): Promise<boolean> => {
    try {
      const planType = planName.includes("Multiple") ? "Multiple User" : "Single User";
      const baseUrl = window.location.origin;
      const stripeResult = await createStripeSubscriptionCheckout({
        planType,
        successUrl: `${baseUrl}/settings?billing=success`,
        cancelUrl: `${baseUrl}/settings?billing=cancel`,
      }).unwrap();

      const checkoutUrl = stripeResult.data?.url;
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
        return true;
      }
      toast.success("Subscription checkout started!");
      return true;
    } catch (error) {
      const stripeError = error as StripeError;
      showErrorToast(stripeError, "Failed to start subscription checkout");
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