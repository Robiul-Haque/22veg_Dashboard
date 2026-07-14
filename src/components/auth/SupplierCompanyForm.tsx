import React from 'react';
import type { UseFormRegister, FieldErrors, FieldValues } from 'react-hook-form';

interface SupplierCompanyFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
}

export const SupplierCompanyForm: React.FC<SupplierCompanyFormProps> = ({ register, errors }) => {
  const [selectedValue, setSelectedValue] = React.useState('');

  return (
    <div className="bg-[#F8F9FA] p-4 md:p-8 rounded-xl border border-[#F2F2F2] text-left">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        {/* Full Company Name */}
        <div>
          <label htmlFor="companyName" className="block text-sm font-semibold text-neutral-dark mb-1">
            Full Company Name
          </label>
          <input
            id="companyName"
            type="text"
            placeholder="type your company name"
            {...register('companyName')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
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
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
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
            placeholder="type your registration number (ABN/VAT/TIN)"
            {...register('registrationNumber')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
          />
          {errors.registrationNumber && (
            <p className="mt-1 text-xs text-red-600">
              {errors.registrationNumber.message as string}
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
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
          />
          {errors.vatNumber && (
            <p className="mt-1 text-xs text-red-600">
              {errors.vatNumber.message as string}
            </p>
          )}
        </div>

        {/* Years in business */}
        <div>
          <label htmlFor="yearsInBusiness" className="block text-sm font-semibold text-neutral-dark mb-1">
            Years in bussiness
          </label>
          <div className="relative max-w-full">
            <select
              id="yearsInBusiness"
              {...register('yearsInBusiness', {
                onChange: (e) => setSelectedValue(e.target.value)
              })}
              className={`block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors appearance-none cursor-pointer ${
                selectedValue === '' ? 'text-gray-400 italic' : 'text-gray-700 font-normal'
              }`}
              defaultValue=""
            >
              <option value="" disabled hidden>type your registration number (ABN/VAT/TIN)</option>
              <option value="1">1 Year</option>
              <option value="2">2 Years</option>
              <option value="3">3 Years</option>
              <option value="4">4 Years</option>
              <option value="5+">5+ Years</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
              </svg>
            </div>
          </div>
          {errors.yearsInBusiness && (
            <p className="mt-1 text-xs text-red-600">
              {errors.yearsInBusiness.message as string}
            </p>
          )}
        </div>

        {/* Business Address */}
        <div>
          <label htmlFor="businessAddress" className="block text-sm font-semibold text-neutral-dark mb-1">
            Business Address
          </label>
          <input
            id="businessAddress"
            type="text"
            placeholder="YourCompany@gmail.com"
            {...register('businessAddress')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
          />
          {errors.businessAddress && (
            <p className="mt-1 text-xs text-red-600">
              {errors.businessAddress.message as string}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
