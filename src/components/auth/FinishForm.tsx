import React, { useState } from 'react';
import type { UseFormRegister, FieldErrors, FieldValues, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import { Info, FileText, Check, X, ShieldCheck, ExternalLink, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppSelector } from '../../redux/hook';

interface FinishFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  role?: 'venue' | 'supplier';
}

export const FinishForm: React.FC<FinishFormProps> = ({ register, errors, watch, setValue, role = 'venue' }) => {
  const agreeToTerms = watch('agreeToTerms') || false;
  const agreeToAutoAcceptOrders = watch('agreeToAutoAcceptOrders') || false;
  const [showTermsModal, setShowTermsModal] = useState(false);

  const isVenue = role !== 'supplier';

  // Read saved registration data from Redux to display live audit record
  const venueData = useAppSelector((state) => state.auth?.venue);
  const supplierData = useAppSelector((state) => state.auth?.supplier);

  const activeData = isVenue ? venueData : supplierData;
  const companyInfo = (activeData?.company as Record<string, string>) || {};
  const ownerInfo = (activeData?.accountOwner as Record<string, string>) || {};

  const businessName = companyInfo.companyName || companyInfo.tradingName || (isVenue ? 'Venue Business' : 'Supplier Business');
  const personName = ownerInfo.fullName || 'Account Owner';
  const personEmail = ownerInfo.email || 'email@example.com';
  const personPosition = ownerInfo.position || 'Authorized Representative';
  const termsVersionName = isVenue ? 'Venue Terms v1.0' : 'Supplier Terms v1.0';

  const currentDateFormatted = new Date().toLocaleString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleCheckboxToggle = () => {
    setValue('agreeToTerms', !agreeToTerms, { shouldValidate: true, shouldDirty: true });
  };

  const handleAutoAcceptToggle = () => {
    setValue('agreeToAutoAcceptOrders', !agreeToAutoAcceptOrders, { shouldValidate: true, shouldDirty: true });
  };

  const termsText = isVenue
    ? "I confirm that I am authorised to act on behalf of the business and agree to the 22Veg Venue Terms & Conditions, 22Veg Privacy Notice and any applicable Credit Terms."
    : "I confirm that I am authorised to act on behalf of the business and agree to the 22Veg Supplier Terms & Conditions, Supplier Commercial Schedule & SLA, and applicable 22Veg policies.";

  return (
    <div className="bg-[#F8F9FA] p-4 md:p-6 rounded-2xl border border-[#F2F2F2] text-left space-y-6 animate-fade-in font-cormorant">
      {/* Header */}
      {isVenue && (
        <h3 className="text-[20px] font-semibold text-[#171515] font-cormorant">
          Almost Finished
        </h3>
      )}

      {/* Dropdown Question (Venue only) */}
      {isVenue && (
        <div>
          <label htmlFor="hearAboutUs" className="block text-sm font-semibold text-[#013220] mb-1.5 font-cormorant">
            How did you hear about us?
          </label>
          <div className="relative max-w-full">
            <select
              id="hearAboutUs"
              {...register('hearAboutUs')}
              className="block w-full rounded-xl border border-[#DEE4DF] bg-white px-4 py-2.5 text-sm text-[#013220] font-medium shadow-xs focus:border-[#013220] focus:ring-1 focus:ring-[#013220] outline-none transition appearance-none cursor-pointer font-cormorant"
              defaultValue=""
            >
              <option value="" disabled hidden>Select an option</option>
              <option value="google">Google Search</option>
              <option value="social">Social Media</option>
              <option value="wordOfMouth">Word of Mouth</option>
              <option value="supplier">Supplier Recommendation</option>
              <option value="other">Other</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#013220]">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
          {errors.hearAboutUs && (
            <p className="mt-1.5 text-xs text-red-600 font-cormorant">
              {errors.hearAboutUs.message as string}
            </p>
          )}
        </div>
      )}

      {/* Agreement Checkbox Section */}
      <div className="space-y-4">
        {/* 1. Terms & Conditions Checkbox */}
        <div className="space-y-1.5">
          <div
            onClick={handleCheckboxToggle}
            className={`flex items-start gap-3.5 select-none cursor-pointer group bg-white p-4 sm:p-5 rounded-2xl border transition-all ${
              agreeToTerms
                ? 'border-[#013220]/40 bg-[#F0F5F2]/40 shadow-xs'
                : 'border-[#DEE4DF] hover:border-[#013220]/30'
            }`}
          >
            <input
              type="checkbox"
              {...register('agreeToTerms')}
              className="sr-only"
              checked={agreeToTerms}
              readOnly
            />

            {/* Square Checkbox (not pre-ticked) */}
            <div
              className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition-all shrink-0 ${
                agreeToTerms
                  ? 'bg-[#013220] border-[#013220] text-white shadow-xs'
                  : 'border-[#CBD5E1] bg-white group-hover:border-[#013220]'
              }`}
            >
              {agreeToTerms && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
            </div>

            <div className="flex-1 space-y-2">
              <p className="text-[15px] sm:text-[16px] font-medium text-[#171515] leading-relaxed select-none font-cormorant">
                {termsText}
              </p>

              {/* View Terms & Conditions Button */}
              <div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowTermsModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#013220] hover:text-[#002214] underline underline-offset-4 decoration-[#013220]/50 hover:decoration-[#013220] cursor-pointer transition font-cormorant"
                >
                  <FileText className="w-4 h-4" />
                  <span>[View Terms & Conditions]</span>
                </button>
              </div>
            </div>
          </div>

          {errors.agreeToTerms && (
            <p className="text-xs text-red-600 font-semibold font-cormorant pl-1">
              {errors.agreeToTerms.message as string}
            </p>
          )}
        </div>

        {/* 2. Supplier Explicit Automatic Order Acceptance Checkbox */}
        {!isVenue && (
          <div className="space-y-1.5">
            <div
              onClick={handleAutoAcceptToggle}
              className={`flex items-start gap-3.5 select-none cursor-pointer group bg-white p-4 sm:p-5 rounded-2xl border transition-all ${
                agreeToAutoAcceptOrders
                  ? 'border-[#013220]/40 bg-[#F0F5F2]/40 shadow-xs'
                  : 'border-[#DEE4DF] hover:border-[#013220]/30'
              }`}
            >
              <input
                type="checkbox"
                {...register('agreeToAutoAcceptOrders')}
                className="sr-only"
                checked={agreeToAutoAcceptOrders}
                readOnly
              />

              {/* Square Checkbox (not pre-ticked) */}
              <div
                className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition-all shrink-0 ${
                  agreeToAutoAcceptOrders
                    ? 'bg-[#013220] border-[#013220] text-white shadow-xs'
                    : 'border-[#CBD5E1] bg-white group-hover:border-[#013220]'
                }`}
              >
                {agreeToAutoAcceptOrders && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
              </div>

              <div className="flex-1">
                <p className="text-[15px] sm:text-[16px] font-medium text-[#171515] leading-relaxed select-none font-cormorant">
                  I understand and agree that while my Supplier profile is active, Orders sent to my business through 22Veg will be automatically accepted and will not require manual confirmation.
                </p>
              </div>
            </div>

            {errors.agreeToAutoAcceptOrders && (
              <p className="text-xs text-red-600 font-semibold font-cormorant pl-1">
                {errors.agreeToAutoAcceptOrders.message as string}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Acceptance Record Audit Log Preview */}
      {(agreeToTerms || agreeToAutoAcceptOrders) && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          className="bg-white p-4 rounded-xl border border-[#D1E2D7] shadow-2xs space-y-2 text-xs text-[#475569] font-cormorant"
        >
          <div className="flex items-center justify-between pb-1.5 border-b border-[#F1F5F9]">
            <span className="font-bold text-[#013220] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#013220]" />
              Electronic Acceptance Record
            </span>
            <span className="text-[11px] font-semibold text-[#64748B] bg-[#F1F5F9] px-2 py-0.5 rounded-md">
              Audit Log
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pt-1 text-[13px]">
            <div>
              <span className="font-semibold text-[#171515]">22Veg Terms accepted:</span> {currentDateFormatted}
            </div>
            <div>
              <span className="font-semibold text-[#171515]">Accepted by:</span> {personName} {personPosition ? `(${personPosition})` : ''}
            </div>
            <div>
              <span className="font-semibold text-[#171515]">Email:</span> {personEmail}
            </div>
            <div>
              <span className="font-semibold text-[#171515]">Business:</span> {businessName}
            </div>
            <div>
              <span className="font-semibold text-[#171515]">Terms version:</span> {termsVersionName}
            </div>
            <div>
              <span className="font-semibold text-[#171515]">IP:</span> [recorded]
            </div>
            {!isVenue && (
              <div className="sm:col-span-2 text-emerald-800 font-semibold bg-emerald-50/60 px-2.5 py-1 rounded-lg border border-emerald-200/60 mt-1">
                ✓ Automatic Order Acceptance Policy: Agreed & Recorded
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Information Alert Block */}
      <div className="bg-[#F0F5F2] border border-[#D1E2D7] p-4 rounded-xl flex items-start gap-3">
        <Info className="w-5 h-5 text-[#013220] shrink-0 mt-0.5" />
        <p className="text-[14px] text-[#013220] font-medium leading-relaxed font-cormorant">
          {isVenue
            ? 'After submission, our team reviews your application — typically within 1–2 business days. Credit applications may take up to 15 days.'
            : 'Applications are typically reviewed within 1-2 business days. Credit applications may take up to 15 days.'}
        </p>
      </div>

      {/* Terms & Conditions Modal */}
      <AnimatePresence>
        {showTermsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 font-cormorant overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-[#ECECEC] text-left relative overflow-hidden font-cormorant my-8 max-h-[85vh] flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowTermsModal(false)}
                type="button"
                className="absolute top-5 right-5 text-gray-400 hover:text-[#013220] transition p-1.5 rounded-full hover:bg-[#F6F7F4] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-3 mb-4 pr-8">
                <div className="w-10 h-10 rounded-xl bg-[#F0F5F2] border border-[#D1E2D7] flex items-center justify-center text-[#013220] shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#013220] font-cormorant tracking-tight">
                    {isVenue ? '22Veg Venue Terms & Conditions' : '22Veg Supplier Terms & Conditions'}
                  </h3>
                  <p className="text-xs text-[#6B7280] font-medium font-cormorant">
                    Version: {termsVersionName} • Last updated: August 2026 • Legal Agreement
                  </p>
                </div>
              </div>

              {/* Scrollable Terms Content */}
              <div className="overflow-y-auto flex-1 pr-2 space-y-4 text-sm text-[#374151] font-cormorant border-y border-[#E5E7EB] py-4 leading-relaxed scrollbar-thin">
                {/* Electronic Acceptance Section */}
                <section className="space-y-2 bg-[#F6F7F4] p-4 rounded-xl border border-[#DEE4DF]">
                  <h4 className="text-base font-bold text-[#013220] flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-[#013220]" />
                    Electronic Acceptance
                  </h4>
                  <p className="text-xs sm:text-sm text-[#1F2937] leading-relaxed">
                    By registering an account and selecting the relevant acceptance checkbox, the person creating the account confirms that:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#374151]">
                    <li>They have read and agree to these Terms;</li>
                    <li>They are authorised to accept these Terms on behalf of the business;</li>
                    <li>They intend the business to be legally bound by these Terms; and</li>
                    <li>The electronic acceptance constitutes the business's agreement to these Terms.</li>
                  </ul>
                  <p className="text-xs text-[#4B5563] pt-1 leading-relaxed">
                    22Veg will retain a record of the acceptance, including the date, time, account details, and version of the Terms accepted. The person accepting the Terms is responsible for ensuring that they have appropriate authority to bind the business.
                  </p>
                </section>

                <section className="space-y-1.5">
                  <h4 className="text-base font-bold text-[#013220]">1. Authorization & Representation</h4>
                  <p>
                    By checking the confirmation box, you represent and warrant that you are duly authorized to act on behalf of the registered business and bind the business to these terms, the 22Veg Privacy Notice, and all relevant operational schedules.
                  </p>
                </section>

                {isVenue ? (
                  <>
                    <section className="space-y-1.5">
                      <h4 className="text-base font-bold text-[#013220]">2. Orders, Purchasing & Deliveries</h4>
                      <p>
                        Venues agree to review order details prior to placement. All deliveries must be inspected upon arrival. In the event of quality discrepancies or missing goods, issues should be reported within 24 hours through the 22Veg Venue portal.
                      </p>
                    </section>

                    <section className="space-y-1.5">
                      <h4 className="text-base font-bold text-[#013220]">3. Payment & Credit Terms</h4>
                      <p>
                        Card payments are processed securely upon checkout. Credit accounts are subject to underwriting review and trade reference verification. Standard payment terms for approved credit accounts are 30 days from invoice date.
                      </p>
                    </section>

                    <section className="space-y-1.5">
                      <h4 className="text-base font-bold text-[#013220]">4. Privacy Notice & Data Protection</h4>
                      <p>
                        We process your personal and business data strictly in accordance with UK GDPR and the 22Veg Privacy Notice (v1.0) to manage accounts, fulfill transactions, and provide platform support.
                      </p>
                    </section>
                  </>
                ) : (
                  <>
                    <section className="space-y-1.5">
                      <h4 className="text-base font-bold text-[#013220]">2. Automatic Order Acceptance & Service Level Agreement (SLA)</h4>
                      <p>
                        Suppliers explicitly acknowledge and agree that while their Supplier profile is active on 22Veg, all orders sent to the business through 22Veg will be automatically accepted upon placement and will not require manual confirmation. Suppliers commit to fulfilling accepted orders according to agreed delivery windows, quality standards, and price schedules published on the 22Veg platform.
                      </p>
                    </section>

                    <section className="space-y-1.5">
                      <h4 className="text-base font-bold text-[#013220]">3. Commission & Settlements</h4>
                      <p>
                        Platform commission fees (where applicable) are calculated on completed orders. Net disbursements will be remitted to the verified supplier bank account according to the standard settlement cycle.
                      </p>
                    </section>

                    <section className="space-y-1.5">
                      <h4 className="text-base font-bold text-[#013220]">4. Quality Assurance & Compliance Policies</h4>
                      <p>
                        All products supplied must comply with applicable food safety regulations, hygiene standards, and statutory requirements in the United Kingdom.
                      </p>
                    </section>
                  </>
                )}
              </div>

              {/* Modal Footer */}
              <div className="pt-4 flex items-center justify-between gap-3">
                <a
                  href="/Terms and Conditions.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#013220] hover:underline flex items-center gap-1 font-cormorant"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Download Full PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowTermsModal(false)}
                  className="px-6 py-2 rounded-xl bg-[#013220] hover:bg-[#002214] text-white text-sm font-semibold transition cursor-pointer font-cormorant"
                >
                  I Understand
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FinishForm;
