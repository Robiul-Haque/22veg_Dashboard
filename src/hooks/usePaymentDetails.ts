import { useEffect, useState } from "react";
import mockPaymentDetails from "../data/mockPaymentDetails";

export default function usePaymentDetails() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState<any>({
    accountName: "",
    bankName: "",
    bankAddress: "",
    accountNumber: "",
    sortCode: "",
  });

  useEffect(() => {
    fetchPaymentDetails();
  }, []);

  const fetchPaymentDetails = async () => {
    try {
      setLoading(true);

      // TODO: Replace with API
      await new Promise((resolve) => setTimeout(resolve, 500));

      setFormData(mockPaymentDetails);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setSaving(true);

      // TODO: Save API

      console.log(formData);
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleCreditRequest = () => {
    // TODO:
    console.log("Credit Account Request");
  };

  return {
    loading,
    saving,

    formData,

    handleChange,
    handleSubmit,
    handleCreditRequest,
  };
}