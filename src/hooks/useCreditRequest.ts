import { useState } from "react";
import { toast } from "sonner";

const INITIAL_FORM_DATA = {
  businessInformation: {
    registeredBusinessName: "",
    tradingName: "",
    companyRegistrationNumber: "",
    yearsInBusiness: "",
    vatNumber: "",
    registeredBusinessAddress: "",
    tradingAddress: "",
  },
  director: {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    homeAddress: "",
  },
  bankingDetails: {
    accountName: "",
    bankName: "",
    accountNumber: "",
    sortCode: "",
    bankAddress: "",
  },
  tradeReferences: {
    reference1: {
      companyName: "",
      email: "",
      address: "",
      phone: "",
      years: "",
    },
    reference2: {
      companyName: "",
      email: "",
      address: "",
      phone: "",
      years: "",
    },
  },
};

export default function useCreditRequest() {
  const [loading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<any>(INITIAL_FORM_DATA);

  const handleChange = (
    section: string,
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev: any) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [name]: value,
      },
    }));
  };

  const handleTradeReferenceChange = (
    reference: "reference1" | "reference2",
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev: any) => ({
      ...prev,
      tradeReferences: {
        ...prev.tradeReferences,
        [reference]: {
          ...prev.tradeReferences[reference],
          [name]: value,
        },
      },
    }));
  };

  const nextStep = () => {
    if (step < 4) {
      setStep((prev) => prev + 1);
    }
  };

  const previousStep = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  const goToStep = (stepNumber: number) => {
    if (stepNumber >= 1 && stepNumber <= 4) {
      setStep(stepNumber);
    }
  };

  const handleSubmit = async () => {
    setSaving(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setIsSubmitted(true);
      toast.success("Credit account application submitted successfully!");
    } catch {
      toast.error("Failed to submit credit account application");
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setIsSubmitted(false);
    setFormData(INITIAL_FORM_DATA);
  };

  return {
    loading,
    saving,
    step,
    isSubmitted,
    formData,
    goToStep,
    handleChange,
    handleTradeReferenceChange,
    nextStep,
    previousStep,
    handleSubmit,
    resetForm,
  };
}