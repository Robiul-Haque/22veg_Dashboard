import { CalendarDays, Clock3, MapPin } from "lucide-react";

import Card from "../../ui/Card";

const DeliveryDetails = () => {
  return (
    <Card className="rounded-3xl p-6">
      <h2 className="mb-6 font-cormorant text-[30px] font-semibold text-[#363B54]">
        Delivery Details
      </h2>

      <div className="space-y-6">
        {/* Address */}

        <div>
          <label className="mb-2 block text-sm font-medium text-[#363B54]">
            Delivery Address
          </label>

          <div className="relative">
            <MapPin
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />

            <select className="h-12 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 text-sm outline-none transition focus:border-primary">
              <option>Main Warehouse</option>
              <option>Restaurant</option>
              <option>Branch Office</option>
            </select>
          </div>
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
              className="h-12 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 text-sm outline-none transition focus:border-primary"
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

            <select className="h-12 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 text-sm outline-none transition focus:border-primary">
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
            rows={5}
            placeholder="Add any delivery instructions..."
            className="w-full rounded-xl border border-[#E5E7EB] bg-white p-4 text-sm outline-none transition focus:border-primary"
          />
        </div>
      </div>
    </Card>
  );
};

export default DeliveryDetails;