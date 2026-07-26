import { X } from "lucide-react";
import Button from "../../../ui/Button";
import Loading from "../../../ui/Loading";
import BusinessInformation from "./BusinessInformation";
import DirectorInformation from "./DirectorInformation";
import BankingDetails from "./BankingDetails";
import TradeReferences from "./TradeReferences";

import useCreditRequest from "../../../../hooks/useCreditRequest";
import CreditAccountStepper from "./CreditAccountStepper";

export default function CreditRequestModal({
  open,
  onClose,
}: any) {
  const {
    loading,
    saving,

    step,
    formData,

    handleChange,
    handleTradeReferenceChange,

    nextStep,
    previousStep,
    handleSubmit,
  } = useCreditRequest();

  if (!open) return null;

  if (loading) return <Loading />;

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <BusinessInformation
            formData={formData.businessInformation}
            handleChange={handleChange}
          />
        );

      case 2:
        return (
          <DirectorInformation
            formData={formData.director}
            handleChange={handleChange}
          />
        );

      case 3:
        return (
          <BankingDetails
            formData={formData.bankingDetails}
            handleChange={handleChange}
          />
        );

      case 4:
        return (
          <TradeReferences
            formData={formData.tradeReferences}
            handleChange={handleTradeReferenceChange}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-2 md:p-6">
      <div className="flex max-h-[95vh] w-full max-w-7xl flex-col overflow-hidden rounded-3xl bg-neutral-100 p-2 md:p-6 gap-6 overflow-y-auto">

        {/* Header */}
        <div className="rounded rounded-2xl bg-white p-2 md:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-neutral-900">
                Credit Account Application
              </h2>

              <p className="mt-2 text-slate-500">
                Apply for a credit account to access Pay Later purchasing from
                approved suppliers.
              </p>
            </div>

            <button
              onClick={onClose}
              className="rounded-xl p-2 transition hover:bg-gray-100"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Stepper */}
        <div className="rounded rounded-2xl bg-white p-6">
          <CreditAccountStepper step={step} />
        </div>

        {/* Body */}
        <div className="flex-1 ">
          <div className="rounded-3xl bg-white p-6">
            {renderStep()}
          </div>
        </div>

        {/* Footer */}
        <div className="rounded rounded-2xl px-8">
          <div className="flex justify-between">
            <Button
              variant="secondary"
              disabled={step === 1}
              onClick={previousStep}
            >
              Back
            </Button>

            {step === 4 ? (
              <Button
                loading={saving}
                onClick={handleSubmit}
              >
                Submit Application
              </Button>
            ) : (
              <Button
                onClick={nextStep}
              >
                Continue
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}