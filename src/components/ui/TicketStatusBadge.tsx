interface TicketStatusBadgeProps {
  status: any;
}

export default function TicketStatusBadge({
  status,
}: TicketStatusBadgeProps) {
  let bgClass = "";
  let textClass = "";
  let dotClass = "";

  switch (status) {
    case "Waiting for Your Reply":
      bgClass = "bg-sky-50";
      textClass = "text-sky-700";
      dotClass = "bg-sky-500";
      break;

    case "Waiting for Support":
      bgClass = "bg-amber-50";
      textClass = "text-amber-700";
      dotClass = "bg-amber-500";
      break;

    case "Resolved":
      bgClass = "bg-green-50";
      textClass = "text-green-700";
      dotClass = "bg-green-500";
      break;

    case "Closed":
      bgClass = "bg-gray-100";
      textClass = "text-gray-600";
      dotClass = "bg-gray-500";
      break;

    default:
      bgClass = "bg-gray-100";
      textClass = "text-gray-600";
      dotClass = "bg-gray-500";
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${bgClass} ${textClass}`}
    >
      <span className={`h-2 w-2 rounded-full ${dotClass}`} />
      {status}
    </span>
  );
}
