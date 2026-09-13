import React from 'react';
import { Info, Check } from 'lucide-react';
import type { UseFormRegister, FieldErrors, FieldValues, UseFormWatch, UseFormSetValue } from 'react-hook-form';

interface SupplierDeliveryFormProps {
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors<FieldValues>;
  watch: UseFormWatch<FieldValues>;
  setValue: UseFormSetValue<FieldValues>;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Bank Holidays'];
const AREAS = ['London — All', 'Zone 1 & 2', 'Zone 3 & 4', 'Zone 5 & 6', 'Zone 7 & 8', 'Outside London'];
const WINDOWS = [
  'ASAP (May incur additional fee)',
  '00:00-05:00',
  '3:00-07:00',
  '7:00-10:00',
  '10:00-13:00',
  '13:00-15:00',
  '15:00-18:00',
  '18:00-21:00',
  '21:00-24:00'
];

export const SupplierDeliveryForm: React.FC<SupplierDeliveryFormProps> = ({ register, errors, watch, setValue }) => {
  const minOrderValue = watch('minOrderValue') || '50.00';
  const deliveryFee = watch('deliveryFee') || '10.00';
  const dontAcceptBelowMin = watch('dontAcceptBelowMin') ?? true;
  const deliveryDays = watch('deliveryDays') || [];
  const deliveryAreas = watch('deliveryAreas') || [];
  const deliveryWindows = watch('deliveryWindows') || [];

  // Parse values safely for calculation preview
  const minOrderNum = parseFloat(minOrderValue) || 0;
  const deliveryFeeNum = parseFloat(deliveryFee) || 0;
  const customerOrderNum = 40.00; // Fixed customer order for demo calculation
  const totalChargeNum = customerOrderNum + deliveryFeeNum;

  const handleToggle = (fieldName: string, value: string, currentList: string[]) => {
    let updatedList = [...currentList];
    if (updatedList.includes(value)) {
      updatedList = updatedList.filter((item) => item !== value);
    } else {
      updatedList.push(value);
    }
    setValue(fieldName, updatedList, { shouldValidate: true, shouldDirty: true });
  };

  return (
    <div className="space-y-6">
      {/* Top Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {/* Free Delivery Card */}
        <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-[#F2F2F2] flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-[18px] font-semibold text-[#171515] mb-1">Free Delivery</h3>
            <p className="text-[13px] text-gray-500 mb-4 leading-normal">
              Set the minimum order value required for free delivery.
            </p>
            
            <div className="space-y-1">
              <label htmlFor="minOrderValue" className="block text-sm font-semibold text-neutral-dark mb-1">
                Minimum Order for Free Delivery (£)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 font-semibold text-sm">
                  £
                </span>
                <input
                  id="minOrderValue"
                  type="text"
                  inputMode="decimal"
                  pattern="[0-9.]*"
                  placeholder="50.00"
                  {...register('minOrderValue')}
                  className="block w-full rounded-lg border border-[#F4F4F4] bg-white pl-7 pr-4 py-2.5 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
                />
              </div>
              {errors.minOrderValue && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.minOrderValue.message as string}
                </p>
              )}
              <p className="text-[12px] text-gray-400 mt-1">
                Orders above this amount will qualify for free delivery.
              </p>
            </div>
          </div>

          {/* Don't Accept Orders Below Minimum Checkbox */}
          <div 
            onClick={() => setValue('dontAcceptBelowMin', !dontAcceptBelowMin, { shouldDirty: true })}
            className="flex items-center gap-3 bg-[#ECFDF5] border border-[#D1FAE5] rounded-xl p-4 cursor-pointer select-none mt-4 transition-all duration-200 hover:border-[#A7F3D0]"
          >
            <div 
              className={`w-5 h-5 rounded-full flex items-center justify-center border transition-colors shrink-0 ${
                dontAcceptBelowMin ? 'bg-primary-green border-primary-green text-white' : 'border-[#CBD5E1] bg-white'
              }`}
            >
              {dontAcceptBelowMin && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
            <span className="text-sm font-semibold text-[#047857]">
              Don't Accept Orders Below Minimum.
            </span>
          </div>
        </div>

        {/* Orders Below Minimum Threshold Card */}
        <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-[#F2F2F2] space-y-4">
          <div>
            <h3 className="text-[18px] font-semibold text-[#171515] mb-1">Orders Below Minimum Threshold</h3>
            <p className="text-[13px] text-gray-500 mb-4 leading-normal">
              Choose how delivery fees should be calculated when the order value is below the free delivery threshold.
            </p>

            <div className="space-y-1">
              <label htmlFor="deliveryFee" className="block text-sm font-semibold text-neutral-dark mb-1">
                Delivery Fee (£)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 font-semibold text-sm">
                  £
                </span>
                <input
                  id="deliveryFee"
                  type="text"
                  inputMode="decimal"
                  pattern="[0-9.]*"
                  placeholder="10.00"
                  {...register('deliveryFee')}
                  className="block w-full rounded-lg border border-[#F4F4F4] bg-white pl-7 pr-4 py-2.5 text-sm shadow-sm focus:border-primary-green focus:outline-none focus:ring-1 focus:ring-primary-green transition-colors placeholder:text-gray-400 placeholder:italic"
                />
              </div>
              {errors.deliveryFee && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.deliveryFee.message as string}
                </p>
              )}
            </div>
          </div>

          {/* Calculation Example Green Box */}
          <div className="bg-[#F4F7F6] border border-[#E2ECE9] p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-[#047857] font-semibold text-sm mb-1">
              <Info className="w-4 h-4" />
              <span>Calculation Example</span>
            </div>
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Minimum Order:</span>
                <span className="font-semibold">£{minOrderNum.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Customer Order:</span>
                <span>£{customerOrderNum.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-primary-green">
                <span>Delivery Fee:</span>
                <span className="font-semibold">+ £{deliveryFeeNum.toFixed(2)}</span>
              </div>
              <div className="border-t border-[#E2ECE9] pt-1.5 flex justify-between text-neutral-dark font-bold">
                <span>Total Charge:</span>
                <span>£{totalChargeNum.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row: Delivery Days */}
      <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-[#F2F2F2] text-left space-y-3">
        <h4 className="text-sm font-semibold text-neutral-dark">Delivery Days</h4>
        <div className="flex flex-wrap gap-3">
          {DAYS.map((day) => {
            const isSelected = deliveryDays.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => handleToggle('deliveryDays', day, deliveryDays)}
                className={`flex items-center gap-2 px-4 py-2 bg-white rounded-xl border text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected 
                    ? 'border-primary-green bg-primary-green/5 text-primary-green shadow-[0_2px_8px_rgba(22,163,74,0.05)]' 
                    : 'border-[#E2E8F0] hover:border-gray-300 text-gray-700'
                }`}
              >
                <div 
                  className={`w-4 h-4 rounded-full flex items-center justify-center border transition-colors shrink-0 ${
                    isSelected ? 'border-primary-green' : 'border-[#CBD5E1]'
                  }`}
                >
                  {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary-green" />}
                </div>
                <span>{day}</span>
              </button>
            );
          })}
        </div>
        {errors.deliveryDays && (
          <p className="mt-1 text-xs text-red-600">
            {errors.deliveryDays.message as string}
          </p>
        )}
      </div>

      {/* Row: DELIVERY AREA */}
      <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-[#F2F2F2] text-left space-y-3">
        <h4 className="text-xs font-bold text-[#515151] tracking-wider uppercase">DELIVERY AREA</h4>
        <div className="flex flex-wrap gap-3">
          {AREAS.map((area) => {
            const isSelected = deliveryAreas.includes(area);
            return (
              <button
                key={area}
                type="button"
                onClick={() => handleToggle('deliveryAreas', area, deliveryAreas)}
                className={`flex items-center gap-2 px-4 py-2 bg-white rounded-xl border text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected 
                    ? 'border-primary-green bg-primary-green/5 text-primary-green shadow-[0_2px_8px_rgba(22,163,74,0.05)]' 
                    : 'border-[#E2E8F0] hover:border-gray-300 text-gray-700'
                }`}
              >
                <div 
                  className={`w-4 h-4 rounded-full flex items-center justify-center border transition-colors shrink-0 ${
                    isSelected ? 'border-primary-green' : 'border-[#CBD5E1]'
                  }`}
                >
                  {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary-green" />}
                </div>
                <span>{area}</span>
              </button>
            );
          })}
        </div>
        {errors.deliveryAreas && (
          <p className="mt-1 text-xs text-red-600">
            {errors.deliveryAreas.message as string}
          </p>
        )}
      </div>

      {/* Row: DELIVERY TIME WINDOWS */}
      <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-[#F2F2F2] text-left space-y-3">
        <h4 className="text-xs font-bold text-[#515151] tracking-wider uppercase">DELIVERY TIME WINDOWS</h4>
        <div className="flex flex-wrap gap-3">
          {WINDOWS.map((window) => {
            const isSelected = deliveryWindows.includes(window);
            return (
              <button
                key={window}
                type="button"
                onClick={() => handleToggle('deliveryWindows', window, deliveryWindows)}
                className={`flex items-center gap-2 px-4 py-2 bg-white rounded-xl border text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected 
                    ? 'border-primary-green bg-primary-green/5 text-primary-green shadow-[0_2px_8px_rgba(22,163,74,0.05)]' 
                    : 'border-[#E2E8F0] hover:border-gray-300 text-gray-700'
                }`}
              >
                <div 
                  className={`w-4 h-4 rounded-full flex items-center justify-center border transition-colors shrink-0 ${
                    isSelected ? 'border-primary-green' : 'border-[#CBD5E1]'
                  }`}
                >
                  {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary-green" />}
                </div>
                <span>{window}</span>
              </button>
            );
          })}
        </div>
        {errors.deliveryWindows && (
          <p className="mt-1 text-xs text-red-600">
            {errors.deliveryWindows.message as string}
          </p>
        )}
      </div>
    </div>
  );
};
