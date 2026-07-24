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

const SummaryTable = ({
  items,
  onIncrease,
  onDecrease,
}: Props) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#ECECEC]">
      <table className="min-w-[200px] w-full border-collapse">
        <thead>
          <tr className="bg-[#F7F7F7]">
            <th className="px-3 py-4 text-left font-semibold">
              Product
            </th>

            <th className="px-3 py-4 text-center font-semibold">
              Unit
            </th>

            <th className="px-3 py-4 text-center font-semibold">
              Quantity
            </th>

            <th className="px-3 py-4 text-center font-semibold">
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