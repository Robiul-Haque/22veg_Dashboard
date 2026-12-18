import Button from "../../ui/Button";
import SummaryTable, {
    type SummaryItem,
} from "./SummaryTable";

import SummaryTotals from "./SummaryTotals";


interface Props {
    items: SummaryItem[];

    onIncrease: (id: string) => void;

    onDecrease: (id: string) => void;

    onAddProduct?: () => void;

    subtotal: number;

    delivery: number;

    total: number;

    onBack?: () => void;

    supplierName?: string;

    onPlaceOrder?: () => void;

    isProcessing?: boolean;
}


const OrderSummary = ({
    items,
    onIncrease,
    onDecrease,
    onAddProduct,
    subtotal,
    delivery,
    total,
    onBack,
    supplierName,
    onPlaceOrder,
    isProcessing = false,
}: Props) => {
    return (
        <div className="rounded-3xl bg-white p-6">

            {/* Header */}
            <div className="mb-6 flex items-center justify-between">

                <div>
                    <h2 className="font-cormorant text-xl font-medium text-[#363B54]">
                        Order Summary
                    </h2>

                    <p className="font-cormorant text-sm text-slate-500">
                        {items.length} Items from {supplierName || "Kent Veg Box"}
                    </p>
                </div>

                <button
                    onClick={onAddProduct}
                    className="rounded-md border border-green-600 px-4 py-2 text-sm font-bold text-green-600 transition hover:bg-green-50"
                >
                    + Add additional products
                </button>

            </div>

            {/* Table */}
            <div className="rounded-2xl border border-[#ECECEC] p-4">

                <SummaryTable
                    items={items}
                    onIncrease={onIncrease}
                    onDecrease={onDecrease}
                />

                {/* Totals */}
                <SummaryTotals
                    subtotal={subtotal}
                    delivery={delivery}
                    total={total}
                />
            </div>

            {/* Actions */}

            <div className="mt-6 space-y-4 ">
                <Button
                    disabled
                    className="w-full p-6"
                >
                    Place Order
                    <br />
                    (On-account payment unavailable)
                </Button>

                <Button
                    disabled={isProcessing || !onPlaceOrder}
                    onClick={onPlaceOrder}
                    variant="secondary"
                    className="w-full p-6"
                    loading={isProcessing}
                >
                    Place Order
                    <br />
                    (Card payment via Stripe)
                </Button>

                {isProcessing ? (
                    <p className="text-sm text-amber-700" role="status">
                        Payment is being processed…
                    </p>
                ) : (
                    <p className="text-sm text-amber-700" role="status">
                        Orders are paused until card processing and approved credit-account checks are connected.
                    </p>
                )}

                <Button
                    onClick={onBack}
                    variant="secondary"
                    className="w-full"
                >
                    Back to Comparison
                </Button>
            </div>
        </div>
    );
};


export default OrderSummary;