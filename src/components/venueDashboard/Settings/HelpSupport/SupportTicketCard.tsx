import { motion } from "framer-motion";
import { cn } from "../../../../lib/cn";
import type { SupportTicket, TicketStatus } from "../../../../data/mockHelpSupport";

// Status config

const STATUS_CONFIG: Record<
  TicketStatus,
  { label: string; dot: string; bg: string; text: string; border: string }
> = {
  "Waiting for Your Reply": {
    label: "Waiting for Your Reply",
    dot: "bg-[#0EA5E9]",
    bg: "bg-[#F0F9FF]",
    text: "text-[#0369A1]",
    border: "border-[#BAE6FD]",
  },
  "Waiting for Support": {
    label: "Waiting for Support",
    dot: "bg-[#F59E0B]",
    bg: "bg-[#FFFBEB]",
    text: "text-[#B45309]",
    border: "border-[#FDE68A]",
  },
  Resolved: {
    label: "Resolved",
    dot: "bg-[#013220]",
    bg: "bg-[#E8F5EE]",
    text: "text-[#013220]",
    border: "border-[#013220]/20",
  },
  Closed: {
    label: "Closed",
    dot: "bg-[#9CA3AF]",
    bg: "bg-[#F9FAFB]",
    text: "text-[#6B7280]",
    border: "border-[#E5E7EB]",
  },
};

interface Props {
  ticket: SupportTicket;
  active: boolean;
  onClick: () => void;
  index: number;
}

export default function SupportTicketCard({ ticket, active, onClick, index }: Props) {
  const cfg = STATUS_CONFIG[ticket.status] ?? STATUS_CONFIG["Closed"];

  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, delay: index * 0.04 }}
      whileHover={{ y: active ? 0 : -1 }}
      className={cn(
        "w-full overflow-hidden rounded-2xl border p-4 text-left transition-all duration-200 focus:outline-none cursor-pointer",
        active
          ? "border-[#013220]/25 bg-[#F0F7F3] shadow-sm"
          : "border-[#F0F0F0] bg-white hover:border-[#013220]/20 hover:shadow-xs"
      )}
    >
      {/* Top row: ID + status badge */}
      <div className="flex items-center justify-between gap-2 min-w-0">
        <span
          className="font-cormorant text-xs font-semibold text-[#9CA3AF] truncate min-w-0 shrink"
          title={`#${ticket.id}`}
        >
          #{ticket.id.length > 12 ? ticket.id.slice(-8).toUpperCase() : ticket.id}
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-cormorant text-[11px] font-semibold leading-4 whitespace-nowrap shrink-0",
            cfg.bg, cfg.text, cfg.border
          )}
        >
          <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", cfg.dot)} />
          {cfg.label}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-2.5 line-clamp-2 font-cormorant text-[15px] font-semibold leading-snug text-[#111827]">
        {ticket.title}
      </h3>

      {/* Category + date */}
      <div className="mt-2.5 flex items-center gap-2">
        <span className="rounded-md bg-[#F3F4F6] px-2 py-0.5 font-cormorant text-xs font-medium text-[#374151]">
          {ticket.category}
        </span>
        <span className="text-[#D1D5DB]">·</span>
        <span className="font-cormorant text-xs text-[#9CA3AF]">{ticket.createdAt}</span>
      </div>

      {/* Last reply */}
      <div className="mt-3 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" />
        <span className="font-cormorant text-xs text-[#6B7280]">
          Last reply{" "}
          <span className="font-semibold text-[#374151]">{ticket.lastReply}</span>
        </span>
      </div>
    </motion.button>
  );
}