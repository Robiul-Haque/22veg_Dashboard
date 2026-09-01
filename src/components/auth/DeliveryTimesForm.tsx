import React from 'react';
import type { UseFormRegister, FieldErrors, FieldValues, UseFormWatch, UseFormSetValue } from 'react-hook-form';

interface DeliveryTimesFormProps {
  register?: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
}

const TIME_WINDOWS = [
  '00:00-05:00',
  '05:00-07:00',
  '07:00-10:00',
  '10:00-13:00',
  '13:00-15:00',
  '15:00-18:00',
  '18:00-21:00',
  '21:00-24:00'
];

export const DeliveryTimesForm: React.FC<DeliveryTimesFormProps> = ({ errors, watch, setValue }) => {
  const rawWindows = watch('deliveryWindows');
  const rawSingleWindow = watch('deliveryWindow');
  
  const deliveryWindows: string[] = Array.isArray(rawWindows)
    ? rawWindows
    : typeof rawSingleWindow === 'string' && rawSingleWindow
    ? [rawSingleWindow]
    : [];

  const asapOption = 'ASAP (Additional charges may apply)';

  const handleToggle = (option: string) => {
    let updated: string[];
    if (deliveryWindows.includes(option)) {
      updated = deliveryWindows.filter((item) => item !== option);
    } else {
      updated = [...deliveryWindows, option];
    }
    setValue('deliveryWindows', updated, { shouldValidate: true, shouldDirty: true });
    setValue('deliveryWindow', updated.join(', '), { shouldValidate: true, shouldDirty: true });
  };

  const isAsapSelected = deliveryWindows.includes(asapOption);

  return (
    <div className="bg-[#F8F9FA] p-4 md:p-6 rounded-xl border border-[#F2F2F2] space-y-6 text-left">
      {/* ASAP Option */}
      <div>
        <button
          type="button"
          onClick={() => handleToggle(asapOption)}
          className={`relative inline-flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-200 bg-white w-fit ${
            isAsapSelected
              ? 'border-primary-green bg-primary-green/5 text-primary-green'
              : 'border-[#F4F4F4] hover:border-gray-300 text-neutral-dark'
          }`}
        >
          {/* Custom Circle Indicator */}
          <div
            className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
              isAsapSelected ? 'border-primary-green bg-white' : 'border-[#CBD5E1] bg-white'
            }`}
          >
            {isAsapSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary-green" />}
          </div>
          <span className="font-semibold text-sm">
            {asapOption}
          </span>
        </button>
      </div>

      {/* Grid of 8 options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {TIME_WINDOWS.map((windowOption) => {
          const isSelected = deliveryWindows.includes(windowOption);
          return (
            <button
              key={windowOption}
              type="button"
              onClick={() => handleToggle(windowOption)}
              className={`relative flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-200 bg-white text-left ${
                isSelected
                  ? 'border-primary-green bg-primary-green/5 text-primary-green'
                  : 'border-[#F4F4F4] hover:border-gray-300 text-neutral-dark'
              }`}
            >
              {/* Custom Circle Indicator */}
              <div
                className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                  isSelected ? 'border-primary-green bg-white' : 'border-[#CBD5E1] bg-white'
                }`}
              >
                {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary-green" />}
              </div>
              <span className="font-semibold text-sm">{windowOption}</span>
            </button>
          );
        })}
      </div>

      {(errors.deliveryWindows || errors.deliveryWindow) && (
        <p className="mt-1 text-xs text-red-600">
          {(errors.deliveryWindows?.message || errors.deliveryWindow?.message) as string}
        </p>
      )}
    </div>
  );
};