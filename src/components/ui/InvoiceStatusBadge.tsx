interface InvoiceStatusBadgeProps {
  status: "Paid" | "Failed" | "Pending" | "On Account" | string;
}

export default function InvoiceStatusBadge({
  status,
}: InvoiceStatusBadgeProps) {
  const isPaid = status === "Paid";
  const isPending = status === "Pending";
  const isOnAccount = status === "On Account";

  const badgeClass = isPaid
    ? "bg-green-50 text-green-700"
    : isPending
    ? "bg-amber-50 text-amber-700"
    : isOnAccount
    ? "bg-blue-50 text-blue-700"
    : "bg-red-50 text-red-600";

  const dotClass = isPaid
    ? "bg-green-500"
    : isPending
    ? "bg-amber-500"
    : isOnAccount
    ? "bg-blue-500"
    : "bg-red-500";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
      {status}
    </span>
  );
}