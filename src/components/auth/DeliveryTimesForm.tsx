import React from 'react';
import type { UseFormRegister, FieldErrors, FieldValues, UseFormWatch } from 'react-hook-form';

interface DeliveryTimesFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
}

const TIME_WINDOWS = ['00:00-05:00', '05:00-07:00', '07:00-10:00', '10:00-13:00', '13:00-15:00', '15:00-18:00', '18:00-21:00', '21:00-24:00'];

export const DeliveryTimesForm: React.FC<DeliveryTimesFormProps> = ({ register, errors, watch }) => {
  const deliveryWindow = watch('deliveryWindow') || '';
  const asapOption = 'ASAP (Additional charges may apply)';

  return (
    <div className="bg-[#F8F9FA] p-4 md:p-8 rounded-xl border border-[#F2F2F2] space-y-6 text-left">
      {/* ASAP Option */}
      <div>
        <label
          className={`relative inline-flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-200 bg-white w-fit ${deliveryWindow === asapOption ? 'border-primary-green bg-primary-green/5' : 'border-[#F4F4F4] hover:border-gray-300'}`}
        >
          <input
            type="radio"
            value={asapOption}
            {...register('deliveryWindow')}
            className="sr-only"
          />
          {/* Custom Radio Circle */}
          <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0 ${deliveryWindow === asapOption ? 'border-primary-green' : 'border-[#CBD5E1]'}`}>
            {deliveryWindow === asapOption && (<div className="w-2 h-2 rounded-full bg-primary-green" />)}
          </div>
          <span className="font-semibold text-neutral-dark text-sm">
            {asapOption}
          </span>
        </label>
      </div>

      {/* Grid of 8 options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {TIME_WINDOWS.map((windowOption) => {
          const isSelected = deliveryWindow === windowOption;
          return (
            <label
              key={windowOption}
              className={`relative flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-200 bg-white ${isSelected ? 'border-primary-green bg-primary-green/5' : 'border-[#F4F4F4] hover:border-gray-300'}`}
            >
              <input
                type="radio"
                value={windowOption}
                {...register('deliveryWindow')}
                className="sr-only"
              />
              {/* Custom Radio Circle */}
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0 ${isSelected ? 'border-primary-green' : 'border-[#CBD5E1]'}`}>
                {isSelected && (<div className="w-2 h-2 rounded-full bg-primary-green" />)}
              </div>
              <span className="font-semibold text-neutral-dark text-sm">{windowOption}</span>
            </label>
          );
        })}
      </div>

      {errors.deliveryWindow && (<p className="mt-1 text-xs text-red-600">{errors.deliveryWindow.message as string}</p>)}
    </div>
  );
};