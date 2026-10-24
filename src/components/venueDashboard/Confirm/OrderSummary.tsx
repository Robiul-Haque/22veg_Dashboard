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

    onPayAccount?: () => void;

    onPayCard?: () => void;

    onBack?: () => void;

    supplierName?: string;
}


const OrderSummary = ({
    items,
    onIncrease,
    onDecrease,
    onAddProduct,
    subtotal,
    delivery,
    total,
    onPayAccount,
    onPayCard,
    onBack,
    supplierName,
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
                    onClick={onPayAccount}
                    className="w-full p-6"
                >
                    Confirm and Place Order
                    <br />
                    (Pay on Account)
                </Button>

                <Button
                    onClick={onPayCard}
                    variant="secondary"
                    className="w-full p-6"
                >
                    Confirm and Place Order
                    <br />
                    (Pay by Card)
                </Button>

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