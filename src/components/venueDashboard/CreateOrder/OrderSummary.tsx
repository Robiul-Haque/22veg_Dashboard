// components/venueDashboard/createOrder/OrderSummary.tsx

import Card from "../../ui/Card";
import Button from "../../ui/Button";
import { formatCurrency } from "../../../utils/orderHelpers";

interface SummaryItem {
  id: string;
  name: string;
  variant: string;
  quantity: number;
  price: number;
  total: number;
}

interface Props {
  items: SummaryItem[];

  subtotal: number;

  vat: number;

  delivery: number;

  total: number;

  currency?: string;

  onContinue: () => void;
}

const OrderSummary = ({
  items,
  subtotal,
  vat,
  delivery,
  total,
  currency = "GBP",
  onContinue,
}: Props) => {
  return (
    <Card className="rounded-3xl p-6">
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-[#363B54]">
            Order Summary
          </h2>

          <p className="mt-1 text-sm text-[#94A3B8]">
            Review selected products before continuing.
          </p>
        </div>

        <div className="divide-y divide-[#ECECEC]">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between py-4"
            >
              <div>
                <h4 className="font-medium text-[#363B54]">
                  {item.name}
                </h4>

                <p className="mt-1 text-sm text-[#94A3B8]">
                  {item.variant} × {item.quantity}
                </p>
              </div>

              <span className="font-semibold text-[#363B54]">
                {formatCurrency(
                  item.total,
                  currency
                )}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-3 border-t border-[#ECECEC] pt-5">
          <div className="flex justify-between text-sm">
            <span className="text-[#64748B]">
              Subtotal
            </span>

            <span className="font-medium text-[#363B54]">
              {formatCurrency(
                subtotal,
                currency
              )}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-[#64748B]">
              VAT
            </span>

            <span className="font-medium text-[#363B54]">
              {formatCurrency(vat, currency)}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-[#64748B]">
              Delivery
            </span>

            <span className="font-medium text-[#363B54]">
              {formatCurrency(
                delivery,
                currency
              )}
            </span>
          </div>

          <div className="flex justify-between border-t border-[#ECECEC] pt-4">
            <span className="text-lg font-semibold text-[#363B54]">
              Total
            </span>

            <span className="text-2xl font-bold text-primary">
              {formatCurrency(total, currency)}
            </span>
          </div>
        </div>

        <Button
          variant="primary"
          className="h-12 w-full"
          onClick={onContinue}
        >
          Continue
        </Button>
      </div>
    </Card>
  );
};

export default OrderSummary;