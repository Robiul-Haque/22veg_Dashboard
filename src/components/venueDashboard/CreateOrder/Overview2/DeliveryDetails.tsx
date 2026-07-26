import Card from "../../../ui/Card";

const DeliveryDetails = () => {
  return (
    <Card className="rounded-3xl p-6">
      <h2 className="mb-6 font-cormorant text-2xl font-semibold text-[#363B54]">
        Delivery Details
      </h2>

      <div className="space-y-6 rounded-2xl bg-[#F8F8F8] p-5">
        {/* Delivery Address */}
        <div>
          <label className="mb-3 block text-sm font-medium text-[#363B54]">
            Delivery Address
          </label>

          <select className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm outline-none focus:border-primary">
            <option>Head Office</option>
            <option>Warehouse</option>
          </select>
        </div>

        {/* Date + Time */}
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-3 block text-sm font-medium text-[#363B54]">
              Delivery Date
            </label>

            <input
              type="date"
              className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-[#363B54]">
              Time Slot
            </label>

            <select className="h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 outline-none focus:border-primary">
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
            className="w-full resize-none rounded-lg border border-[#E5E7EB] bg-white p-3 outline-none focus:border-primary"
          />
        </div>
      </div>
    </Card>
  );
};

export default DeliveryDetails;