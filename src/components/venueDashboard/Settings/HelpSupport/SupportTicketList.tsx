import SupportTicketCard from "./SupportTicketCard";

export default function SupportTicketList({
  tickets,
  activeTicketId,
  onSelectTicket,
}: any) {
  if (!tickets?.length) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center">
        <p className="text-sm text-gray-500">
          No support tickets found.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tickets.map((ticket: any) => (
        <SupportTicketCard
          key={ticket.id}
          ticket={ticket}
          active={activeTicketId === ticket.id}
          onClick={() => onSelectTicket(ticket)}
        />
      ))}
    </div>
  );
}