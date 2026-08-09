import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Edit2,
  Plus,
  X,
  Building2,
  Phone,
  User,
  Check,
} from "lucide-react";

import Card from "../../ui/Card";
import Button from "../../ui/Button";

export interface DeliveryAddress {
  id: string;
  title: string;
  street: string;
  city: string;
  postcode: string;
  contactName: string;
  contactPhone: string;
}

const INITIAL_ADDRESSES: DeliveryAddress[] = [
  {
    id: "1",
    title: "Main Warehouse",
    street: "123 Commercial Street, Suite 4B",
    city: "London",
    postcode: "E1 6LY",
    contactName: "Sarah Jenkins",
    contactPhone: "+44 20 7946 0912",
  },
  {
    id: "2",
    title: "Restaurant",
    street: "45 Oxford Road",
    city: "London",
    postcode: "W1D 1BS",
    contactName: "Michael Chef",
    contactPhone: "+44 20 7946 0843",
  },
  {
    id: "3",
    title: "Branch Office",
    street: "88 Kingsway",
    city: "London",
    postcode: "WC2B 6SR",
    contactName: "Alex Manager",
    contactPhone: "+44 20 7946 0199",
  },
];

const EMPTY_ADDRESS_FORM: Omit<DeliveryAddress, "id"> = {
  title: "",
  street: "",
  city: "",
  postcode: "",
  contactName: "",
  contactPhone: "",
};

const DeliveryDetails = () => {
  const [addresses, setAddresses] = useState<DeliveryAddress[]>(INITIAL_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState<string>("1");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"edit" | "add">("edit");
  const [formData, setFormData] = useState<Omit<DeliveryAddress, "id"> | DeliveryAddress>(
    EMPTY_ADDRESS_FORM
  );

  const selectedAddress =
    addresses.find((addr) => addr.id === selectedAddressId) || addresses[0];

  const handleOpenEditModal = () => {
    if (selectedAddress) {
      setFormData({ ...selectedAddress });
      setModalMode("edit");
      setIsModalOpen(true);
    }
  };

  const handleOpenAddModal = () => {
    setFormData({ ...EMPTY_ADDRESS_FORM });
    setModalMode("add");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.street) return;

    if (modalMode === "edit" && "id" in formData) {
      setAddresses((prev) =>
        prev.map((addr) => (addr.id === formData.id ? (formData as DeliveryAddress) : addr))
      );
    } else {
      const newId = String(Date.now());
      const newAddr: DeliveryAddress = {
        ...(formData as Omit<DeliveryAddress, "id">),
        id: newId,
      };
      setAddresses((prev) => [...prev, newAddr]);
      setSelectedAddressId(newId);
    }

    setIsModalOpen(false);
  };

  return (
    <Card className="rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-cormorant text-[30px] font-semibold text-[#363B54]">
          Delivery Details
        </h2>

        <button
          type="button"
          onClick={handleOpenAddModal}
          className="flex items-center gap-1.5 text-xs font-semibold text-[#013220] hover:text-[#013220]/80 transition bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] px-3 py-1.5 rounded-xl"
        >
          <Plus size={14} />
          Add New Address
        </button>
      </div>

      <div className="space-y-6">
        {/* Address Selection */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-[#363B54]">
              Delivery Address
            </label>
            {selectedAddress && (
              <button
                type="button"
                onClick={handleOpenEditModal}
                className="flex items-center gap-1 text-xs font-medium text-[#013220] hover:underline"
              >
                <Edit2 size={13} />
                Edit Address
              </button>
            )}
          </div>

          <div className="relative">
            <MapPin
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />

            <select
              value={selectedAddressId}
              onChange={(e) => setSelectedAddressId(e.target.value)}
              className="h-12 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#013220]"
            >
              {addresses.map((addr) => (
                <option key={addr.id} value={addr.id}>
                  {addr.title} – {addr.street}, {addr.city} ({addr.postcode})
                </option>
              ))}
            </select>
          </div>

          {/* Selected Address Preview Card */}
          {selectedAddress && (
            <div className="mt-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-left font-cormorant">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Building2 size={16} className="text-[#013220]" />
                    <span className="font-semibold text-[#0A0A0A] text-sm">
                      {selectedAddress.title}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#475569] font-normal leading-relaxed">
                    {selectedAddress.street}, {selectedAddress.city}, {selectedAddress.postcode}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleOpenEditModal}
                  className="rounded-lg p-1.5 hover:bg-slate-200/60 text-[#64748B] hover:text-[#013220] transition"
                  title="Edit this address"
                >
                  <Edit2 size={15} />
                </button>
              </div>

              {(selectedAddress.contactName || selectedAddress.contactPhone) && (
                <div className="mt-2.5 pt-2.5 border-t border-[#E2E8F0] flex flex-wrap gap-4 text-xs text-[#64748B]">
                  {selectedAddress.contactName && (
                    <div className="flex items-center gap-1.5">
                      <User size={13} className="text-[#94A3B8]" />
                      <span>{selectedAddress.contactName}</span>
                    </div>
                  )}
                  {selectedAddress.contactPhone && (
                    <div className="flex items-center gap-1.5">
                      <Phone size={13} className="text-[#94A3B8]" />
                      <span>{selectedAddress.contactPhone}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Date */}
        <div>
          <label className="mb-2 block text-sm font-medium text-[#363B54]">
            Delivery Date
          </label>

          <div className="relative">
            <CalendarDays
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />

            <input
              type="date"
              className="h-12 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#013220]"
            />
          </div>
        </div>

        {/* Time */}
        <div>
          <label className="mb-2 block text-sm font-medium text-[#363B54]">
            Preferred Time
          </label>

          <div className="relative">
            <Clock3
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />

            <select className="h-12 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#013220]">
              <option>08:00 - 10:00</option>
              <option>10:00 - 12:00</option>
              <option>12:00 - 14:00</option>
              <option>14:00 - 16:00</option>
              <option>16:00 - 18:00</option>
            </select>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="mb-2 block text-sm font-medium text-[#363B54]">
            Delivery Notes
          </label>

          <textarea
            rows={4}
            placeholder="Add any delivery instructions..."
            className="w-full rounded-xl border border-[#E5E7EB] bg-white p-4 text-sm outline-none transition focus:border-[#013220]"
          />
        </div>
      </div>

      {/* Edit / Add Address Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl animate-in fade-in zoom-in duration-150">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#F1F5F9]">
              <h3 className="text-xl font-bold font-cormorant text-[#1E293B]">
                {modalMode === "edit" ? "Edit Delivery Address" : "Add New Delivery Address"}
              </h3>
              <button
                type="button"
                onClick={handleCloseModal}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleSaveAddress} className="mt-4 space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Location Title / Label *
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="e.g. Main Kitchen, Warehouse B"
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
                  placeholder="123 High Street, Suite 2"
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
                    placeholder="E1 6LY"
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
                    placeholder="Alex Manager"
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

              {/* Modal Footer */}
              <div className="pt-4 border-t border-[#F1F5F9] flex justify-end gap-2.5">
                <Button variant="secondary" onClick={handleCloseModal}>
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