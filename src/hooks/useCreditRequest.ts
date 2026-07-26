import { useState } from "react";
import mockCreditRequest from "../data/mockCreditRequest";

export default function useCreditRequest() {
  const [loading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [step, setStep] = useState(1);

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

  const handleSubmit = async () => {
    try {
      setSaving(true);

      console.log(formData);
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return {
    loading,
    saving,

    step,
    formData,

    setStep,

    handleChange,
    handleTradeReferenceChange,

    nextStep,
    previousStep,
    handleSubmit,
  };
}