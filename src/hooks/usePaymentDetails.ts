import { useState } from "react";
import { toast } from "sonner";
import { showErrorToast } from "../utils/toastError";
import {
  useGetPaymentSettingsQuery,
  useUpdatePaymentSettingsMutation,
} from "../redux/features/settings/supplierSettingsApi";
import type { PaymentSettings } from "../types/supplierSettings";

export default function usePaymentDetails() {
  const { data: response, isLoading: loading, refetch: fetchPaymentDetails } = useGetPaymentSettingsQuery();
  const [updatePaymentMutation, { isLoading: saving }] = useUpdatePaymentSettingsMutation();

  const [customValues, setCustomValues] = useState<Partial<PaymentSettings>>({});
  const [prevData, setPrevData] = useState<PaymentSettings | null>(null);

  if (response?.data && response.data !== prevData) {
    setPrevData(response.data);
    setCustomValues({});
  }

  const p = response?.data;
  const formData: PaymentSettings = {
    accountName: customValues.accountName ?? p?.accountName ?? "",
    bankName: customValues.bankName ?? p?.bankName ?? "",
    bankAddress: customValues.bankAddress ?? p?.bankAddress ?? "",
    accountNumber: customValues.accountNumber ?? p?.accountNumber ?? "",
    sortCode: customValues.sortCode ?? p?.sortCode ?? "",
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setCustomValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (): Promise<boolean> => {
    try {
      await updatePaymentMutation({
        accountName: formData.accountName.trim(),
        bankName: formData.bankName.trim(),
        bankAddress: formData.bankAddress.trim(),
        accountNumber: formData.accountNumber.trim(),
        sortCode: formData.sortCode.trim(),
      }).unwrap();

      toast.success("Payment settings updated successfully!");
      return true;
    } catch (error) {
      showErrorToast(error, "Failed to update payment settings");
      return false;
    }
  };

  const handleCreditRequest = () => {
    // Triggered via CreditRequestModal in the page
  };

  return {
    loading,
    saving,
    formData,
    handleChange,
    handleSubmit,
    handleCreditRequest,
    refetch: fetchPaymentDetails,
  };
}