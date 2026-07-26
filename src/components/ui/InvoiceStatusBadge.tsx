interface InvoiceStatusBadgeProps {
  status: "Paid" | "Failed";
}

export default function InvoiceStatusBadge({
  status,
}: InvoiceStatusBadgeProps) {
  const badgeClass =
    status === "Paid"
      ? "bg-green-50 text-green-700"
      : "bg-red-50 text-red-600";

  const dotClass =
    status === "Paid" ? "bg-green-500" : "bg-red-500";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
      {status}
    </span>
  );
}