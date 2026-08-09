import { useState } from "react";
import useCompanyDetails from "../../../../hooks/useCompanyDetails";
import Button from "../../../ui/Button";
import { Field } from "../../../ui/Field";
import Loading from "../../../ui/Loading";
import { TextAreaField } from "../../../ui/TextAreaField";
import { Edit2, Plus, X, Building2 } from "lucide-react";

interface DeliveryAddressItem {
  id: string;
  title: string;
  address: string;
}

export default function CompanyDetails() {
  const {
    loading,
    saving,
    companyDetails,
    handleChange,
    handleSubmit,
  } = useCompanyDetails();

  // Delivery Addresses State
  const [deliveryAddresses, setDeliveryAddresses] = useState<DeliveryAddressItem[]>([
    {
      id: "1",
      title: "Main Warehouse",
      address: "123 Commercial Street, Suite 4B, London, E1 6LY",
    },
    {
      id: "2",
      title: "Restaurant Kitchen",
      address: "45 Oxford Road, London, W1D 1BS",
    },
  ]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [addressForm, setAddressForm] = useState({ title: "", address: "" });

  if (loading) {
    return <Loading />;
  }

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

  return (
    <div className="text-left font-cormorant">
      {/* Header */}
      <div className="flex flex-col items-start gap-3">
        <div className="flex flex-col items-start justify-center gap-2">
          <h2 className="text-[32px] font-bold text-neutral-dark tracking-tight">
            Company Settings
          </h2>
        </div>

        <p className="text-[#64748B] text-[16px] font-normal leading-6">
          Manage your company information, registration, trading, and delivery addresses.
        </p>
      </div>

      <div className="my-8 h-px bg-zinc-100" />

      <div className="flex flex-col gap-8">
        <div className="flex w-full flex-col gap-6 lg:flex-row">
          {/* Left */}
          <div className="flex flex-1 flex-col gap-3">
            <Field
              label="Company Name"
              name="companyName"
              value={companyDetails?.companyName ?? ""}
              placeholder="Type your company name"
              onChange={handleChange}
            />

            <Field
              label="Registration Number"
              name="registrationNumber"
              value={companyDetails?.registrationNumber ?? ""}
              placeholder="Type your registration number"
              onChange={handleChange}
            />

            <Field
              label="VAT Number"
              name="vatNumber"
              value={companyDetails?.vatNumber ?? ""}
              placeholder="GB123456789"
              onChange={handleChange}
            />

            <TextAreaField
              label="Registration Address"
              name="registrationAddress"
              value={companyDetails?.registrationAddress ?? ""}
              placeholder="Type your registration address"
              onChange={handleChange}
            />
          </div>

          {/* Right */}
          <div className="flex flex-1 flex-col gap-3">
            <Field
              label="Trading Name"
              name="tradingName"
              value={companyDetails?.tradingName ?? ""}
              placeholder="Type your trading name"
              onChange={handleChange}
            />

            <Field
              label="Years in Business"
              name="yearsInBusiness"
              value={companyDetails?.yearsInBusiness ?? ""}
              placeholder="Years in business"
              onChange={handleChange}
            />

            <TextAreaField
              label="Trading Address"
              name="tradingAddress"
              value={companyDetails?.tradingAddress ?? ""}
              placeholder="Type your trading address"
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Saved Delivery Addresses Section */}
        <div className="rounded-2xl border border-[#F0F0F0] bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-[#0A0A0A]">
                Saved Delivery Addresses
              </h3>
              <p className="text-xs text-[#64748B]">
                Manage the delivery addresses available during checkout.
              </p>
            </div>

            {!isAddingNew && (
              <button
                type="button"
                onClick={handleStartAdd}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#013220] hover:text-[#013220]/80 transition bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] px-3 py-1.5 rounded-xl"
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
                      className="w-full rounded-lg border border-[#CBD5E1] p-2 text-sm"
                    />
                    <textarea
                      rows={2}
                      placeholder="Full Delivery Address"
                      value={addressForm.address}
                      onChange={(e) =>
                        setAddressForm((prev) => ({ ...prev, address: e.target.value }))
                      }
                      className="w-full rounded-lg border border-[#CBD5E1] p-2 text-sm"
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
                      <div className="mt-0.5 rounded-lg bg-[#F1F5F9] p-2 text-[#013220]">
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
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/60 hover:text-[#013220] transition"
                        title="Edit address"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteAddress(item.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 transition"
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
                  placeholder="Location Title (e.g. Main Kitchen)"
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

        {/* Save Changes Button */}
        <div className="flex justify-end">
          <Button onClick={handleSubmit} disabled={saving}>
            <span className="text-sm font-bold leading-5 text-white">
              {saving ? "Saving..." : "Save Changes"}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}