import { useEffect, useState } from "react";
import mockHelpSupport from "../data/mockHelpSupport";

export default function useHelpSupport() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");

  const [tickets, setTickets] = useState<any[]>([]);
  const [filteredTickets, setFilteredTickets] = useState<any[]>([]);

  const [activeTicketId, setActiveTicketId] = useState("");
  const [conversation, setConversation] = useState<any>(null);

  const [reply, setReply] = useState("");

  useEffect(() => {
    fetchSupportTickets();
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setFilteredTickets(tickets);
      return;
    }

    const filtered = tickets.filter(
      (ticket: any) =>
        ticket.title.toLowerCase().includes(search.toLowerCase()) ||
        ticket.category.toLowerCase().includes(search.toLowerCase()) ||
        ticket.id.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredTickets(filtered);
  }, [search, tickets]);

  const fetchSupportTickets = async () => {
    try {
      setLoading(true);

      // TODO: Replace with API
      await new Promise((resolve) => setTimeout(resolve, 500));

      setTickets(mockHelpSupport.tickets);
      setFilteredTickets(mockHelpSupport.tickets);

      setActiveTicketId(mockHelpSupport.activeTicketId);
      setConversation(mockHelpSupport.conversation);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectTicket = (ticket: any) => {
    setActiveTicketId(ticket.id);

    // TODO:
    // Fetch conversation by ticket id

    setConversation(mockHelpSupport.conversation);
  };

  const handleReplyChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setReply(e.target.value);
  };

  const handleSendReply = async () => {
    if (!reply.trim()) return;

    try {
      setSaving(true);

      // TODO:
      // Send Reply API

      const newMessage = {
        id: Date.now(),
        sender: "me",
        type: "text",
        message: reply,
        time: "Just now",
        delivered: true,
      };

      setConversation((prev: any) => ({
        ...prev,
        messages: [...prev.messages, newMessage],
      }));

      setReply("");
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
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

    handleReplyChange,
    handleSelectTicket,
    handleSendReply,

    refetch: fetchSupportTickets,
  };
}