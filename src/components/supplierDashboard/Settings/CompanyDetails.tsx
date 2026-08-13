import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Truck, Plus, Edit2, X, Building2, ArrowRight } from "lucide-react";
import { Field } from "../../ui/Field";
import { TextAreaField } from "../../ui/TextAreaField";
import Button from "../../ui/Button";
import { SettingsSection } from "./SettingsSection";

interface CompanyFormData {
  companyName: string;
  tradingName: string;
  registrationNumber: string;
  yearsInBusiness: string;
  vatNumber: string;
  tradingAddress: string;
  registrationAddress: string;
  deliveryAddress: string;
}

interface DeliveryAddressItem {
  id: string;
  title: string;
  address: string;
}

const INITIAL: CompanyFormData = {
  companyName: "",
  tradingName: "",
  registrationNumber: "",
  yearsInBusiness: "",
  vatNumber: "GB123456789",
  tradingAddress: "YourCompany@gmail.com",
  registrationAddress: "YourCompany@gmail.com",
  deliveryAddress: "Unit 12 Industrial Estate, Commercial Street, London, E1 6LY",
};

export const CompanyDetails: React.FC = () => {
  const [form, setForm] = useState<CompanyFormData>(INITIAL);
  const [saving, setSaving] = useState(false);

  // Delivery Addresses State
  const [deliveryAddresses, setDeliveryAddresses] = useState<DeliveryAddressItem[]>([
    {
      id: "1",
      title: "Main Warehouse / Dispatch Depot",
      address: "Unit 12 Industrial Estate, Commercial Street, London, E1 6LY",
    },
  ]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [addressForm, setAddressForm] = useState({ title: "", address: "" });

  const handleChange = ( e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleStartEdit = (item: DeliveryAddressItem) => {
    setEditingId(item.id);
    setAddressForm({ title: item.title, address: item.address });
    setIsAddingNew(false);
  };

  const handleStartAdd = () => {
    setIsAddingNew(true);
    setEditingId(null);
    setAddressForm({ title: "", address: "" });
  };

  const handleSaveDeliveryAddress = () => {
    if (!addressForm.title || !addressForm.address) return;

    if (isAddingNew) {
      setDeliveryAddresses((prev) => [
        ...prev,
        { id: String(Date.now()), ...addressForm },
      ]);
      setIsAddingNew(false);
    } else if (editingId) {
      setDeliveryAddresses((prev) =>
        prev.map((item) => (item.id === editingId ? { ...item, ...addressForm } : item))
      );
      setEditingId(null);
    }
  };

  const handleDeleteAddress = (id: string) => {
    setDeliveryAddresses((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = async () => {
    setSaving(true);
    // TODO: connect to API
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-0 text-left font-cormorant"
    >
      {/* Header */}
      <SettingsSection
        title="Company Settings"
        subtitle="Manage your company information, registration, trading, and delivery details."
      />

      {/* Divider */}
      <div className="my-6 h-px bg-[#F4F4F4]" />

      {/* Main Form */}
      <div className="flex flex-col gap-6">
        <div className="flex w-full flex-col gap-5 md:flex-row md:gap-6">
          {/* Left column */}
          <div className="flex flex-1 flex-col gap-4">
            <Field
              label="Company Name"
              name="companyName"
              value={form.companyName}
              placeholder="type your company name"
              onChange={handleChange}
            />
            <Field
              label="Registration Number"
              name="registrationNumber"
              value={form.registrationNumber}
              placeholder="type your registration number"
              onChange={handleChange}
            />
            <Field
              label="VAT Number"
              name="vatNumber"
              value={form.vatNumber}
              placeholder="GB123456789"
              onChange={handleChange}
            />
            <TextAreaField
              label="Registration Address"
              name="registrationAddress"
              value={form.registrationAddress}
              placeholder="YourCompany@gmail.com"
              onChange={handleChange}
            />
          </div>

          {/* Right column */}
          <div className="flex flex-1 flex-col gap-4">
            <Field
              label="Trading Name"
              name="tradingName"
              value={form.tradingName}
              placeholder="type your trading name"
              onChange={handleChange}
            />
            <Field
              label="Years in business"
              name="yearsInBusiness"
              value={form.yearsInBusiness}
              placeholder="type your registration number (ABN/VAT/TIN)"
              onChange={handleChange}
            />
            <TextAreaField
              label="Trading Address"
              name="tradingAddress"
              value={form.tradingAddress}
              placeholder="YourCompany@gmail.com"
              onChange={handleChange}
            />
            <TextAreaField
              label="Primary Delivery Address"
              name="deliveryAddress"
              value={form.deliveryAddress}
              placeholder="Enter primary delivery address..."
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Saved Delivery Addresses Section */}
        <div className="rounded-2xl border border-[#F0F0F0] bg-white p-5 sm:p-6 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0A0A0A]">
                Delivery Addresses
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Manage your dispatch hubs and delivery address locations.
              </p>
            </div>

            {!isAddingNew && (
              <button
                type="button"
                onClick={handleStartAdd}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#013220] hover:text-[#013220]/80 transition bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] px-3 py-1.5 rounded-xl cursor-pointer"
              >
                <Plus size={14} />
                Add Delivery Address
              </button>
            )}
          </div>

          {/* Address List */}
          <div className="space-y-3">
            {deliveryAddresses.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between rounded-xl border border-[#E2E8F0] p-4 bg-[#F8FAFC]"
              >
                {editingId === item.id ? (
                  <div className="w-full space-y-3">
                    <input
                      type="text"
                      placeholder="Title (e.g. Main Warehouse)"
                      value={addressForm.title}
                      onChange={(e) =>
                        setAddressForm((prev) => ({ ...prev, title: e.target.value }))
                      }
                      className="w-full rounded-lg border border-[#CBD5E1] p-2 text-sm bg-white"
                    />
                    <textarea
                      rows={2}
                      placeholder="Full Delivery Address"
                      value={addressForm.address}
                      onChange={(e) =>
                        setAddressForm((prev) => ({ ...prev, address: e.target.value }))
                      }
                      className="w-full rounded-lg border border-[#CBD5E1] p-2 text-sm bg-white"
                    />
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="secondary"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </Button>
                      <Button onClick={handleSaveDeliveryAddress}>
                        Save
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 rounded-lg bg-[#E8F5EE] p-2 text-[#013220]">
                        <Building2 size={16} />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-[#0A0A0A]">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#64748B] mt-0.5">
                          {item.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(item)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/60 hover:text-[#013220] transition cursor-pointer"
                        title="Edit address"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteAddress(item.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition cursor-pointer"
                        title="Delete address"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}

            {/* Add New Inline Form */}
            {isAddingNew && (
              <div className="rounded-xl border border-[#013220]/30 p-4 bg-[#F0FDF4] space-y-3">
                <h4 className="text-sm font-bold text-[#013220]">
                  New Delivery Address
                </h4>
                <input
                  type="text"
                  placeholder="Location Title (e.g. Depot #2)"
                  value={addressForm.title}
                  onChange={(e) =>
                    setAddressForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#CBD5E1] p-2 text-sm bg-white"
                />
                <textarea
                  rows={2}
                  placeholder="Full Address Details (Street, City, Postcode)"
                  value={addressForm.address}
                  onChange={(e) =>
                    setAddressForm((prev) => ({ ...prev, address: e.target.value }))
                  }
                  className="w-full rounded-lg border border-[#CBD5E1] p-2 text-sm bg-white"
                />
                <div className="flex justify-end gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => setIsAddingNew(false)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleSaveDeliveryAddress}>
                    Add Address
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Link Card for Delivery Schedule & Area */}
        <div className="rounded-2xl border border-[#E8F5EE] bg-[#F6FBF8] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="p-2.5 rounded-xl bg-[#013220] text-white shrink-0">
              <Truck className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h4 className="font-cormorant text-base font-bold text-[#0A0A0A]">
                Delivery Area, Time Windows & Days Open
              </h4>
              <p className="font-cormorant text-sm text-[#64748B] mt-0.5">
                Set your delivery zones, operational days open, delivery time windows, and minimum order fees in <strong>Delivery Details</strong>.
              </p>
            </div>
          </div>
          <Link
            to="/dashboard/supplier/settings/delivery"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#013220] hover:bg-[#002214] text-white font-cormorant text-sm font-semibold transition shrink-0 shadow-xs w-full sm:w-auto justify-center"
          >
            Go to Delivery Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Save Button */}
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

export default CompanyDetails;
