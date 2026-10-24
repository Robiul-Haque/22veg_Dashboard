import { RotateCcw, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import Button from "../../../ui/Button";
import { useNavigate } from "react-router-dom";

interface Props {
  order: any;
  onReorder?: (order: any) => void;
}

export default function PreviousOrderCard({
  order,
  onReorder,
}: Props) {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const navigate = useNavigate()
  return (
    <div className="p-5 bg-white rounded-2xl border border-zinc-100 flex flex-col gap-6 h-full">

      {/* Header */}

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-neutral-700 bg-neutral-50">
              {order.id}
            </span>
            <span className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-500">
              {order.date}
            </span>
          </div>

          <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
            <RotateCcw size={18} className="text-primary" />
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-[#0F172A]">
          {order.supplier}
        </h2>
        <div className="grid grid-cols-3 gap-2 text-sm">
          <div>
            <span className="text-gray-500">Item:</span>{" "}
            <span className="font-semibold">{order.items}</span>
          </div>

          <div>
            <span className="text-gray-500">Price:</span>{" "}
            <span className="font-semibold">{order.price}</span>
          </div>

          <button
            onClick={() => setShowBreakdown((prev) => !prev)}
            className="flex items-center gap-1 text-gray-500 hover:text-black"
          >
            <span>
              {showBreakdown ? "Hide Items" : "View Items"}
            </span>

            {showBreakdown ? (
              <EyeOff size={16} />
            ) : (
              <Eye size={16} />
            )}
          </button>
        </div>
      </div>

      {/* Order Breakdown */}
      {showBreakdown && (
        <div className="p-6 rounded-xl border border-zinc-100 bg-neutral-50/90 space-y-6">
          <h3 className="text-2xl font-semibold text-primary">
            Order Breakdown
          </h3>

          <div className="space-y-5">
            {order.breakdown.map((item: any, index: number) => (
              <div key={index}>
                <div className="space-y-4">
                  <h4 className="text-xl font-semibold">
                    {item.name} x {item.quantity}
                  </h4>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold">
                        Unit :
                      </span>

                      <span className="text-lg text-gray-600">
                        {item.unitPrice}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-lg font-semibold">
                        Pack (20xBox):
                      </span>

                      <span className="text-lg text-gray-600">
                        {item.packPrice}
                      </span>
                    </div>
                  </div>
                </div>

                {index !== order.breakdown.length - 1 && (
                  <div className="my-5 h-px bg-zinc-300/40" />
                )}
              </div>
            ))}

            <div className="h-px bg-zinc-300/40" />

            <div className="flex justify-between items-center">
              <span className="text-2xl font-semibold">
                Total
              </span>

              <span className="text-2xl font-bold">
                {order.total}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Button */}
      <Button
        onClick={() => {
          if (onReorder) {
            onReorder(order);
          } else {
            try {
              const cartItems = (order.breakdown || []).map((it: any, idx: number) => ({
                id: String(idx + 1),
                product: {
                  id: String(idx + 1),
                  name: it.name,
                  unit: "1 Box",
                  price: parseFloat(it.unitPrice.replace(/[^0-9.]/g, "")) || 3.5,
                },
                quantity: it.quantity || 1,
              }));
              sessionStorage.setItem("venue_active_cart", JSON.stringify(cartItems));
            } catch (_) {}
            navigate("/dashboard/venue/confirm");
          }
        }}
        className="w-full rounded-md py-3 flex items-center justify-center gap-2 font-semibold transition cursor-pointer"
      >
        <RotateCcw size={18} />
        Reorder Again
      </Button>
    </div>
  );
}

