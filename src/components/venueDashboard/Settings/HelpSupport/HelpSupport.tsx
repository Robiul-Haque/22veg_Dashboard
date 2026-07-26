import useHelpSupport from "../../../../hooks/useHelpSupport";
import Loading from "../../../ui/Loading";
import SearchSupport from "./SearchSupport";
import SupportConversation from "./SupportConversation";
import SupportHeader from "./SupportHeader";
import SupportTicketList from "./SupportTicketList";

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

    handleReplyChange,
    handleSelectTicket,
    handleSendReply,
  } = useHelpSupport();

  const handleNewTicket = () => {
    // TODO: Open New Ticket Modal
    console.log("Create New Ticket");
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="space-y-8 rounded-2xl bg-white p-6 lg:p-6">
      {/* Header */}
      <SupportHeader
        onNewTicket={handleNewTicket}
      />

      <div className="h-px bg-gray-100" />

      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        {/* Left Sidebar */}
        <div className="space-y-5">
          <SearchSupport
            search={search}
            setSearch={setSearch}
          />

          <SupportTicketList
            tickets={tickets}
            activeTicketId={activeTicketId}
            onSelectTicket={handleSelectTicket}
          />
        </div>

        {/* Conversation */}
        <SupportConversation
          conversation={conversation}
          reply={reply}
          saving={saving}
          handleReplyChange={handleReplyChange}
          handleSendReply={handleSendReply}
        />
      </div>
    </div>
  );
}