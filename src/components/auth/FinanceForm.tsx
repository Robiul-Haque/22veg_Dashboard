import React from 'react';
import type { UseFormRegister, FieldErrors, FieldValues } from 'react-hook-form';

interface FinanceFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
}

export const FinanceForm: React.FC<FinanceFormProps> = ({ register, errors }) => {
  return (
    <div className="bg-[#F8F9FA] p-4 md:p-8 rounded-xl border border-[#F2F2F2]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 text-left">
        {/* Accountant Column */}
        <div className="space-y-4">
          <h3 className="text-[20px] font-semibold text-[#171515] mb-2">
            Accountant
          </h3>
          
          {/* Full Name */}
          <div>
            <label htmlFor="accountantName" className="block text-sm font-semibold text-neutral-dark mb-1">
              Full Name
            </label>
            <input
              id="accountantName"
              type="text"
              placeholder="type your account name"
              {...register('accountantName')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.accountantName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.accountantName.message as string}
              </p>
            )}
          </div>

          {/* Email address */}
          <div>
            <label htmlFor="accountantEmail" className="block text-sm font-semibold text-neutral-dark mb-1">
              Email address
            </label>
            <input
              id="accountantEmail"
              type="email"
              placeholder="Example @ gmail.com"
              {...register('accountantEmail')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.accountantEmail && (
              <p className="mt-1 text-xs text-red-600">
                {errors.accountantEmail.message as string}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="accountantPhone" className="block text-sm font-semibold text-neutral-dark mb-1">
              Phone Number
            </label>
            <input
              id="accountantPhone"
              type="text"
              placeholder="+44 7700 900000"
              {...register('accountantPhone')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.accountantPhone && (
              <p className="mt-1 text-xs text-red-600">
                {errors.accountantPhone.message as string}
              </p>
            )}
          </div>
        </div>

        {/* Company Director Column */}
        <div className="space-y-4">
          <h3 className="text-[20px] font-semibold text-[#171515] mb-2">
            Company Director
          </h3>

          {/* Full Name */}
          <div>
            <label htmlFor="directorName" className="block text-sm font-semibold text-neutral-dark mb-1">
              Full Name
            </label>
            <input
              id="directorName"
              type="text"
              placeholder="type your account name"
              {...register('directorName')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.directorName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.directorName.message as string}
              </p>
            )}
          </div>

          {/* Email address */}
          <div>
            <label htmlFor="directorEmail" className="block text-sm font-semibold text-neutral-dark mb-1">
              Email address
            </label>
            <input
              id="directorEmail"
              type="email"
              placeholder="Example @ gmail.com"
              {...register('directorEmail')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.directorEmail && (
              <p className="mt-1 text-xs text-red-600">
                {errors.directorEmail.message as string}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="directorPhone" className="block text-sm font-semibold text-neutral-dark mb-1">
              Phone Number
            </label>
            <input
              id="directorPhone"
              type="text"
              placeholder="+44 7700 900000"
              {...register('directorPhone')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
            />
            {errors.directorPhone && (
              <p className="mt-1 text-xs text-red-600">
                {errors.directorPhone.message as string}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
