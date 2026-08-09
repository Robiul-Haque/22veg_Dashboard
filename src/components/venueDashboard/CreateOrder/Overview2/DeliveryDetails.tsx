import { useState } from "react";
import {
  Edit2,
  Plus,
  X,
  Building2,
  Phone,
  User,
  Check,
} from "lucide-react";
import Card from "../../../ui/Card";
import Button from "../../../ui/Button";

export interface DeliveryAddressItem {
  id: string;
  title: string;
  street: string;
  city: string;
  postcode: string;
  contactName: string;
  contactPhone: string;
}

const INITIAL_ADDRESSES: DeliveryAddressItem[] = [
  {
    id: "1",
    title: "Head Office",
    street: "100 City Road, Level 3",
    city: "London",
    postcode: "EC1Y 2BP",
    contactName: "Sarah Jenkins",
    contactPhone: "+44 20 7946 0912",
  },
  {
    id: "2",
    title: "Warehouse",
    street: "123 Commercial Street, Suite 4B",
    city: "London",
    postcode: "E1 6LY",
    contactName: "Michael Logistics",
    contactPhone: "+44 20 7946 0843",
  },
];

const EMPTY_FORM: Omit<DeliveryAddressItem, "id"> = {
  title: "",
  street: "",
  city: "",
  postcode: "",
  contactName: "",
  contactPhone: "",
};

const DeliveryDetails = () => {
  const [addresses, setAddresses] = useState<DeliveryAddressItem[]>(INITIAL_ADDRESSES);
  const [selectedId, setSelectedId] = useState<string>("1");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"edit" | "add">("edit");
  const [formData, setFormData] = useState<Omit<DeliveryAddressItem, "id"> | DeliveryAddressItem>(
    EMPTY_FORM
  );

  const selectedAddress =
    addresses.find((addr) => addr.id === selectedId) || addresses[0];

  const handleOpenEdit = () => {
    if (selectedAddress) {
      setFormData({ ...selectedAddress });
      setModalMode("edit");
      setIsModalOpen(true);
    }
  };

  const handleOpenAdd = () => {
    setFormData({ ...EMPTY_FORM });
    setModalMode("add");
    setIsModalOpen(true);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.street) return;

    if (modalMode === "edit" && "id" in formData) {
      setAddresses((prev) =>
        prev.map((a) => (a.id === formData.id ? (formData as DeliveryAddressItem) : a))
      );
    } else {
      const newId = String(Date.now());
      const newAddr: DeliveryAddressItem = {
        ...(formData as Omit<DeliveryAddressItem, "id">),
        id: newId,
      };
      setAddresses((prev) => [...prev, newAddr]);
      setSelectedId(newId);
    }

    setIsModalOpen(false);
  };

  return (
    <Card className="rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-cormorant text-2xl font-semibold text-[#363B54]">
          Delivery Details
        </h2>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 text-xs font-semibold text-[#013220] hover:text-[#013220]/80 transition bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] px-3 py-1.5 rounded-xl"
        >
          <Plus size={14} />
          Add New Address
        </button>
      </div>

      <div className="space-y-6 rounded-2xl bg-[#F8F8F8] p-5">
        {/* Delivery Address */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-[#363B54]">
              Delivery Address
            </label>
            {selectedAddress && (
              <button
                type="button"
                onClick={handleOpenEdit}
                className="flex items-center gap-1 text-xs font-medium text-[#013220] hover:underline"
              >
                <Edit2 size={13} />
                Edit Address
              </button>
            )}
          </div>

          <div className="relative">
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm outline-none focus:border-[#013220]"
            >
              {addresses.map((addr) => (
                <option key={addr.id} value={addr.id}>
                  {addr.title} – {addr.street}, {addr.city}
                </option>
              ))}
            </select>
          </div>

          {/* Active Address Card */}
          {selectedAddress && (
            <div className="mt-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-left font-cormorant">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Building2 size={15} className="text-[#013220]" />
                    <span className="font-semibold text-[#0A0A0A] text-sm">
                      {selectedAddress.title}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#475569]">
                    {selectedAddress.street}, {selectedAddress.city}, {selectedAddress.postcode}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleOpenEdit}
                  className="rounded-lg p-1 text-slate-400 hover:text-[#013220] transition"
                  title="Edit address"
                >
                  <Edit2 size={14} />
                </button>
              </div>

              {(selectedAddress.contactName || selectedAddress.contactPhone) && (
                <div className="mt-2 pt-2 border-t border-[#F1F5F9] flex flex-wrap gap-4 text-xs text-[#64748B]">
                  {selectedAddress.contactName && (
                    <div className="flex items-center gap-1">
                      <User size={12} className="text-[#94A3B8]" />
                      <span>{selectedAddress.contactName}</span>
                    </div>
                  )}
                  {selectedAddress.contactPhone && (
                    <div className="flex items-center gap-1">
                      <Phone size={12} className="text-[#94A3B8]" />
                      <span>{selectedAddress.contactPhone}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Date + Time */}
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-3 block text-sm font-medium text-[#363B54]">
              Delivery Date
            </label>

            <input
              type="date"
              className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 outline-none focus:border-[#013220]"
            />
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-[#363B54]">
              Time Slot
            </label>

            <select className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 outline-none focus:border-[#013220]">
              <option>Select time</option>
              <option>08:00 - 10:00</option>
              <option>10:00 - 12:00</option>
              <option>12:00 - 14:00</option>
            </select>
          </div>
        </div>

        {/* Instructions */}
        <div>
          <label className="mb-3 block text-sm font-medium text-[#363B54]">
            Delivery Instructions
          </label>

          <textarea
            rows={4}
            placeholder="e.g. Side entrance code 1234"
            className="w-full resize-none rounded-lg border border-[#E5E7EB] bg-white p-3 outline-none focus:border-[#013220]"
          />
        </div>
      </div>

      {/* Edit / Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-[#F1F5F9]">
              <h3 className="text-xl font-bold font-cormorant text-[#1E293B]">
                {modalMode === "edit" ? "Edit Delivery Address" : "Add New Delivery Address"}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Location Title *
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="e.g. Head Office, Main Kitchen"
                  value={formData.title}
                  onChange={handleFormChange}
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#013220]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Street Address *
                </label>
                <input
                  type="text"
                  name="street"
                  required
                  placeholder="100 City Road, Level 3"
                  value={formData.street}
                  onChange={handleFormChange}
                  className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#013220]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">
                    City / Town
                  </label>
                  <input
                    type="text"
                    name="city"
                    placeholder="London"
                    value={formData.city}
                    onChange={handleFormChange}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#013220]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">
                    Postcode
                  </label>
                  <input
                    type="text"
                    name="postcode"
                    placeholder="EC1Y 2BP"
                    value={formData.postcode}
                    onChange={handleFormChange}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#013220]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    name="contactName"
                    placeholder="Sarah Jenkins"
                    value={formData.contactName}
                    onChange={handleFormChange}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#013220]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="text"
                    name="contactPhone"
                    placeholder="+44 20 1234 5678"
                    value={formData.contactPhone}
                    onChange={handleFormChange}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#013220]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#F1F5F9] flex justify-end gap-2.5">
                <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  <span className="flex items-center gap-1.5">
                    <Check size={16} />
                    {modalMode === "edit" ? "Save Changes" : "Add Address"}
                  </span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Card>
  );
};

export default DeliveryDetails;