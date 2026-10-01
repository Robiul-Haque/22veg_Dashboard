import { useState } from "react";
import { toast } from "sonner";
import { showErrorToast } from "../utils/toastError";
import {
  useGetCompanySettingsQuery,
  useUpdateCompanySettingsMutation,
} from "../redux/features/settings/supplierSettingsApi";
import type { CompanySettings, DeliveryAddressItem } from "../types/supplierSettings";

export default function useCompanyDetails() {
  const { data: response, isLoading: loading, refetch: fetchCompanyDetails } = useGetCompanySettingsQuery();
  const [updateCompanyMutation, { isLoading: saving }] = useUpdateCompanySettingsMutation();

  const [customValues, setCustomValues] = useState<Partial<CompanySettings>>({});
  const [prevData, setPrevData] = useState<CompanySettings | null>(null);
  const [deliveryAddresses, setDeliveryAddresses] = useState<DeliveryAddressItem[]>([]);

  if (response?.data && response.data !== prevData) {
    const c = response.data;
    setPrevData(c);
    setCustomValues({});

    if (c.deliveryAddresses && Array.isArray(c.deliveryAddresses) && c.deliveryAddresses.length > 0) {
      setDeliveryAddresses(c.deliveryAddresses);
    } else if (c.deliveryAddress || c.tradingAddress || c.registrationAddress) {
      setDeliveryAddresses([
        {
          id: "1",
          title: "Primary Venue Address",
          address: c.deliveryAddress || c.tradingAddress || c.registrationAddress,
        },
      ]);
    }
  }

  const c = response?.data;
  const primaryAddr = deliveryAddresses[0]?.address || c?.deliveryAddress || "";
  const companyDetails: CompanySettings = {
    companyName: customValues.companyName ?? c?.companyName ?? "",
    tradingName: customValues.tradingName ?? c?.tradingName ?? "",
    registrationNumber: customValues.registrationNumber ?? c?.registrationNumber ?? "",
    yearsInBusiness: customValues.yearsInBusiness ?? c?.yearsInBusiness ?? "",
    vatNumber: customValues.vatNumber ?? c?.vatNumber ?? "",
    tradingAddress: customValues.tradingAddress ?? c?.tradingAddress ?? "",
    registrationAddress: customValues.registrationAddress ?? c?.registrationAddress ?? "",
    deliveryAddress: customValues.deliveryAddress ?? primaryAddr,
    deliveryAddresses,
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

  const setCompanyDetails = (
    updates:
      | Partial<CompanySettings>
      | ((prev: CompanySettings) => Partial<CompanySettings>)
  ) => {
    setCustomValues((prev) => {
      const current = { ...companyDetails, ...prev };
      const nextValues =
        typeof updates === "function" ? updates(current) : updates;
      return {
        ...prev,
        ...nextValues,
      };
    });
  };

  const handleSubmit = async (overrideAddresses?: DeliveryAddressItem[]): Promise<boolean> => {
    if (!companyDetails) return false;

    try {
      const addresses = overrideAddresses || deliveryAddresses;
      const primaryDelivery =
        addresses[0]?.address ||
        companyDetails.deliveryAddress ||
        companyDetails.tradingAddress ||
        "";

      await updateCompanyMutation({
        companyName: (companyDetails.companyName || "").trim(),
        tradingName: (companyDetails.tradingName || "").trim(),
        registrationNumber: (companyDetails.registrationNumber || "").trim(),
        vatNumber: (companyDetails.vatNumber || "").trim(),
        yearsInBusiness: (companyDetails.yearsInBusiness || "").trim(),
        registrationAddress: (companyDetails.registrationAddress || "").trim(),
        tradingAddress: (companyDetails.tradingAddress || "").trim(),
        deliveryAddress: primaryDelivery.trim(),
        deliveryAddresses: addresses,
      }).unwrap();

      toast.success("Company settings updated successfully!");
      return true;
    } catch (error) {
      showErrorToast(error, "Failed to update company settings");
      return false;
    }
  };

  return {
    loading,
    saving,
    companyDetails,
    setCompanyDetails,
    deliveryAddresses,
    setDeliveryAddresses,
    handleChange,
    handleSubmit,
    fetchCompanyDetails,
  };
}