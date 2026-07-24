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
}: Props) {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const navigate = useNavigate()
  return (
    <div className="p-5 bg-white rounded-2xl border border-zinc-100 flex flex-col gap-6 h-full">

      {/* Header */}

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="px-3.5 py-2 rounded-lg border border-gray-200 text-sm text-gray-500">
            {order.date}
          </span>

          <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
            <RotateCcw size={18} className="text-green-600" />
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
          <h3 className="text-2xl font-semibold text-[#326BFF]">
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
        onClick={() => navigate("/dashboard/venue/overview")}
        className="w-full bg-blue-50 hover:bg-blue-100 rounded-md py-3 flex items-center justify-center gap-2 text-blue-700 font-semibold transition"
      >
        <RotateCcw size={18} />
        Reorder Again
      </Button>
    </div>
  );
}

