import React from 'react';
import type { UseFormRegister, FieldErrors, FieldValues, UseFormWatch } from 'react-hook-form';
import { CreditCard } from 'lucide-react';

interface PaymentFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
  role?: 'venue' | 'supplier';
}

export const PaymentForm: React.FC<PaymentFormProps> = ({ register, errors, watch, role }) => {
  const paymentMethod = role === 'supplier' ? 'card' : (watch('paymentMethod') || 'card');

  return (
    <div className="space-y-8">
      {/* Payment Selection Cards */}
      {role !== 'supplier' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {/* Card Payments Option */}
          <label
            className={`relative flex items-start gap-4 p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
              paymentMethod === 'card'
                ? 'border-primary-green bg-primary-green/5 shadow-[0_4px_20px_rgba(22,163,74,0.03)]'
                : 'border-[#E2E8F0] hover:border-gray-300 bg-white'
            }`}
          >
            <input
              type="radio"
              value="card"
              {...register('paymentMethod')}
              className="sr-only"
              defaultChecked
            />
            {/* Custom Radio Circle */}
            <div className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${
              paymentMethod === 'card' ? 'border-primary-green' : 'border-[#CBD5E1]'
            }`}>
              {paymentMethod === 'card' && (
                <div className="w-2.5 h-2.5 rounded-full bg-primary-green" />
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <CreditCard className={`w-5 h-5 ${paymentMethod === 'card' ? 'text-primary-green' : 'text-gray-500'}`} />
                <span className="font-semibold text-[#171515] text-[18px]">Card Payments</span>
              </div>
              <p className="text-[14px] text-gray-500 font-normal leading-relaxed">
                Payments will be processed securely through Stripe.
              </p>
            </div>
          </label>

          {/* Apply for Credit Account Option */}
          <label
            className={`relative flex items-start gap-4 p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
              paymentMethod === 'credit'
                ? 'border-primary-green bg-primary-green/5 shadow-[0_4px_20px_rgba(22,163,74,0.03)]'
                : 'border-[#E2E8F0] hover:border-gray-300 bg-white'
            }`}
          >
            <input
              type="radio"
              value="credit"
              {...register('paymentMethod')}
              className="sr-only"
            />
            {/* Custom Radio Circle */}
            <div className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${
              paymentMethod === 'credit' ? 'border-primary-green' : 'border-[#CBD5E1]'
            }`}>
              {paymentMethod === 'credit' && (
                <div className="w-2.5 h-2.5 rounded-full bg-primary-green" />
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <CreditCard className={`w-5 h-5 ${paymentMethod === 'credit' ? 'text-primary-green' : 'text-gray-500'}`} />
                <span className="font-semibold text-[#171515] text-[18px]">Apply for Credit Account</span>
              </div>
              <p className="text-[14px] text-gray-500 font-normal leading-relaxed">
                Approval may take up to 15 days. While you wait, you can place orders instantly using card payments.
              </p>
            </div>
          </label>
        </div>
      )}

      {/* BANK DETAILS Section */}
      <div className="bg-[#F8F9FA] p-4 md:p-8 rounded-xl border border-[#F2F2F2] text-left">
        <h4 className="text-sm font-bold text-[#515151] tracking-wider mb-6 uppercase">BANK DETAILS</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          {/* Account Name */}
          <div>
            <label htmlFor="accountName" className="block text-sm font-semibold text-neutral-dark mb-1">
              Account Name
            </label>
            <input
              id="accountName"
              type="text"
              placeholder="type your account name"
              {...register('accountName')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.accountName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.accountName.message as string}
              </p>
            )}
          </div>

          {/* Account Number */}
          <div>
            <label htmlFor="accountNumber" className="block text-sm font-semibold text-neutral-dark mb-1">
              Account Number
            </label>
            <input
              id="accountNumber"
              type="text"
              placeholder="Example: rt.gmafl.com"
              {...register('accountNumber')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.accountNumber && (
              <p className="mt-1 text-xs text-red-600">
                {errors.accountNumber.message as string}
              </p>
            )}
          </div>

          {/* Bank Name */}
          <div>
            <label htmlFor="bankName" className="block text-sm font-semibold text-neutral-dark mb-1">
              Bank Name
            </label>
            <input
              id="bankName"
              type="text"
              placeholder="type your account name"
              {...register('bankName')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.bankName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.bankName.message as string}
              </p>
            )}
          </div>

          {/* Sort Code */}
          <div>
            <label htmlFor="sortCode" className="block text-sm font-semibold text-neutral-dark mb-1">
              Sort Code
            </label>
            <input
              id="sortCode"
              type="text"
              placeholder="type your account name"
              {...register('sortCode')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.sortCode && (
              <p className="mt-1 text-xs text-red-600">
                {errors.sortCode.message as string}
              </p>
            )}
          </div>

          {/* Bank Address */}
          <div>
            <label htmlFor="bankAddress" className="block text-sm font-semibold text-neutral-dark mb-1">
              Bank Address
            </label>
            <input
              id="bankAddress"
              type="text"
              placeholder="Example: rt.gmafl.com"
              {...register('bankAddress')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
            />
            {errors.bankAddress && (
              <p className="mt-1 text-xs text-red-600">
                {errors.bankAddress.message as string}
              </p>
            )}
          </div>

          {/* Spacer to balance grid */}
          <div className="hidden md:block" />
        </div>
      </div>
    </div>
  );
};
