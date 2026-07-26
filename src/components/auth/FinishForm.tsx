import React from 'react';
import type { UseFormRegister, FieldErrors, FieldValues, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import { Info, FileText, Check } from 'lucide-react';

interface FinishFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  role?: 'venue' | 'supplier';
}

export const FinishForm: React.FC<FinishFormProps> = ({ register, errors, watch, setValue, role }) => {
  const agreeToTerms = watch('agreeToTerms') || false;

  const handleCheckboxToggle = () => {
    setValue('agreeToTerms', !agreeToTerms, { shouldValidate: true, shouldDirty: true });
  };

  return (
    <div className="bg-[#F8F9FA] p-4 md:p-6 rounded-xl border border-[#F2F2F2] text-left space-y-6 animate-fade-in">
      {/* Header */}
      {role !== 'supplier' && (
        <h3 className="text-[18px] font-semibold text-[#171515]">
          Team member 1
        </h3>
      )}

      {/* Dropdown Question */}
      {role !== 'supplier' && (
        <div>
          <label htmlFor="hearAboutUs" className="block text-sm font-semibold text-neutral-dark mb-1">
            How did you hear about us?
          </label>
          <div className="relative max-w-full">
            <select
              id="hearAboutUs"
              {...register('hearAboutUs')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2.5 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors appearance-none cursor-pointer text-gray-700"
              defaultValue=""
            >
              <option value="" disabled hidden>Select an option</option>
              <option value="google">Google Search</option>
              <option value="social">Social Media</option>
              <option value="wordOfMouth">Word of Mouth</option>
              <option value="supplier">Supplier Recommendation</option>
              <option value="other">Other</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
          {errors.hearAboutUs && (
            <p className="mt-1 text-xs text-red-600">
              {errors.hearAboutUs.message as string}
            </p>
          )}
        </div>
      )}

      {/* Agreement Checkbox */}
      <div>
        <div
          onClick={handleCheckboxToggle}
          className="flex items-start gap-3 select-none cursor-pointer group bg-white p-4 rounded-xl border border-[#F2F2F2]"
        >
          <input
            type="checkbox"
            {...register('agreeToTerms')}
            className="sr-only"
            checked={agreeToTerms}
            readOnly
          />
          {/* Circular Checked Selector */}
          <div
            className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center border transition-colors shrink-0 ${agreeToTerms
                ? 'bg-primary-green border-primary-green text-white'
                : 'border-[#CBD5E1] bg-white group-hover:border-gray-400'
              }`}
          >
            {agreeToTerms && <Check className="w-3 h-3 stroke-3" />}
          </div>
          <span className="text-[14px] font-medium text-gray-700 leading-normal select-none">
            {role === 'supplier' 
              ? 'I agree to the 22Veg Terms & Conditions.'
              : "I agree to 22Veg's T&C's This user will become the Primary Account Owner and will have full access to the account."}
          </span>
        </div>
        {role === 'supplier' && (
          <p className="text-[13px] text-gray-500 font-normal leading-relaxed mt-2 text-left pl-1">
            This user will be registered as the Primary Account Owner and will have full administrative access to the account.
          </p>
        )}
        {errors.agreeToTerms && (
          <p className="mt-1 text-xs text-red-600">
            {errors.agreeToTerms.message as string}
          </p>
        )}
      </div>

      {/* Information Alert Block */}
      <div className="bg-primary-green/5 border border-primary-green/15 p-4 rounded-xl flex items-start gap-3">
        <Info className="w-5 h-5 text-primary-green shrink-0 mt-0.5" />
        <p className="text-[14px] text-gray-700 font-normal leading-relaxed">
          {role === 'supplier'
            ? 'Applications are typically reviewed within 1-2 business days. Credit applications may take up to 15 days.'
            : 'After submission, our team reviews your application — typically within 1–2 business days. Credit applications may take up to 15 days.'}
        </p>
      </div>

      {/* Terms PDF block */}
      <div className="bg-[#FEFBF7] border border-[#F5E6D3] p-4 rounded-xl flex items-center gap-3">
        <FileText className="w-5 h-5 text-gray-500 shrink-0" />
        <a
          href="/Terms and Conditions.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[14px] text-gray-700 font-normal hover:text-gray-900 cursor-pointer underline decoration-dotted"
        >
          Terms and Conditions.pdf
        </a>
      </div>
    </div>
  );
};
