import React from 'react';
import type { UseFormRegister, FieldErrors, FieldValues } from 'react-hook-form';

interface CompanyFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
}

export const CompanyForm: React.FC<CompanyFormProps> = ({ register, errors }) => {
  return (
    <div className="bg-[#F8F9FA] p-4 md:p-6 rounded-xl border border-[#F2F2F2] space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-left">
        {/* Company Name */}
        <div>
          <label htmlFor="companyName" className="block text-sm font-semibold text-neutral-dark mb-1">
            Company Name
          </label>
          <input
            id="companyName"
            type="text"
            placeholder="type your company name"
            {...register('companyName')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-600">
              {errors.companyName.message as string}
            </p>
          )}
        </div>

        {/* Trading Name */}
        <div>
          <label htmlFor="tradingName" className="block text-sm font-semibold text-neutral-dark mb-1">
            Trading Name
          </label>
          <input
            id="tradingName"
            type="text"
            placeholder="type your trading name"
            {...register('tradingName')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
          />
          {errors.tradingName && (
            <p className="mt-1 text-xs text-red-600">
              {errors.tradingName.message as string}
            </p>
          )}
        </div>

        {/* Registration Number */}
        <div>
          <label htmlFor="registrationNumber" className="block text-sm font-semibold text-neutral-dark mb-1">
            Registration Number
          </label>
          <input
            id="registrationNumber"
            type="text"
            placeholder="type your registration number"
            {...register('registrationNumber')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
          />
          {errors.registrationNumber && (
            <p className="mt-1 text-xs text-red-600">
              {errors.registrationNumber.message as string}
            </p>
          )}
        </div>

        {/* Years in Business */}
        <div>
          <label htmlFor="yearsInBusiness" className="block text-sm font-semibold text-neutral-dark mb-1">
            Years in business
          </label>
          <input
            id="yearsInBusiness"
            type="text"
            placeholder="type your registration number (ABN/VAT/TIN)"
            {...register('yearsInBusiness')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
          />
          {errors.yearsInBusiness && (
            <p className="mt-1 text-xs text-red-600">
              {errors.yearsInBusiness.message as string}
            </p>
          )}
        </div>

        {/* VAT Number */}
        <div>
          <label htmlFor="vatNumber" className="block text-sm font-semibold text-neutral-dark mb-1">
            VAT Number
          </label>
          <input
            id="vatNumber"
            type="text"
            placeholder="GB123456789"
            {...register('vatNumber')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
          />
          {errors.vatNumber && (
            <p className="mt-1 text-xs text-red-600">
              {errors.vatNumber.message as string}
            </p>
          )}
        </div>

        {/* Trading Address */}
        <div>
          <label htmlFor="tradingAddress" className="block text-sm font-semibold text-neutral-dark mb-1">
            Trading Address
          </label>
          <input
            id="tradingAddress"
            type="text"
            placeholder="YourCompany@gmail.com"
            {...register('tradingAddress')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
          />
          {errors.tradingAddress && (
            <p className="mt-1 text-xs text-red-600">
              {errors.tradingAddress.message as string}
            </p>
          )}
        </div>

        {/* Registration Address (span 2 columns) */}
        <div className="md:col-span-2">
          <label htmlFor="registrationAddress" className="block text-sm font-semibold text-neutral-dark mb-1">
            Registration Address
          </label>
          <input
            id="registrationAddress"
            type="text"
            placeholder="YourCompany@gmail.com"
            {...register('registrationAddress')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
          />
          {errors.registrationAddress && (
            <p className="mt-1 text-xs text-red-600">
              {errors.registrationAddress.message as string}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};