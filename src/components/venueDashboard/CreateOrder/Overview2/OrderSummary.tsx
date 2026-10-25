import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import SummaryTable from "./SummaryTable";

import { useNavigate } from "react-router-dom";
import Button from "../../../ui/Button";
import Card from "../../../ui/Card";

const DELIVERY_CHARGE = 6.99;

interface OrderSummaryProps {
  initialItems?: any[];
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ initialItems = [] }) => {
  const [items, setItems] = useState<any[]>(() => {
    if (initialItems && initialItems.length > 0) return initialItems;
    try {
      const saved = sessionStorage.getItem("venue_active_cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((item: any) => ({
            id: item.product?.id || item.id,
            name: item.product?.name || item.name || "Produce Item",
            unit: item.product?.unit || item.unit || "1 Box",
            price: Number(item.product?.price || item.price || 3.50),
            quantity: item.quantity || 1,
          }));
        }
      }
    } catch (_) {}
    return [];
  });
  const navigate = useNavigate();

  const toStorageCart = (list: any[]) => {
    return list.map((item) => ({
      id: item.id,
      product: {
        id: item.id,
        name: item.name,
        unit: item.unit,
        price: item.price,
      },
      name: item.name,
      unit: item.unit,
      quantity: item.quantity,
      unitPrice: item.price,
    }));
  };

  const increase = (id: string) => {
    setItems((prev) => {
      const next = prev.map((item) =>
        item.id === id
          ? {
            ...item,
            quantity: item.quantity + 1,
          }
          : item
      );
      try { sessionStorage.setItem("venue_active_cart", JSON.stringify(toStorageCart(next))); } catch (_) {}
      return next;
    });
  };

  const decrease = (id: string) => {
    setItems((prev) => {
      const next = prev
        .map((item) =>
          item.id === id
            ? {
              ...item,
              quantity: item.quantity - 1,
            }
            : item
        )
        .filter((item) => item.quantity > 0);
      try { sessionStorage.setItem("venue_active_cart", JSON.stringify(toStorageCart(next))); } catch (_) {}
      return next;
    });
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
            onClick={() => navigate("/dashboard/venue/start-search")}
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
            onClick={()=>{ navigate("/dashboard/venue/compare-supplier")}}
            
          >
            Back to Comparison
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default OrderSummary;