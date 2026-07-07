import React from 'react';
import type { UseFormRegister, FieldErrors, FieldValues, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import { Check } from 'lucide-react';

interface DeliveryTimesFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
}

const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const TIME_WINDOWS = [
  'ASAP',
  '06:00 - 08:00',
  '08:00 - 10:00',
  '10:00 - 12:00',
  '12:00 - 14:00',
  '14:00 - 16:00',
  '16:00 - 18:00',
  '18:00 - 20:00',
];

export const DeliveryTimesForm: React.FC<DeliveryTimesFormProps> = ({ register, errors, watch, setValue }) => {
  const preferredDays = watch('preferredDays') || [];
  const deliveryWindow = watch('deliveryWindow') || '';

  const handleDayToggle = (day: string) => {
    let updatedDays = [...preferredDays];
    if (updatedDays.includes(day)) {
      updatedDays = updatedDays.filter(d => d !== day);
    } else {
      updatedDays.push(day);
    }
    setValue('preferredDays', updatedDays, { shouldValidate: true, shouldDirty: true });
  };

  const handleWindowSelect = (windowOption: string) => {
    setValue('deliveryWindow', windowOption, { shouldValidate: true, shouldDirty: true });
  };

  return (
    <div className="bg-[#F8F9FA] p-4 md:p-8 rounded-xl border border-[#F2F2F2] space-y-8 text-left">
      {/* Preferred Delivery Days */}
      <div className="space-y-3">
        <h3 className="text-[20px] font-bold text-[#171515]">
          Preferred Delivery Days
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {DAYS_OF_WEEK.map((day) => {
            const isSelected = preferredDays.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => handleDayToggle(day)}
                className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all select-none ${
                  isSelected
                    ? 'bg-[#171515] border-[#171515] text-white shadow-sm'
                    : 'bg-white border-[#E2E8F0] text-gray-700 hover:bg-[#F1F5F9]'
                }`}
              >
                {day}
              </button>
            );
          })}
          {/* Hidden inputs to bind RHF registration */}
          <select 
            multiple 
            {...register('preferredDays')} 
            className="hidden"
            value={preferredDays}
          >
            {DAYS_OF_WEEK.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
        {errors.preferredDays && (
          <p className="mt-2 text-xs text-red-600">
            {errors.preferredDays.message as string}
          </p>
        )}
      </div>

      {/* Preferred Delivery Window */}
      <div className="space-y-4 border-t border-[#F2F2F2] pt-6">
        <div>
          <h3 className="text-[20px] font-bold text-[#171515]">
            Preferred Delivery Window
          </h3>
          <p className="text-xs text-neutral-gray mt-1">
            Select the window that best works for your operations.
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TIME_WINDOWS.map((windowOption) => {
            const isSelected = deliveryWindow === windowOption;
            return (
              <button
                key={windowOption}
                type="button"
                onClick={() => handleWindowSelect(windowOption)}
                className={`relative flex items-center justify-between p-4 rounded-xl border-2 bg-white text-left transition-all duration-200 ${
                  isSelected 
                    ? 'border-[#16A34A] bg-[#16A34A]/5' 
                    : 'border-[#F4F4F4] hover:border-gray-300'
                }`}
              >
                <span className="font-semibold text-neutral-dark text-sm">{windowOption}</span>
                <div 
                  className={`w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                    isSelected 
                      ? 'bg-[#16A34A] border-[#16A34A] text-white' 
                      : 'border-gray-300 bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </button>
            );
          })}
          <input 
            type="hidden" 
            {...register('deliveryWindow')} 
            value={deliveryWindow}
          />
        </div>
        {errors.deliveryWindow && (
          <p className="mt-2 text-xs text-red-600">
            {errors.deliveryWindow.message as string}
          </p>
        )}
      </div>

      {/* Textarea instructions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#F2F2F2] pt-6">
        <div>
          <label htmlFor="deliveryInstructions" className="block text-sm font-semibold text-neutral-dark mb-1">
            Delivery Instructions
          </label>
          <textarea
            id="deliveryInstructions"
            rows={3}
            placeholder="e.g. Leave by the back door"
            {...register('deliveryInstructions')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors resize-none"
          />
        </div>

        <div>
          <label htmlFor="accessDetails" className="block text-sm font-semibold text-neutral-dark mb-1">
            Access Details
          </label>
          <textarea
            id="accessDetails"
            rows={3}
            placeholder="e.g. Key code is 1234"
            {...register('accessDetails')}
            className="block w-full rounded-lg border border-[#F4F4F4] bg-white px-4 py-2 text-sm shadow-sm focus:border-[#16A34A] focus:outline-none focus:ring-1 focus:ring-[#16A34A] transition-colors resize-none"
          />
        </div>
      </div>
    </div>
  );
};
