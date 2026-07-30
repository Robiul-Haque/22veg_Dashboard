import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Info, MessageSquare } from "lucide-react";
import { cn } from "../../../../lib/cn";
import ChatMessage from "./ChatMessage";
import ReplyBox from "./ReplyBox";
import type { SupportConversation as ConversationType, TicketStatus } from "../../../../data/mockHelpSupport";

// ─── Status config ────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  TicketStatus,
  { dot: string; bg: string; text: string; border: string }
> = {
  "Waiting for Your Reply": {
    dot: "bg-[#0EA5E9]",
    bg: "bg-[#F0F9FF]",
    text: "text-[#0369A1]",
    border: "border-[#BAE6FD]",
  },
  "Waiting for Support": {
    dot: "bg-[#F59E0B]",
    bg: "bg-[#FFFBEB]",
    text: "text-[#B45309]",
    border: "border-[#FDE68A]",
  },
  Resolved: {
    dot: "bg-[#16A34A]",
    bg: "bg-[#F0FDF4]",
    text: "text-[#15803D]",
    border: "border-[#BBF7D0]",
  },
  Closed: {
    dot: "bg-[#9CA3AF]",
    bg: "bg-[#F9FAFB]",
    text: "text-[#6B7280]",
    border: "border-[#E5E7EB]",
  },
};

// ─── Waiting info box (matches screenshot) ────────────────────────────────────

function WaitingInfoBox({ status }: { status: TicketStatus }) {
  if (status !== "Waiting for Your Reply") return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-4 mb-3 flex items-start gap-2.5 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] p-3.5 mt-3"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0369A1]" />
      <div>
        <p className="font-cormorant text-[13px] font-semibold text-[#0369A1]">
          Waiting for your reply
        </p>
        <p className="mt-0.5 font-cormorant text-[12px] text-[#0369A1]/80 leading-relaxed">
          Your support request will automatically close if no reply is received within 72 hours
          after the latest response from the 22Veg Support Team.
        </p>
      </div>
    </motion.div>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-full min-h-[480px] flex-col items-center justify-center gap-3 rounded-2xl border border-[#F0F0F0] bg-white text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3F4F6]">
        <MessageSquare className="h-5 w-5 text-[#9CA3AF]" />
      </div>
      <p className="font-cormorant text-base font-semibold text-[#374151]">
        Select a ticket
      </p>
      <p className="font-cormorant text-sm text-[#9CA3AF]">
        Choose a support ticket from the left to view the conversation.
      </p>
    </motion.div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────

interface Props {
  conversation: ConversationType | null;
  reply: string;
  saving: boolean;
  handleReplyChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleSendReply: () => void;
}

export default function SupportConversation({
  conversation,
  reply,
  saving,
  handleReplyChange,
  handleSendReply,
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [conversation?.messages]);

  if (!conversation) return <EmptyState />;

  const cfg = STATUS_CONFIG[conversation.status] ?? STATUS_CONFIG["Closed"];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={conversation.id}
        initial={{ opacity: 0, x: 8 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -8 }}
        transition={{ duration: 0.2 }}
        className="flex h-full min-h-[560px] flex-col overflow-hidden rounded-2xl border border-[#F0F0F0] bg-white"
      >
        {/* ── Conversation header ── */}
        <div className="border-b border-[#F4F4F4] px-5 py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-cormorant text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
                Ticket #{conversation.id}
              </p>
              <h3 className="mt-1 font-cormorant text-[17px] font-semibold leading-snug text-[#111827]">
                {conversation.title}
              </h3>
              <p className="mt-1 font-cormorant text-xs text-[#9CA3AF]">
                Created · {conversation.createdAt}
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
              {/* Status badge */}
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border px-3 py-1 font-cormorant text-[12px] font-semibold",
                  cfg.bg, cfg.text, cfg.border
                )}
              >
                <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", cfg.dot)} />
                {conversation.status}
              </span>
            </div>
          </div>
        </div>

        {/* ── Messages area ── */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto bg-[#FAFAFA] px-5 py-5"
        >
          <div className="flex flex-col gap-4">
            {conversation.messages.map((msg, i) => (
              <ChatMessage key={msg.id} message={msg} index={i} />
            ))}
          </div>
        </div>

        {/* ── Waiting for your reply info box ── */}
        <WaitingInfoBox status={conversation.status} />

        {/* ── Reply box ── */}
        <div className="border-t border-[#F4F4F4] px-4 py-3.5">
          <ReplyBox
            reply={reply}
            saving={saving}
            handleReplyChange={handleReplyChange}
            handleSendReply={handleSendReply}
          />

          {/* Footer hint */}
          <p className="mt-2 font-cormorant text-[12px] text-[#0369A1]">Replies close the ticket if no response in 72hrs from the 22Veg team.</p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
