import { X, CheckCircle2, ShieldCheck, ArrowRight, Building } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../../../ui/Button";
import Loading from "../../../ui/Loading";
import BusinessInformation from "./BusinessInformation";
import DirectorInformation from "./DirectorInformation";
import BankingDetails from "./BankingDetails";
import TradeReferences from "./TradeReferences";
import useCreditRequest from "../../../../hooks/useCreditRequest";
import CreditAccountStepper from "./CreditAccountStepper";
import { renderMarkdownToHtml } from "../../../../utils/markdownRenderer";

interface CreditRequestModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function CreditRequestModal({
  open,
  onClose,
  onSuccess,
}: CreditRequestModalProps) {
  const {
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
  } = useCreditRequest();

  if (!open) return null;

  if (loading) return <Loading />;

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleDone = () => {
    if (onSuccess) onSuccess();
    handleClose();
  };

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
          <div className="space-y-6">
            <TradeReferences
              formData={formData.tradeReferences}
              handleChange={handleTradeReferenceChange}
            />
            {applicationState?.creditTermsDocument && (
              <div className="rounded-2xl border border-[#D1E2D7] bg-[#F6F7F4] p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-[#013220]">
                    {applicationState.creditTermsDocument.title}
                  </h4>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-[#013220]">
                    Version {applicationState.creditTermsDocument.version}
                  </span>
                </div>
                <div
                  className="max-h-48 overflow-y-auto rounded-xl border border-gray-200 bg-white p-4 text-xs text-gray-700"
                  dangerouslySetInnerHTML={{
                    __html: renderMarkdownToHtml(applicationState.creditTermsDocument.content),
                  }}
                />
                <label className="flex cursor-pointer items-start gap-3 text-sm font-medium text-[#171515]">
                  <input
                    type="checkbox"
                    checked={agreedToCreditTerms}
                    onChange={(e) => setAgreedToCreditTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#013220]"
                  />
                  <span>
                    I confirm I have read and accept the {applicationState.creditTermsDocument.title} (v
                    {applicationState.creditTermsDocument.version}) on behalf of the business.
                  </span>
                </label>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-999 flex items-center justify-center bg-black/50 backdrop-blur-xs p-3 md:p-6 font-cormorant overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-[#F8FAFC] shadow-2xl border border-gray-200 overflow-y-auto"
        >
          {isSubmitted ? (
            /* Success State */
            <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center bg-white my-auto">
              <div className="w-20 h-20 rounded-full bg-[#E2EBE5] flex items-center justify-center text-[#013220] mb-6 shadow-sm">
                <CheckCircle2 size={44} className="text-[#013220]" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#013220] mb-3">
                Credit Account Application Submitted!
              </h2>

              <p className="text-gray-600 max-w-xl text-base sm:text-lg mb-6 leading-relaxed">
                Thank you for your application. Our credit underwriting team is reviewing your business details and trade references.
              </p>

              <div className="w-full max-w-md rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] p-5 text-left mb-8 space-y-2">
                <div className="flex items-center gap-2 text-[#013220] font-semibold text-sm">
                  <ShieldCheck size={18} />
                  <span>What happens next?</span>
                </div>
                <ul className="text-xs sm:text-sm text-slate-700 space-y-1.5 list-disc list-inside">
                  <li>Applications typically process within <strong>10–15 business days</strong>.</li>
                  <li>You will receive an email confirmation once trade references are verified.</li>
                  <li>In the meantime, you can continue placing orders instantly via <strong>Card Payments</strong>.</li>
                </ul>
              </div>

              <Button onClick={handleDone} className="px-8 py-3 text-base">
                Done & Return to Settings
              </Button>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="bg-white p-6 md:p-8 border-b border-gray-100">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#013220] mb-1">
                      <Building size={16} />
                      <span>Credit Account Request</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] tracking-tight">
                      Apply for 30-Day Credit Account
                    </h2>
                    <p className="mt-1 text-slate-500 text-sm sm:text-base">
                      Access flexible Pay Later terms and credit purchasing with approved wholesale suppliers.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-full p-2 text-gray-400 hover:text-[#013220] hover:bg-gray-100 transition cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X size={22} />
                  </button>
                </div>

                {/* Stepper */}
                <div className="mt-8 pt-4 border-t border-gray-100">
                  <CreditAccountStepper step={step} onStepClick={goToStep} />
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 p-6 md:p-8 bg-white min-h-75">
                {renderStep()}
              </div>

              {/* Footer */}
              <div className="bg-[#F8FAFC] px-6 md:px-8 py-4 border-t border-gray-200 flex items-center justify-between">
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
                    <span>Continue</span>
                    <ArrowRight size={16} className="ml-1 inline" />
                  </Button>
                )}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
