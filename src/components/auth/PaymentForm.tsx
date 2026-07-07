import React from 'react';
import type { UseFormRegister, FieldErrors, FieldValues, UseFormWatch } from 'react-hook-form';

interface PaymentFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({ register, errors, watch }) => {
  const paymentMethod = watch('paymentMethod') || 'directDebit';
  const sameAsDeliveryAddress = watch('sameAsDeliveryAddress') ?? true;

  return (
    <div className="bg-[#F8F9FA] p-4 md:p-8 rounded-xl border border-[#F2F2F2] space-y-6 text-left">
      <div>
        <h3 className="text-[20px] font-semibold text-[#171515] mb-4">
          Payment Method
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Direct Debit Option */}
          <label 
            className={`relative flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 bg-white ${
              paymentMethod === 'directDebit' 
                ? 'border-[#16A34A] bg-[#16A34A]/5' 
                : 'border-[#F4F4F4] hover:border-gray-300'
            }`}
          >
            <input 
              type="radio" 
              value="directDebit" 
              {...register('paymentMethod')} 
              className="absolute top-4 right-4 h-4 w-4 text-primary-green focus:ring-primary-green accent-[#16A34A]"
              defaultChecked
            />
            <span className="font-semibold text-neutral-dark text-base">Direct Debit (recommended)</span>
            <span className="text-xs text-neutral-gray mt-2 leading-relaxed">
              We'll set up a direct debit link to automatically pay your invoices on their due date.
            </span>
          </label>

          {/* Bank Transfer Option */}
          <label 
            className={`relative flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 bg-white ${
              paymentMethod === 'bankTransfer' 
                ? 'border-[#16A34A] bg-[#16A34A]/5' 
                : 'border-[#F4F4F4] hover:border-gray-300'
            }`}
          >
            <input 
              type="radio" 
              value="bankTransfer" 
              {...register('paymentMethod')} 
              className="absolute top-4 right-4 h-4 w-4 text-primary-green focus:ring-primary-green accent-[#16A34A]"
            />
            <span className="font-semibold text-neutral-dark text-base">Bank Transfer</span>
            <span className="text-xs text-neutral-gray mt-2 leading-relaxed">
              Pay invoices manually using our bank details shown on the invoice.
            </span>
          </label>
        </div>
        {errors.paymentMethod && (
          <p className="mt-1 text-xs text-red-600">
            {errors.paymentMethod.message as string}
          </p>
        )}
      </div>

      <div className="border-t border-[#F2F2F2] pt-6 space-y-4">
        <h3 className="text-[20px] font-semibold text-[#171515] mb-2">
          Billing Address
        </h3>
        <div className="flex items-center">
          <input
            id="sameAsDeliveryAddress"
            type="checkbox"
            {...register('sameAsDeliveryAddress')}
            className="h-4 w-4 rounded border-border-light text-primary-green focus:ring-primary-green transition cursor-pointer accent-[#16A34A]"
            defaultChecked
          />
          <label htmlFor="sameAsDeliveryAddress" className="ml-2 block text-sm font-medium text-neutral-dark cursor-pointer select-none">
            Same as delivery address
          </label>
        </div>

        {!sameAsDeliveryAddress && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 pt-2">
            <div>
              <label htmlFor="billingAddressLine1" className="block text-sm font-semibold text-neutral-dark mb-1">
                Address Line 1
              </label>
              <input
                id="billingAddressLine1"
                type="text"
                placeholder="e.g. 123 High Street"
                {...register('billingAddressLine1')}
                className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
              />
              {errors.billingAddressLine1 && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.billingAddressLine1.message as string}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="billingAddressLine2" className="block text-sm font-semibold text-neutral-dark mb-1">
                Address Line 2 (Optional)
              </label>
              <input
                id="billingAddressLine2"
                type="text"
                placeholder="e.g. Suite 4"
                {...register('billingAddressLine2')}
                className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="billingTownCity" className="block text-sm font-semibold text-neutral-dark mb-1">
                Town / City
              </label>
              <input
                id="billingTownCity"
                type="text"
                placeholder="e.g. London"
                {...register('billingTownCity')}
                className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
              />
              {errors.billingTownCity && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.billingTownCity.message as string}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="billingPostcode" className="block text-sm font-semibold text-neutral-dark mb-1">
                Postcode
              </label>
              <input
                id="billingPostcode"
                type="text"
                placeholder="e.g. SW1A 1AA"
                {...register('billingPostcode')}
                className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors"
              />
              {errors.billingPostcode && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.billingPostcode.message as string}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
