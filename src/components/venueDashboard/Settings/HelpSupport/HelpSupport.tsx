import { motion } from "framer-motion";
import useHelpSupport from "../../../../hooks/useHelpSupport";
import Loading from "../../../ui/Loading";
import SearchSupport from "./SearchSupport";
import SupportConversation from "./SupportConversation";
import SupportHeader from "./SupportHeader";
import SupportTicketList from "./SupportTicketList";
import SupportModal from "./SupportModal";

export default function HelpSupport() {
  const {
    loading,
    saving,
    search,
    setSearch,
    tickets,
    activeTicketId,
    conversation,
    reply,
    isModalOpen,
    setIsModalOpen,
    handleReplyChange,
    handleSelectTicket,
    handleSendReply,
    handleCreateTicket,
  } = useHelpSupport();

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center rounded-2xl bg-white">
        <Loading />
      </div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="flex flex-col gap-0"
      >
        {/* ── Header ── */}
        <SupportHeader onNewRequest={() => setIsModalOpen(true)} />

        {/* Divider */}
        <div className="my-5 h-px bg-[#F4F4F4]" />

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[310px_1fr] xl:grid-cols-[330px_1fr]">
          {/* ── Left: search + ticket list ── */}
          <div className="flex flex-col gap-3">
            <SearchSupport search={search} setSearch={setSearch} />
            <SupportTicketList
              tickets={tickets}
              activeTicketId={activeTicketId}
              onSelectTicket={handleSelectTicket}
            />
          </div>

          {/* ── Right: conversation ── */}
          <SupportConversation
            conversation={conversation}
            reply={reply}
            saving={saving}
            handleReplyChange={handleReplyChange}
            handleSendReply={handleSendReply}
          />
        </div>
      </motion.div>

      {/* ── New Support Request Modal ── */}
      <SupportModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateTicket}
      />
    </>
  );
}
