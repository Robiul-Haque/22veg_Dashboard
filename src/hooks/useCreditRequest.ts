import { useState } from "react";
import mockCreditRequest from "../data/mockCreditRequest";

export default function useCreditRequest() {
  const [loading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState<any>(mockCreditRequest);

  const handleChange = (
    section: string,
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    const updated = [...formData.tradeReferences];

    updated[index] = {
      ...updated[index],
      [name]: value,
    };

    setFormData((prev: any) => ({
      ...prev,
      tradeReferences: updated,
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

      // TODO API

      console.log(formData);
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