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
              placeholder="type your account name"
              {...register('reference1CompanyName')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.reference1CompanyName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference1CompanyName.message as string}
              </p>
            )}
          </div>

          {/* Email address */}
          <div>
            <label htmlFor="reference1EmailAddress" className="block text-sm font-semibold text-neutral-dark mb-1">
              Email address
            </label>
            <input
              id="reference1EmailAddress"
              type="email"
              placeholder="Example @ gmail.com"
              {...register('reference1EmailAddress')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.reference1EmailAddress && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference1EmailAddress.message as string}
              </p>
            )}
          </div>

          {/* Contact address */}
          <div>
            <label htmlFor="reference1ContactAddress" className="block text-sm font-semibold text-neutral-dark mb-1">
              Contact address
            </label>
            <input
              id="reference1ContactAddress"
              type="text"
              placeholder="Example @ gmail.com"
              {...register('reference1ContactAddress')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.reference1ContactAddress && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference1ContactAddress.message as string}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="reference1PhoneNumber" className="block text-sm font-semibold text-neutral-dark mb-1">
              Phone Number
            </label>
            <input
              id="reference1PhoneNumber"
              type="text"
              placeholder="+44 7700 900000"
              {...register('reference1PhoneNumber')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.reference1PhoneNumber && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference1PhoneNumber.message as string}
              </p>
            )}
          </div>

          {/* Years Trading Together */}
          <div>
            <label htmlFor="reference1YearsTrading" className="block text-sm font-semibold text-neutral-dark mb-1">
              Years Trading Together
            </label>
            <div className="relative">
              <select
                id="reference1YearsTrading"
                {...register('reference1YearsTrading')}
                className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors appearance-none cursor-pointer text-gray-700"
              >
                <option value="">Select years</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="5+">5+</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                </svg>
              </div>
            </div>
            {errors.reference1YearsTrading && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference1YearsTrading.message as string}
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
              placeholder="type your account name"
              {...register('reference2CompanyName')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.reference2CompanyName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference2CompanyName.message as string}
              </p>
            )}
          </div>

          {/* Email address */}
          <div>
            <label htmlFor="reference2EmailAddress" className="block text-sm font-semibold text-neutral-dark mb-1">
              Email address
            </label>
            <input
              id="reference2EmailAddress"
              type="email"
              placeholder="Example @ gmail.com"
              {...register('reference2EmailAddress')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.reference2EmailAddress && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference2EmailAddress.message as string}
              </p>
            )}
          </div>

          {/* Contact address */}
          <div>
            <label htmlFor="reference2ContactAddress" className="block text-sm font-semibold text-neutral-dark mb-1">
              Contact address
            </label>
            <input
              id="reference2ContactAddress"
              type="text"
              placeholder="Example @ gmail.com"
              {...register('reference2ContactAddress')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.reference2ContactAddress && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference2ContactAddress.message as string}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="reference2PhoneNumber" className="block text-sm font-semibold text-neutral-dark mb-1">
              Phone Number
            </label>
            <input
              id="reference2PhoneNumber"
              type="text"
              placeholder="+44 7700 900000"
              {...register('reference2PhoneNumber')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.reference2PhoneNumber && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference2PhoneNumber.message as string}
              </p>
            )}
          </div>

          {/* Years Trading Together */}
          <div>
            <label htmlFor="reference2YearsTrading" className="block text-sm font-semibold text-neutral-dark mb-1">
              Years Trading Together
            </label>
            <div className="relative">
              <select
                id="reference2YearsTrading"
                {...register('reference2YearsTrading')}
                className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors appearance-none cursor-pointer text-gray-700"
              >
                <option value="">Select years</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="5+">5+</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                </svg>
              </div>
            </div>
            {errors.reference2YearsTrading && (
              <p className="mt-1 text-xs text-red-600">
                {errors.reference2YearsTrading.message as string}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
