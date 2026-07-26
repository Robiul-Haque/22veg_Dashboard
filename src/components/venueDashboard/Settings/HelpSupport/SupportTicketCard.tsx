import TicketStatusBadge from "../../../ui/TicketStatusBadge";

interface Props {
  ticket: any;
  active: boolean;
  onClick: () => void;
}

export default function SupportTicketCard({
  ticket,
  active,
  onClick,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-2xl border p-4 text-left transition-all duration-200 ${
        active
          ? "border-green-300 bg-green-50"
          : "border-gray-200 bg-white hover:border-green-200 hover:shadow-sm"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-gray-500">
          #{ticket.id}
        </span>

        <TicketStatusBadge status={ticket.status} />
      </div>

      <h3 className="mt-3 line-clamp-2 text-sm font-semibold text-slate-900">
        {ticket.title}
      </h3>

      <div className="mt-3 flex items-center gap-2 text-xs">
        <span className="rounded-md bg-gray-100 px-2 py-1 font-medium text-green-700">
          {ticket.category}
        </span>

        <span className="text-gray-400">•</span>

        <span className="text-gray-500">
          {ticket.createdAt}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs">
        <span className="h-2 w-2 rounded-full bg-sky-500" />

        <span className="text-gray-500">
          Last reply{" "}
          <span className="font-semibold text-slate-900">
            {ticket.lastReply}
          </span>
        </span>
      </div>
    </button>
  );
}