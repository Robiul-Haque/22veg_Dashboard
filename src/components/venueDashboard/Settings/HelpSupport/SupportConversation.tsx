import ReplyBox from "./ReplyBox";
import ChatMessage from "./ChatMessage";
import TicketStatusBadge from "../../../ui/TicketStatusBadge";

export default function SupportConversation({
  conversation,
  reply,
  saving,
  handleReplyChange,
  handleSendReply,
}: any) {
  if (!conversation) {
    return (
      <div className="flex h-full min-h-[600px] items-center justify-center rounded-2xl border border-gray-200 bg-white">
        <p className="text-sm text-gray-500">
          Select a support ticket to view the conversation.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[700px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
              Ticket #{conversation.id}
            </p>

            <h2 className="mt-2 text-xl font-semibold text-slate-900">
              {conversation.title}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Opened on {conversation.createdAt}
            </p>
          </div>

          <TicketStatusBadge status={conversation.status} />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-6 overflow-y-auto bg-gray-50 p-6">
        {conversation.messages?.map((message: any) => (
          <ChatMessage
            key={message.id}
            message={message}
          />
        ))}
      </div>

      {/* Reply */}
      <div className="border-t border-gray-200 p-6">
        <ReplyBox
          reply={reply}
          saving={saving}
          handleReplyChange={handleReplyChange}
          handleSendReply={handleSendReply}
        />
      </div>
    </div>
  );
}