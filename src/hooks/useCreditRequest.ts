import { useState } from "react";
import mockCreditRequest from "../data/mockCreditRequest";

export default function useCreditRequest() {
  const [loading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<any>(mockCreditRequest);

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
    try {
      setSaving(true);
      await new Promise((resolve) => setTimeout(resolve, 800));
      console.log("Submitted credit request application:", formData);
      setIsSubmitted(true);
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => {
    setFormData(mockCreditRequest);
    setStep(1);
    setIsSubmitted(false);
  };

  return {
    loading,
    saving,
    step,
    isSubmitted,
    formData,
    setStep,
    goToStep,
    handleChange,
    handleTradeReferenceChange,
    nextStep,
    previousStep,
    handleSubmit,
    resetForm,
  };
}