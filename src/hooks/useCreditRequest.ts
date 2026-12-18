import { useMemo, useState } from "react";
import { toast } from "sonner";
import { showErrorToast } from "../utils/toastError";
import {
  useGetVenueCreditApplicationQuery,
  useSubmitVenueCreditApplicationMutation,
} from "../redux/features/credit/creditApi";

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

type CreditFormData = typeof INITIAL_FORM_DATA;
type CreditFormOverrides = {
  businessInformation?: Partial<CreditFormData["businessInformation"]>;
  director?: Partial<CreditFormData["director"]>;
  bankingDetails?: Partial<CreditFormData["bankingDetails"]>;
  tradeReferences?: {
    reference1?: Partial<CreditFormData["tradeReferences"]["reference1"]>;
    reference2?: Partial<CreditFormData["tradeReferences"]["reference2"]>;
  };
};

export default function useCreditRequest() {
  const { data: appResponse, isLoading: loading } = useGetVenueCreditApplicationQuery();
  const [submitMutation, { isLoading: saving }] = useSubmitVenueCreditApplicationMutation();

  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [agreedToCreditTerms, setAgreedToCreditTerms] = useState(false);
  const [overrides, setOverrides] = useState<CreditFormOverrides>({});

  const applicationState = appResponse?.data;

  const formData = useMemo(() => {
    const defaults = applicationState?.defaults;
    return {
      businessInformation: {
        ...INITIAL_FORM_DATA.businessInformation,
        ...(defaults?.businessInformation || {}),
        ...(overrides.businessInformation || {}),
      },
      director: {
        ...INITIAL_FORM_DATA.director,
        ...(defaults?.director || {}),
        ...(overrides.director || {}),
      },
      bankingDetails: {
        ...INITIAL_FORM_DATA.bankingDetails,
        ...(defaults?.bankingDetails || {}),
        ...(overrides.bankingDetails || {}),
      },
      tradeReferences: {
        reference1: {
          ...INITIAL_FORM_DATA.tradeReferences.reference1,
          ...(defaults?.tradeReferences?.reference1 || {}),
          ...(overrides.tradeReferences?.reference1 || {}),
        },
        reference2: {
          ...INITIAL_FORM_DATA.tradeReferences.reference2,
          ...(defaults?.tradeReferences?.reference2 || {}),
          ...(overrides.tradeReferences?.reference2 || {}),
        },
      },
    };
  }, [applicationState, overrides]);

  const handleChange = (
    section: string,
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setOverrides((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section as keyof typeof INITIAL_FORM_DATA] as Record<string, string> | undefined),
        [name]: value,
      },
    }));
  };

  const handleTradeReferenceChange = (
    reference: "reference1" | "reference2",
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setOverrides((prev) => ({
      ...prev,
      tradeReferences: {
        reference1: {
          ...(prev.tradeReferences?.reference1 || {}),
          ...(reference === "reference1" ? { [name]: value } : {}),
        },
        reference2: {
          ...(prev.tradeReferences?.reference2 || {}),
          ...(reference === "reference2" ? { [name]: value } : {}),
        },
      },
    }));
  };

  const nextStep = () => {
    if (step < 4) setStep((prev) => prev + 1);
  };

  const previousStep = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  const goToStep = (stepNumber: number) => {
    if (stepNumber >= 1 && stepNumber <= 4) setStep(stepNumber);
  };

  const handleSubmit = async () => {
    const creditTermsDoc = applicationState?.creditTermsDocument;
    if (creditTermsDoc && !agreedToCreditTerms) {
      toast.error("Please accept the Venue Credit Terms and Application before submitting.");
      return;
    }
    try {
      await submitMutation({
        ...formData,
        acceptedCreditTermsDocumentId: creditTermsDoc?.id,
      }).unwrap();
      setIsSubmitted(true);
      toast.success("Credit account application submitted successfully!");
    } catch (error) {
      showErrorToast(error, "Failed to submit credit account application");
    }
  };

  const resetForm = () => {
    setStep(1);
    setIsSubmitted(false);
    setAgreedToCreditTerms(false);
    setOverrides({});
  };

  return {
    loading,
    saving,
    step,
    isSubmitted,
    formData,
    applicationState,
    agreedToCreditTerms,
    setAgreedToCreditTerms,
    goToStep,
    handleChange,
    handleTradeReferenceChange,
    nextStep,
    previousStep,
    handleSubmit,
    resetForm,
  };
}
