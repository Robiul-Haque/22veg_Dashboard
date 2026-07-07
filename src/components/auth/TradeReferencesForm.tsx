import React from 'react';
import type { UseFormRegister, FieldErrors, FieldValues } from 'react-hook-form';

interface TradeReferencesFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
}

export const TradeReferencesForm: React.FC<TradeReferencesFormProps> = ({ register, errors }) => {
  return (
    <div className="bg-[#F8F9FA] p-4 md:p-8 rounded-xl border border-[#F2F2F2]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 text-left">
        {/* Reference 1 */}
        <div className="space-y-4">
          <h3 className="text-[20px] font-semibold text-[#171515] mb-2">
            Reference 1
          </h3>
          
          {/* Company Name */}
          <div>
            <label htmlFor="reference1CompanyName" className="block text-sm font-semibold text-neutral-dark mb-1">
              Company Name
            </label>
            <input
              id="reference1CompanyName"
              type="text"
              placeholder="type company name"
              {...register('reference1CompanyName')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.reference1CompanyName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference1CompanyName.message as string}
              </p>
            )}
          </div>

          {/* Contact Name */}
          <div>
            <label htmlFor="reference1ContactName" className="block text-sm font-semibold text-neutral-dark mb-1">
              Contact Name
            </label>
            <input
              id="reference1ContactName"
              type="text"
              placeholder="type contact name"
              {...register('reference1ContactName')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.reference1ContactName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference1ContactName.message as string}
              </p>
            )}
          </div>

          {/* Contact Email */}
          <div>
            <label htmlFor="reference1ContactEmail" className="block text-sm font-semibold text-neutral-dark mb-1">
              Contact Email
            </label>
            <input
              id="reference1ContactEmail"
              type="email"
              placeholder="Example @ gmail.com"
              {...register('reference1ContactEmail')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.reference1ContactEmail && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference1ContactEmail.message as string}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="reference1ContactPhone" className="block text-sm font-semibold text-neutral-dark mb-1">
              Phone Number
            </label>
            <input
              id="reference1ContactPhone"
              type="text"
              placeholder="+44 7700 900000"
              {...register('reference1ContactPhone')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.reference1ContactPhone && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference1ContactPhone.message as string}
              </p>
            )}
          </div>
        </div>

        {/* Reference 2 */}
        <div className="space-y-4">
          <h3 className="text-[20px] font-semibold text-[#171515] mb-2">
            Reference 2
          </h3>
          
          {/* Company Name */}
          <div>
            <label htmlFor="reference2CompanyName" className="block text-sm font-semibold text-neutral-dark mb-1">
              Company Name
            </label>
            <input
              id="reference2CompanyName"
              type="text"
              placeholder="type company name"
              {...register('reference2CompanyName')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.reference2CompanyName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference2CompanyName.message as string}
              </p>
            )}
          </div>

          {/* Contact Name */}
          <div>
            <label htmlFor="reference2ContactName" className="block text-sm font-semibold text-neutral-dark mb-1">
              Contact Name
            </label>
            <input
              id="reference2ContactName"
              type="text"
              placeholder="type contact name"
              {...register('reference2ContactName')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.reference2ContactName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference2ContactName.message as string}
              </p>
            )}
          </div>

          {/* Contact Email */}
          <div>
            <label htmlFor="reference2ContactEmail" className="block text-sm font-semibold text-neutral-dark mb-1">
              Contact Email
            </label>
            <input
              id="reference2ContactEmail"
              type="email"
              placeholder="Example @ gmail.com"
              {...register('reference2ContactEmail')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.reference2ContactEmail && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference2ContactEmail.message as string}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="reference2ContactPhone" className="block text-sm font-semibold text-neutral-dark mb-1">
              Phone Number
            </label>
            <input
              id="reference2ContactPhone"
              type="text"
              placeholder="+44 7700 900000"
              {...register('reference2ContactPhone')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.reference2ContactPhone && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference2ContactPhone.message as string}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
