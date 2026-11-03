import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, MapPin, Info } from "lucide-react";
import { toast } from "sonner";
import Button from "../../ui/Button";
import Loading from "../../ui/Loading";
import { cn } from "../../../lib/cn";
import { showErrorToast } from "../../../utils/toastError";
import {
  useGetCompanySettingsQuery,
  useUpdateCompanySettingsMutation,
} from "../../../redux/features/settings/supplierSettingsApi";
import type { DeliveryWindow } from "../../../types/supplierSettings";

const VENUE_RECEIVING_WINDOWS: { id: DeliveryWindow; label: string; desc: string }[] = [
  { id: "00:00–05:00", label: "00:00 – 05:00", desc: "Overnight key-drop delivery" },
  { id: "05:00–07:00", label: "05:00 – 07:00", desc: "Early morning prep arrival" },
  { id: "07:00–10:00", label: "07:00 – 10:00", desc: "Kitchen staff shift opening" },
  { id: "10:00–13:00", label: "10:00 – 13:00", desc: "Pre-lunch service window" },
  { id: "13:00–15:00", label: "13:00 – 15:00", desc: "Afternoon break / restock" },
  { id: "15:00–18:00", label: "15:00 – 18:00", desc: "Dinner prep reception" },
  { id: "18:00–20:00", label: "18:00 – 20:00", desc: "Evening intake" },
  { id: "ASAP (May incur additional fee)", label: "ASAP / Priority Delivery", desc: "Urgent same-day emergency produce" },
];

export const VenueDeliverySettings: React.FC = () => {
  const { data: response, isLoading } = useGetCompanySettingsQuery();
  const [updateCompanyMutation, { isLoading: isSaving }] = useUpdateCompanySettingsMutation();

  const [selectedWindows, setSelectedWindows] = useState<DeliveryWindow[]>([
    "05:00–07:00",
    "07:00–10:00",
  ]);
  const [accessInstructions, setAccessInstructions] = useState("");
  const [primaryDeliveryAddress, setPrimaryDeliveryAddress] = useState("");

  useEffect(() => {
    if (response?.data) {
      const c = response.data;
      if (c.deliveryWindows && Array.isArray(c.deliveryWindows)) {
        setSelectedWindows(c.deliveryWindows as DeliveryWindow[]);
      } else if (c.deliveryWindow) {
        setSelectedWindows([c.deliveryWindow as DeliveryWindow]);
      }
      setPrimaryDeliveryAddress(c.deliveryAddress || c.tradingAddress || c.registrationAddress || "");
      if (c.deliveryInstructions || c.accessInstructions) {
        setAccessInstructions(c.deliveryInstructions || c.accessInstructions || "");
      }
    }
  }, [response]);

  const handleToggleWindow = (windowId: DeliveryWindow) => {
    setSelectedWindows((prev) =>
      prev.includes(windowId)
        ? prev.filter((w) => w !== windowId)
        : [...prev, windowId]
    );
  };

  const handleSave = async () => {
    if (selectedWindows.length === 0) {
      toast.error("Please select at least one receiving window");
      return;
    }

    try {
      await updateCompanyMutation({
        deliveryWindows: selectedWindows,
        deliveryWindow: selectedWindows.join(", "),
        deliveryInstructions: accessInstructions.trim(),
        deliveryAddress: primaryDeliveryAddress.trim(),
      }).unwrap();

      toast.success("Delivery & receiving preferences saved successfully!");
    } catch (err) {
      showErrorToast(err, "Failed to save delivery settings");
    }
  };

  if (isLoading) return <Loading />;

  return (
    <div className="space-y-8 font-cormorant text-left">
      {/* Header */}
      <div>
        <h2 className="text-[32px] font-bold text-neutral-dark tracking-tight">
          Delivery & Receiving Times
        </h2>
        <p className="text-[#64748B] text-[16px] font-normal leading-6 mt-1">
          Specify when your kitchen or receiving dock is open to accept fresh produce deliveries from suppliers.
        </p>
      </div>

      <div className="h-px bg-zinc-100" />

      {/* Primary Delivery Address Overview */}
      <div className="rounded-2xl border border-gray-100 bg-[#FAFAFA] p-5 sm:p-6 flex items-start gap-4">
        <div className="size-11 rounded-xl bg-forest-green/10 text-forest-green flex items-center justify-center shrink-0 mt-0.5">
          <MapPin size={22} />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-semibold text-lg text-neutral-900 leading-snug">
            Receiving Address
          </h4>
          <p className="text-sm text-[#4B5563] mt-1 font-medium">
            {primaryDeliveryAddress || "No primary address registered yet (set in Company Details)."}
          </p>
        </div>
      </div>

      {/* Preferred Delivery & Receiving Windows */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-neutral-dark flex items-center gap-2">
              <Clock size={20} className="text-forest-green" />
              <span>Preferred Receiving Windows</span>
            </h3>
            <p className="text-sm text-[#64748B] mt-0.5">
              Select all time slots when staff are present to inspect and sign for goods.
            </p>
          </div>
          <span className="text-xs font-semibold text-forest-green bg-emerald-50 border border-emerald-200/60 px-3 py-1 rounded-full">
            {selectedWindows.length} Selected
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          {VENUE_RECEIVING_WINDOWS.map((win) => {
            const isSelected = selectedWindows.includes(win.id);
            return (
              <motion.button
                key={win.id}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => handleToggleWindow(win.id)}
                className={cn(
                  "relative flex items-start gap-3.5 p-4 rounded-2xl border text-left transition-all cursor-pointer",
                  isSelected
                    ? "bg-[#013220]/5 border-[#013220] shadow-xs"
                    : "bg-white border-[#E5E7EB] hover:border-gray-300"
                )}
              >
                <div
                  className={cn(
                    "size-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors",
                    isSelected
                      ? "bg-[#013220] border-[#013220] text-white"
                      : "border-gray-300 bg-white"
                  )}
                >
                  {isSelected && <CheckCircle2 size={14} className="stroke-[3]" />}
                </div>

                <div className="min-w-0 flex-1">
                  <p className={cn("text-base font-bold", isSelected ? "text-[#013220]" : "text-neutral-900")}>
                    {win.label}
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">{win.desc}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Key-drop / Kitchen Access Notes */}
      <div className="space-y-2">
        <label className="block text-base font-semibold text-neutral-900">
          Delivery Access & Key-Drop Instructions (Optional)
        </label>
        <p className="text-xs text-[#64748B]">
          Information for the driver (e.g. "Ring back bell", "Keycode #4421", "Leave in walk-in chiller").
        </p>
        <textarea
          rows={3}
          value={accessInstructions}
          onChange={(e) => setAccessInstructions(e.target.value)}
          placeholder="e.g. Goods entrance is located via rear alley off Church Street. Walk-in fridge is on the immediate left."
          className="w-full rounded-2xl border border-[#E5E7EB] p-4 text-sm font-cormorant text-neutral-900 focus:border-forest-green focus:ring-2 focus:ring-forest-green/20 outline-none transition"
        />
      </div>

      {/* Informational Callout */}
      <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-4 flex items-start gap-3 text-emerald-900 text-xs sm:text-sm">
        <Info size={18} className="text-emerald-700 shrink-0 mt-0.5" />
        <p>
          Suppliers will automatically receive these receiving windows and driver notes on purchase orders.
        </p>
      </div>

      {/* Action Footer */}
      <div className="flex justify-end pt-2">
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="px-8 py-3 bg-[#013220] hover:bg-[#02432b] text-white rounded-xl font-semibold shadow-md cursor-pointer transition active:scale-95"
        >
          {isSaving ? "Saving..." : "Save Delivery Settings"}
        </Button>
      </div>
    </div>
  );
};

export default VenueDeliverySettings;
