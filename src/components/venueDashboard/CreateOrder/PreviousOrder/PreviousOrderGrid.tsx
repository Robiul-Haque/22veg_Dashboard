import PreviousOrderCard from "./PreviousOrderCard";

interface Props {
  orders: any[];
}

export default function PreviousOrderGrid({
  orders,
}: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {orders.map((order) => (
        <PreviousOrderCard
          key={order.id}
          order={order}
          onReorder={(item) => console.log(item)}
        />
      ))}
    </div>
  );
}