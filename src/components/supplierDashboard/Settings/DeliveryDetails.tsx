import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Info } from "lucide-react";
import { toast } from "sonner";
import Button from "../../ui/Button";
import Loading from "../../ui/Loading";
import { SettingsSection } from "./SettingsSection";
import { cn } from "../../../lib/cn";
import { showErrorToast } from "../../../utils/toastError";
import {
  useGetDeliverySettingsQuery,
  useUpdateDeliverySettingsMutation,
} from "../../../redux/features/settings/supplierSettingsApi";
import type {
  DeliveryDay,
  DeliveryArea,
  DeliveryWindow,
  DeliverySettings,
} from "../../../types/supplierSettings";

interface DeliveryFormData {
  minOrderForFreeDelivery: number;
  dontAcceptBelowMinimum: boolean;
  deliveryFee: number;
  deliveryDays: DeliveryDay[];
  deliveryArea: DeliveryArea;
  deliveryWindows: DeliveryWindow[];
}

const DELIVERY_DAYS: DeliveryDay[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
  "Bank Holidays",
];

const DELIVERY_AREAS: DeliveryArea[] = [
  "London – All",
  "Zone 1 & 2",
  "Zone 3 & 4",
  "Zone 5 & 6",
  "Zone 7 & 8",
  "Outside London",
];

const DELIVERY_WINDOWS: DeliveryWindow[] = [
  "ASAP (May incur additional fee)",
  "00:00–05:00",
  "05:00–07:00",
  "07:00–10:00",
  "10:00–13:00",
  "13:00–15:00",
  "15:00–18:00",
  "18:00–20:00",
  "20:00–24:00",
];

const INITIAL: DeliveryFormData = {
  minOrderForFreeDelivery: 50,
  dontAcceptBelowMinimum: true,
  deliveryFee: 10,
  deliveryDays: [],
  deliveryArea: "London – All",
  deliveryWindows: ["ASAP (May incur additional fee)"],
};

const CurrencyInput: React.FC<{
  value: number;
  onChange: (v: number) => void;
  id?: string;
}> = ({ value, onChange, id }) => (
  <div className="flex items-center gap-2 rounded-lg bg-neutral-50 px-3 py-2.5 outline-1 outline-offset-1 outline-zinc-100 focus-within:outline-[#013220] transition-all">
    <span className="font-cormorant text-sm text-[#9CA3AF] select-none">£</span>
    <input
      id={id}
      type="number"
      min={0}
      step={0.01}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
      className="w-full bg-transparent font-cormorant text-sm text-[#0A0A0A] outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
    />
  </div>
);

/** Radio-style circle button */
const RadioCircle: React.FC<{
  checked: boolean;
  onChange: () => void;
  label: string;
  id: string;
}> = ({ checked, onChange, label, id }) => (
  <label
    htmlFor={id}
    className="group flex cursor-pointer items-center gap-2 select-none whitespace-nowrap"
  >
    <input
      type="radio"
      id={id}
      name="deliveryArea"
      checked={checked}
      onChange={onChange}
      className="sr-only"
    />
    <div
      className={cn(
        "h-4 w-4 shrink-0 rounded-full border-2 flex items-center justify-center transition-all duration-150",
        checked
          ? "border-[#013220] bg-[#013220]"
          : "border-[#D1D5DB] bg-white group-hover:border-[#013220]/50"
      )}
    >
      {checked && (
        <span className="block h-1.5 w-1.5 rounded-full bg-white" />
      )}
    </div>
    <span className="font-cormorant text-sm text-[#374151] leading-tight">
      {label}
    </span>
  </label>
);

const CheckCircle: React.FC<{
  checked: boolean;
  onChange: () => void;
  label: string;
  id: string;
}> = ({ checked, onChange, label, id }) => (
  <label
    htmlFor={id}
    className="group flex cursor-pointer items-center gap-2 select-none whitespace-nowrap"
  >
    <input
      type="checkbox"
      id={id}
      checked={checked}
      onChange={onChange}
      className="sr-only"
    />
    <div
      className={cn(
        "h-4 w-4 shrink-0 rounded-full border-2 flex items-center justify-center transition-all duration-150",
        checked
          ? "border-[#013220] bg-[#013220]"
          : "border-[#D1D5DB] bg-white group-hover:border-[#013220]/50"
      )}
    >
      {checked && <span className="block h-1.5 w-1.5 rounded-full bg-white" />}
    </div>
    <span className="font-cormorant text-sm text-[#374151] leading-tight">
      {label}
    </span>
  </label>
);

/** Section label used for Delivery Area / Delivery Time Windows */
const RowLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="font-cormorant text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
    {children}
  </p>
);

export const DeliveryDetails: React.FC = () => {
  const { data: response, isLoading } = useGetDeliverySettingsQuery();
  const [updateDelivery, { isLoading: saving }] = useUpdateDeliverySettingsMutation();

  const [form, setForm] = useState<DeliveryFormData>(INITIAL);

  useEffect(() => {
    if (response?.data) {
      const d = response.data;
      const parsedWindows: DeliveryWindow[] =
        Array.isArray(d.deliveryWindows) && d.deliveryWindows.length > 0
          ? (d.deliveryWindows as DeliveryWindow[])
          : d.deliveryWindow
          ? [d.deliveryWindow as DeliveryWindow]
          : ["ASAP (May incur additional fee)"];

      setForm({
        minOrderForFreeDelivery: Number(d.minOrderForFreeDelivery ?? (d as any).minOrderValue ?? 50),
        dontAcceptBelowMinimum: Boolean(d.dontAcceptBelowMinimum ?? (d as any).dontAcceptBelowMin),
        deliveryFee: Number(d.deliveryFee ?? 10),
        deliveryDays: (d.deliveryDays as DeliveryDay[]) || [],
        deliveryArea: (d.deliveryArea as DeliveryArea) || (d.deliveryAreas?.[0] as DeliveryArea) || "London – All",
        deliveryWindows: parsedWindows,
      });
    }
  }, [response]);

  const exampleCustomerOrder = Math.max(0, form.minOrderForFreeDelivery - 10);
  const exampleTotal = exampleCustomerOrder + form.deliveryFee;

  const toggleDay = (day: DeliveryDay) => {
    setForm((prev) => ({
      ...prev,
      deliveryDays: prev.deliveryDays.includes(day)
        ? prev.deliveryDays.filter((d) => d !== day)
        : [...prev.deliveryDays, day],
    }));
  };

  const toggleWindow = (win: DeliveryWindow) => {
    setForm((prev) => {
      const exists = prev.deliveryWindows.includes(win);
      const updated = exists
        ? prev.deliveryWindows.filter((w) => w !== win)
        : [...prev.deliveryWindows, win];
      return {
        ...prev,
        deliveryWindows: updated,
      };
    });
  };

  const handleSubmit = async () => {
    if (form.deliveryWindows.length === 0) {
      toast.error("Please select at least one delivery time window");
      return;
    }

    try {
      const payload: Partial<DeliverySettings> = {
        minOrderForFreeDelivery: Number(form.minOrderForFreeDelivery) || 0,
        dontAcceptBelowMinimum: Boolean(form.dontAcceptBelowMinimum),
        deliveryFee: Number(form.deliveryFee) || 0,
        deliveryDays: form.deliveryDays,
        deliveryArea: form.deliveryArea,
        deliveryAreas: [form.deliveryArea],
        deliveryWindow: form.deliveryWindows[0],
        deliveryWindows: form.deliveryWindows,
      };

      await updateDelivery(payload).unwrap();
      toast.success("Delivery settings updated successfully!");
    } catch (error) {
      showErrorToast(error, "Failed to update delivery settings");
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-0"
    >
      {/* Header */}
      <SettingsSection
        title="Delivery Details"
        subtitle="Manage your delivery details Area of delivery, Day of delivery, Time of delivery, Minimum Order etc."
      />

      {/* Divider */}
      <div className="my-6 h-px bg-[#F4F4F4]" />

      <div className="flex flex-col gap-5">
        {/* ── Row 1: Free Delivery + Orders Below Minimum ── */}
        <div className="flex flex-col gap-4 md:flex-row md:gap-5">
          {/* Free Delivery card */}
          <div className="flex-1 rounded-2xl border border-[#F0F0F0] bg-white p-5 flex flex-col gap-4">
            <div>
              <h3 className="font-cormorant text-base font-semibold text-[#0A0A0A]">
                Free Delivery
              </h3>
              <p className="mt-0.5 font-cormorant text-sm text-[#64748B]">
                Set the minimum order value required for free delivery.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-cormorant text-sm font-semibold text-[#0A0A0A]">
                Minimum Order for Free Delivery (£)
              </label>
              <CurrencyInput
                id="minOrderFreeDelivery"
                value={form.minOrderForFreeDelivery}
                onChange={(v) =>
                  setForm((prev) => ({ ...prev, minOrderForFreeDelivery: v }))
                }
              />
              <p className="font-cormorant text-xs text-[#9CA3AF]">
                Orders above this amount will qualify for free delivery.
              </p>
            </div>

            {/* Don't Accept Below Minimum toggle row */}
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  dontAcceptBelowMinimum: !prev.dontAcceptBelowMinimum,
                }))
              }
              className="flex items-center gap-2.5 cursor-pointer group w-fit"
              aria-pressed={form.dontAcceptBelowMinimum}
            >
              <motion.div
                animate={{
                  backgroundColor: form.dontAcceptBelowMinimum ? "#013220" : "transparent",
                  borderColor: form.dontAcceptBelowMinimum ? "#013220" : "#D1D5DB",
                }}
                transition={{ duration: 0.15 }}
                className="h-4.5 w-4.5 shrink-0 rounded-full border-2 flex items-center justify-center"
              >
                {form.dontAcceptBelowMinimum && <CheckCircle2 className="h-2.5 w-2.5 text-white" />}
              </motion.div>
              <span className="font-cormorant text-sm text-[#374151]">
                Don't Accept Orders Below Minimum.
              </span>
            </button>
          </div>

          {/* Orders Below Minimum Threshold card */}
          <div className="flex-1 rounded-2xl border border-[#F0F0F0] bg-white p-5 flex flex-col gap-4">
            <div>
              <h3 className="font-cormorant text-base font-semibold text-[#0A0A0A]">
                Orders Below Minimum Threshold
              </h3>
              <p className="mt-0.5 font-cormorant text-sm text-[#64748B]">
                Choose how delivery fees should be calculated when the order
                value is below the free delivery threshold.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-cormorant text-sm font-semibold text-[#0A0A0A]">
                Delivery Fee (£)
              </label>
              <CurrencyInput
                id="deliveryFee"
                value={form.deliveryFee}
                onChange={(v) =>
                  setForm((prev) => ({ ...prev, deliveryFee: v }))
                }
              />
            </div>

            {/* Calculation Example box */}
            <div className="rounded-xl border border-[#E8F5EE] bg-[#F6FBF8] p-4 flex flex-col gap-2.5">
              <div className="flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5 text-[#013220] shrink-0" />
                <span className="font-cormorant text-xs font-semibold text-[#013220]">
                  Calculation Example
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="font-cormorant text-sm text-[#4B5563]">
                    Minimum Order:
                  </span>
                  <span className="font-cormorant text-sm text-[#4B5563] tabular-nums">
                    £{form.minOrderForFreeDelivery.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-cormorant text-sm text-[#4B5563]">
                    Customer Order:
                  </span>
                  <span className="font-cormorant text-sm text-[#4B5563] tabular-nums">
                    £{exampleCustomerOrder.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-cormorant text-sm font-semibold text-[#013220]">
                    Delivery Fee:
                  </span>
                  <span className="font-cormorant text-sm font-semibold text-[#013220] tabular-nums">
                    + £{form.deliveryFee.toFixed(2)}
                  </span>
                </div>
                <div className="mt-1 h-px bg-[#D1FAE5]" />
                <div className="flex items-center justify-between">
                  <span className="font-cormorant text-sm font-semibold text-[#0A0A0A]">
                    Total Charge:
                  </span>
                  <span className="font-cormorant text-sm font-semibold text-[#0A0A0A] tabular-nums">
                    £{exampleTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Row 2: Delivery Days ── */}
        <div className="rounded-2xl border border-[#F0F0F0] bg-white p-5 flex flex-col gap-4">
          <h3 className="font-cormorant text-sm font-semibold text-[#0A0A0A] uppercase tracking-wide">
            Delivery Days
          </h3>
          <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 md:gap-x-10 gap-y-3.5">
            {DELIVERY_DAYS.map((day) => (
              <CheckCircle
                key={day}
                id={`day-${day}`}
                checked={form.deliveryDays.includes(day)}
                onChange={() => toggleDay(day)}
                label={day}
              />
            ))}
          </div>
        </div>

        {/* ── Row 3: Delivery Area ── */}
        <div className="rounded-2xl border border-[#F0F0F0] bg-white p-5 flex flex-col gap-4">
          <RowLabel>Delivery Area</RowLabel>
          <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 md:gap-x-10 gap-y-3.5">
            {DELIVERY_AREAS.map((area) => (
              <RadioCircle
                key={area}
                id={`area-${area}`}
                checked={form.deliveryArea === area}
                onChange={() =>
                  setForm((prev) => ({ ...prev, deliveryArea: area }))
                }
                label={area}
              />
            ))}
          </div>
        </div>

        {/* ── Row 4: Delivery Time Windows ── */}
        <div className="rounded-2xl border border-[#F0F0F0] bg-white p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <RowLabel>Delivery Time Windows</RowLabel>
            <span className="font-cormorant text-xs text-[#9CA3AF]">
              (Select multiple)
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 md:gap-x-10 gap-y-3.5">
            {DELIVERY_WINDOWS.map((window) => (
              <CheckCircle
                key={window}
                id={`window-${window}`}
                checked={form.deliveryWindows.includes(window)}
                onChange={() => toggleWindow(window)}
                label={window}
              />
            ))}
          </div>
        </div>

        {/* Save */}
        <div className="flex justify-end pt-2">
          <Button onClick={handleSubmit} disabled={saving}>
            <span className="text-sm font-bold text-white">
              {saving ? "Saving..." : "Save Changes"}
            </span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default DeliveryDetails;
