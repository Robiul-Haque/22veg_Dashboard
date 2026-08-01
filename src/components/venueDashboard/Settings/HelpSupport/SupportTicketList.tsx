import { AnimatePresence, motion } from "framer-motion";
import SupportTicketCard from "./SupportTicketCard";
import type { SupportTicket } from "../../../../data/mockHelpSupport";

interface Props {
  tickets: SupportTicket[];
  activeTicketId: string;
  onSelectTicket: (ticket: SupportTicket) => void;
}

export default function SupportTicketList({ tickets, activeTicketId, onSelectTicket }: Props) {
  if (!tickets.length) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-2xl border border-[#F0F0F0] bg-white p-6 text-center"
      >
        <p className="font-cormorant text-sm text-[#9CA3AF]">No support tickets found.</p>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <AnimatePresence>
        {tickets.map((ticket, i) => (
          <SupportTicketCard
            key={ticket.id}
            ticket={ticket}
            active={activeTicketId === ticket.id}
            onClick={() => onSelectTicket(ticket)}
            index={i}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
