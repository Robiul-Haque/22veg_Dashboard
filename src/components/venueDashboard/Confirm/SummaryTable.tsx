import QuantityControl from "./QuantityControl";

export interface SummaryItem {
  id: string;
  product: string;
  unit: string;
  quantity: number;
  unitPrice: number;
}

interface Props {
  items: SummaryItem[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
}

const SummaryTable = ({
  items,
  onIncrease,
  onDecrease,
}: Props) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#ECECEC]">
      <table className="table-fixed w-full">
        <colgroup>
          <col className="w-[44%]" />
          <col className="w-[18%]" />
          <col className="w-[20%]" />
          <col className="w-[18%]" />
        </colgroup>
        <thead className="bg-[#F8F8F8]">
          <tr>
            <th className="px-5 py-4 text-left text-sm font-semibold text-[#363B54] whitespace-nowrap">
              Product
            </th>

            <th className="px-5 py-4 text-center text-sm font-semibold text-[#363B54] whitespace-nowrap">
              Unit
            </th>

            <th className="px-5 py-4 text-center text-sm font-semibold text-[#363B54] whitespace-nowrap">
              Qty
            </th>

            <th className="px-5 py-4 text-right text-sm font-semibold text-[#363B54] whitespace-nowrap">
              Price
            </th>
          </tr>
        </thead>

        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-5 py-8 text-center text-sm text-[#94A3B8]">
                No products in order. Please add products from catalogue.
              </td>
            </tr>
          ) : (
            items.map((item) => (
              <tr
                key={item.id}
                className="border-t border-[#ECECEC]"
              >
                <td className="px-5 py-4 text-sm font-medium text-[#363B54]">
                  {item.product}
                </td>

                <td className="px-5 py-4 text-center text-sm text-[#64748B]">
                  {item.unit}
                </td>

                <td className="px-5 py-4">
                  <QuantityControl
                    value={item.quantity}
                    onIncrease={() => onIncrease(item.id)}
                    onDecrease={() => onDecrease(item.id)}
                  />
                </td>

                <td className="px-5 py-4 text-right text-sm font-semibold text-[#363B54]">
                  £{item.unitPrice.toFixed(2)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SummaryTable;