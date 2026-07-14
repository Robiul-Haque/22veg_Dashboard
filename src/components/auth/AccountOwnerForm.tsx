import React, { useState } from 'react';
import type { UseFormRegister, FieldErrors, FieldValues } from 'react-hook-form';
import { Eye, EyeOff, Info } from 'lucide-react';

interface AccountOwnerFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
}

export const AccountOwnerForm: React.FC<AccountOwnerFormProps> = ({ register, errors }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="space-y-4">
      <div className="bg-[#F8F9FA] p-4 md:p-6 rounded-xl border border-[#F2F2F2]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-left">
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-neutral-dark mb-1">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="type your name"
              {...register('fullName')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.fullName.message as string}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-neutral-dark mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="type your email address"
              {...register('email')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">
                {errors.email.message as string}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-semibold text-neutral-dark mb-1">
              Phone Number
            </label>
            <input
              id="phoneNumber"
              type="text"
              placeholder="+44 7700 900000"
              {...register('phoneNumber')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
            />
            {errors.phoneNumber && (
              <p className="mt-1 text-xs text-red-600">
                {errors.phoneNumber.message as string}
              </p>
            )}
          </div>

          {/* Position */}
          <div>
            <label htmlFor="position" className="block text-sm font-semibold text-neutral-dark mb-1">
              Position
            </label>
            <input
              id="position"
              type="text"
              placeholder="Owner / Director"
              {...register('position')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
            />
            {errors.position && (
              <p className="mt-1 text-xs text-red-600">
                {errors.position.message as string}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-neutral-dark mb-1">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="***************"
                {...register('password')}
                className="block w-full rounded-lg border border-[#F4F4F4] bg-white pl-4 pr-10 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">
                {errors.password.message as string}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-semibold text-neutral-dark mb-1">
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="***************"
                {...register('confirmPassword')}
                className="block w-full rounded-lg border border-[#F4F4F4] bg-white pl-4 pr-10 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-600">
                {errors.confirmPassword.message as string}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Info Alert Box */}
      <div className="flex items-center gap-3 bg-[#ECFDF5] border border-[#D1FAE5] rounded-xl p-4 text-left shadow-sm">
        <Info className="w-5 h-5 text-[#059669] shrink-0" />
        <p className="text-sm font-medium text-[#047857]">
          This user will become the Primary Account Owner and will have full access to the account.
        </p>
      </div>
    </div>
  );
};
