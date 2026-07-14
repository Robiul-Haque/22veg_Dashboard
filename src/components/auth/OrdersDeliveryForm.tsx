import React, { useEffect } from 'react';
import type { UseFormRegister, FieldErrors, UseFormSetValue, UseFormWatch, FieldValues } from 'react-hook-form';
import { Check } from 'lucide-react';
import { useAppSelector } from '../../store/hooks';

interface OrdersDeliveryFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
  watch: UseFormWatch<FieldValues>;
}

export const OrdersDeliveryForm: React.FC<OrdersDeliveryFormProps> = ({
  register,
  errors,
  setValue,
  watch,
}) => {
  const tradingAddress = useAppSelector(
    (state) => state.auth?.venue?.company?.tradingAddress || ''
  );

  const sameAsTrading = watch('sameAsTradingAddress');

  const handleToggleSameAddress = () => {
    const newValue = !sameAsTrading;
    setValue('sameAsTradingAddress', newValue);
    if (newValue && tradingAddress) {
      setValue('deliveryAddress', tradingAddress, { shouldValidate: true });
    } else if (!newValue) {
      setValue('deliveryAddress', '');
    }
  };

  // Sync if tradingAddress changes or sameAsTrading changes (in case sameAsTrading was already checked on mount)
  useEffect(() => {
    if (sameAsTrading && tradingAddress) {
      setValue('deliveryAddress', tradingAddress, { shouldValidate: true });
    }
  }, [sameAsTrading, tradingAddress, setValue]);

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

          {/* Delivery address */}
          <div className="md:col-span-2">
            <label htmlFor="deliveryAddress" className="block text-sm font-semibold text-neutral-dark mb-1">
              Delivery address
            </label>
            <input
              id="deliveryAddress"
              type="text"
              placeholder="+44 7700 900000"
              {...register('deliveryAddress')}
              className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors"
            />
            {errors.deliveryAddress && (
              <p className="mt-1 text-xs text-red-600">
                {errors.deliveryAddress.message as string}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Same as Trading Address Banner */}
      <div
        onClick={handleToggleSameAddress}
        className={`flex items-center gap-3 rounded-xl p-4 text-left shadow-sm cursor-pointer border transition-colors select-none ${
          sameAsTrading
            ? 'bg-[#ECFDF5] border-[#D1FAE5]'
            : 'bg-[#ECFDF5] border-[#D1FAE5] hover:bg-[#D1FAE5]/80'
        }`}
      >
        <div className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
          sameAsTrading
            ? 'border-[#047857] bg-transparent text-[#047857]'
            : 'border-[#047857] bg-transparent text-[#047857]'
        }`}>
          {sameAsTrading && <Check className="w-3 h-3 stroke-[3px]" />}
        </div>
        <p className="text-sm font-semibold text-[#047857]">
          Same as Trading Address
        </p>
        <input
          type="checkbox"
          className="hidden"
          {...register('sameAsTradingAddress')}
        />
      </div>
    </div>
  );
};
