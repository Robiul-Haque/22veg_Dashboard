import { useEffect, useRef, useState, useMemo } from "react";
import { toast } from "sonner";
import { showErrorToast } from "../utils/toastError";
import type {
  SupportTicket,
  SupportConversation,
  SupportMessage,
  TicketStatus,
} from "../data/mockHelpSupport";
import {
  useGetSupportTicketsQuery,
  useCreateSupportTicketMutation,
  useGetTicketMessagesQuery,
  useSendTicketReplyMutation,
  type BackendSupportTicket,
  type BackendSupportMessage,
} from "../redux/features/support/supportApi";

function mapStatus(status: string): TicketStatus {
  const s = (status || "").toUpperCase();
  if (s.includes("REPLY")) return "Waiting for Your Reply";
  if (s.includes("SUPPORT") || s === "OPEN" || s === "PENDING") return "Waiting for Support";
  if (s.includes("RESOLVED")) return "Resolved";
  if (s.includes("CLOSED")) return "Closed";
  return "Waiting for Support";
}

function formatTicketDate(isoString: string): string {
  if (!isoString) return "Recently";
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return "Recently";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatMessageTime(isoString: string): string {
  if (!isoString) return "";
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

function mapBackendTicketToUI(t: BackendSupportTicket): SupportTicket {
  return {
    id: t.id,
    title: t.title,
    category: t.category || "General",
    createdAt: formatTicketDate(t.createdAt),
    lastReply: formatTicketDate(t.updatedAt || t.createdAt),
    status: mapStatus(t.status),
  };
}

function mapBackendMessageToUI(m: BackendSupportMessage, index: number): SupportMessage {
  return {
    id: index + 1,
    sender: m.sender === "support" || m.sender === "admin" ? "support" : "me",
    type: m.type === "file" ? "file" : "text",
    message: m.message,
    time: formatMessageTime(m.createdAt),
    delivered: true,
    file:
      m.type === "file" && m.fileName
        ? {
            name: m.fileName,
            size: m.fileSize || "1.2 MB",
            fileUrl: m.fileUrl ?? undefined,
          }
        : undefined,
  };
}

export default function useHelpSupport() {
  const [search, setSearch] = useState("");
  const [activeTicketId, setActiveTicketId] = useState("");
  const [reply, setReply] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  // RTK Query hooks
  const { data: ticketsResponse, isLoading: loadingTickets, refetch } = useGetSupportTicketsQuery(
    search.trim() ? { search: search.trim() } : undefined
  );

  const [createTicketMutation, { isLoading: creating }] = useCreateSupportTicketMutation();
  const [sendReplyMutation, { isLoading: replying }] = useSendTicketReplyMutation();

  const rawTickets = ticketsResponse?.data || [];

  const tickets: SupportTicket[] = useMemo(() => {
    return rawTickets.map(mapBackendTicketToUI);
  }, [rawTickets]);

  // Set active ticket to first ticket if none selected
  useEffect(() => {
    if (!activeTicketId && tickets.length > 0) {
      setActiveTicketId(tickets[0].id);
    }
  }, [tickets, activeTicketId]);

  // Fetch messages for active ticket
  const { data: messagesResponse, isLoading: loadingMessages } = useGetTicketMessagesQuery(
    activeTicketId,
    { skip: !activeTicketId }
  );

  const activeBackendTicket = messagesResponse?.data;

  const conversation: SupportConversation | null = useMemo(() => {
    if (!activeTicketId) return null;
    const ticketSummary = tickets.find((t) => t.id === activeTicketId);
    if (!ticketSummary && !activeBackendTicket) return null;

    const msgs = (activeBackendTicket?.messages || []).map(mapBackendMessageToUI);

    return {
      id: activeTicketId,
      title: activeBackendTicket?.title || ticketSummary?.title || "Support Request",
      createdAt: formatTicketDate(activeBackendTicket?.createdAt || ""),
      status: mapStatus(activeBackendTicket?.status || ticketSummary?.status || "WAITING_FOR_SUPPORT"),
      messages: msgs,
    };
  }, [activeTicketId, tickets, activeBackendTicket]);

  const handleSelectTicket = (ticket: SupportTicket) => {
    setActiveTicketId(ticket.id);
  };

  const handleReplyChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setReply(e.target.value);
  };

  const handleSendReply = async () => {
    if (!reply.trim() || !activeTicketId) return;

    try {
      await sendReplyMutation({
        ticketId: activeTicketId,
        message: reply.trim(),
      }).unwrap();

      setReply("");
      toast.success("Reply sent successfully");
    } catch (err) {
      showErrorToast(err, "Failed to send reply");
    }
  };

  const handleCreateTicket = async (title: string, description: string) => {
    if (!title.trim()) {
      toast.error("Please enter a subject title");
      return;
    }

    try {
      const res = await createTicketMutation({
        title: title.trim(),
        category: "General",
        description: description.trim(),
      }).unwrap();

      if (res.data?.id) {
        setActiveTicketId(res.data.id);
      }
      setIsModalOpen(false);
      toast.success("Support ticket created successfully!");
    } catch (err) {
      showErrorToast(err, "Failed to create support ticket");
      throw err;
    }
  };

  return {
    loading: loadingTickets && tickets.length === 0,
    loadingMessages,
    saving: replying || creating,
    search,
    setSearch,
    tickets,
    activeTicketId,
    conversation,
    reply,
    isModalOpen,
    scrollEndRef,
    setIsModalOpen,
    handleReplyChange,
    handleSelectTicket,
    handleSendReply,
    handleCreateTicket,
    refetch,
  };
}
