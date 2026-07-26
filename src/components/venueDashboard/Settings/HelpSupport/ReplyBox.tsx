import { Paperclip, SendHorizonal } from "lucide-react";
import Button from "../../../ui/Button";

export default function ReplyBox({
  reply,
  saving,
  handleReplyChange,
  handleSendReply,
}: any) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4">
      <textarea
        rows={4}
        value={reply}
        onChange={handleReplyChange}
        placeholder="Write your reply..."
        className="w-full resize-none rounded-xl border border-gray-200 p-4 text-sm outline-none transition focus:border-green-500"
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium transition hover:bg-gray-50"
        >
          <Paperclip className="h-4 w-4" />
          Attach File
        </button>

        <Button
          loading={saving}
          onClick={handleSendReply}
          className="inline-flex items-center gap-2"
        >
          <SendHorizonal className="h-4 w-4" />
          Send Reply
        </Button>
      </div>
    </div>
  );
}
