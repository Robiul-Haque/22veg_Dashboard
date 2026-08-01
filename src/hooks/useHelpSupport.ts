import { useEffect, useRef, useState } from "react";
import mockHelpSupport from "../data/mockHelpSupport";
import type {
  SupportTicket,
  SupportConversation,
  SupportMessage,
} from "../data/mockHelpSupport";

export default function useHelpSupport() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<SupportTicket[]>([]);

  const [activeTicketId, setActiveTicketId] = useState("");
  const [conversation, setConversation] = useState<SupportConversation | null>(null);

  const [reply, setReply] = useState("");

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  // ── Initial load ──────────────────────────────────────────────────────────

  useEffect(() => {
    fetchSupportTickets();
  }, []);

  // ── Search filter ─────────────────────────────────────────────────────────

  useEffect(() => {
    if (!search.trim()) {
      setFilteredTickets(tickets);
      return;
    }
    const q = search.toLowerCase();
    setFilteredTickets(
      tickets.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.id.toLowerCase().includes(q)
      )
    );
  }, [search, tickets]);

  // ── Fetch tickets ─────────────────────────────────────────────────────────

  const fetchSupportTickets = async () => {
    try {
      setLoading(true);
      // TODO: Replace with real API call
      await new Promise((r) => setTimeout(r, 400));
      setTickets(mockHelpSupport.tickets);
      setFilteredTickets(mockHelpSupport.tickets);
      setActiveTicketId(mockHelpSupport.activeTicketId);
      setConversation(mockHelpSupport.conversation);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ── Select ticket ─────────────────────────────────────────────────────────

  const handleSelectTicket = (ticket: SupportTicket) => {
    setActiveTicketId(ticket.id);
    // TODO: fetch real conversation by ticket.id
    setConversation({ ...mockHelpSupport.conversation, id: ticket.id, title: ticket.title, status: ticket.status });
  };

  // ── Reply ─────────────────────────────────────────────────────────────────

  const handleReplyChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setReply(e.target.value);
  };

  const handleSendReply = async () => {
    if (!reply.trim() || !conversation) return;
    try {
      setSaving(true);
      // TODO: Replace with real API call
      await new Promise((r) => setTimeout(r, 300));

      const newMsg: SupportMessage = {
        id: Date.now(),
        sender: "me",
        type: "text",
        message: reply.trim(),
        time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
        delivered: true,
      };

      setConversation((prev) =>
        prev ? { ...prev, messages: [...prev.messages, newMsg] } : prev
      );
      setReply("");
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  // ── Create new ticket ─────────────────────────────────────────────────────

  const handleCreateTicket = async (title: string, description: string) => {
    // TODO: Replace with real API call
    const newTicket: SupportTicket = {
      id: `SUP-${Date.now().toString().slice(-4)}`,
      title,
      category: "General",
      createdAt: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      lastReply: "Just now",
      status: "Waiting for Support",
    };

    const initMsg: SupportMessage = {
      id: 1,
      sender: "me",
      type: "text",
      message: description || title,
      time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
      delivered: true,
    };

    const newConversation: SupportConversation = {
      id: newTicket.id,
      title: newTicket.title,
      createdAt: newTicket.createdAt,
      status: newTicket.status,
      messages: description ? [initMsg] : [],
    };

    setTickets((prev) => [newTicket, ...prev]);
    setActiveTicketId(newTicket.id);
    setConversation(newConversation);
    setIsModalOpen(false);
  };

  return {
    loading,
    saving,
    search,
    setSearch,
    tickets: filteredTickets,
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
    refetch: fetchSupportTickets,
  };
}
