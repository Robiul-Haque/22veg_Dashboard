import QuantityControl from "./QuantityControl";

export interface SummaryItem {
  id: string;
  product: string;
  unit: string;
  quantity: number;
  price: number;
}

interface Props {
  items: SummaryItem[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
}

const SummaryTable = ({ items, onIncrease, onDecrease }: Props) => {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-[#ECECEC] p-8 text-center text-[#64748B] font-cormorant text-base">
        No products added to order yet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#ECECEC]">
      <table className="table-fixed min-w-50 w-full border-collapse">
        <colgroup>
          <col className="w-[44%]" />
          <col className="w-[18%]" />
          <col className="w-[20%]" />
          <col className="w-[18%]" />
        </colgroup>
        <thead>
          <tr className="bg-[#F7F7F7]">
            <th className="px-3 py-4 text-left font-semibold whitespace-nowrap">
              Product
            </th>

            <th className="px-3 py-4 text-center font-semibold whitespace-nowrap">
              Unit
            </th>

            <th className="px-3 py-4 text-center font-semibold whitespace-nowrap">
              Quantity
            </th>

            <th className="px-3 py-4 text-center font-semibold whitespace-nowrap">
              Unit Price
            </th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr
              key={item.id}
              className="border-t"
            >
              <td className="px-3 py-4">
                {item.product}
              </td>

              <td className="px-3 py-4 text-center">
                {item.unit}
              </td>

              <td className="px-3 py-4">
                <QuantityControl
                  value={item.quantity}
                  onIncrease={() =>
                    onIncrease(item.id)
                  }
                  onDecrease={() =>
                    onDecrease(item.id)
                  }
                />
              </td>

              <td className="px-3 py-4 text-center font-medium">
                £{item.price.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SummaryTable;