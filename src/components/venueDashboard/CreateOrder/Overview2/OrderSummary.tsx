import { useMemo, useState } from "react";
import { Plus } from "lucide-react";


import SummaryTable from "./SummaryTable";

import { useNavigate } from "react-router-dom";
import { mockOrderSummary } from "../../../../data/mockOrderSummary";
import Button from "../../../ui/Button";
import Card from "../../../ui/Card";

const DELIVERY_CHARGE = 6.99;

const OrderSummary = () => {
  const [items, setItems] = useState(mockOrderSummary);
  const navigate = useNavigate()

  const increase = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
            ...item,
            quantity: item.quantity + 1,
          }
          : item
      )
    );
  };

  const decrease = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
            ...item,
            quantity: Math.max(
              0,
              item.quantity - 1
            ),
          }
          : item
      )
    );
  };

  const subtotal = useMemo(() => {
    return items.reduce(
      (sum, item) =>
        sum + item.quantity * item.price,
      0
    );
  }, [items]);

  const total = subtotal + DELIVERY_CHARGE;

  return (
    <Card className="rounded-3xl p-6">
      <div className="space-y-6">
        {/* Header */}

        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-cormorant text-3xl font-semibold">
              Order Summary
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {items.length} Items
            </p>
          </div>

          <Button
            variant="secondary"
            className="gap-2"
          >
            <Plus size={16} />

            Add Products
          </Button>
        </div>

        {/* Table */}

        <SummaryTable
          items={items}
          onIncrease={increase}
          onDecrease={decrease}
        />

        {/* Totals */}

        <div className="space-y-3 border-t pt-5">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>

            <span>
              £{subtotal.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Delivery</span>

            <span>
              £
              {DELIVERY_CHARGE.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between border-t pt-3 text-lg font-bold">
            <span>Total</span>

            <span className="text-primary">
              £{total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Buttons */}

        <div className="space-y-3">
          <Button className="w-full"
            onClick={() => { navigate("/dashboard/venue/confirm") }}>
            Confirm & Place Order
          </Button>

          <Button
            variant="secondary"
            className="w-full"
            onClick={()=>{ navigate("/dashboard/venue/compare-suppliers")}}
            
          >
            Back to Comparison
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default OrderSummary;