import PreviousOrderCard from "./PreviousOrderCard";

interface Props {
  orders: any[];
  onReorder?: (order: any) => void;
}

export default function PreviousOrderGrid({
  orders,
  onReorder,
}: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {orders.map((order, idx) => (
        <PreviousOrderCard
          key={`${order.id}-${idx}`}
          order={order}
          onReorder={onReorder}
        />
      ))}
    </div>
  );
}