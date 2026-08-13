import { Paperclip, Smile, SendHorizonal } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  reply: string;
  saving: boolean;
  handleReplyChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleSendReply: () => void;
}

export default function ReplyBox({reply,saving,handleReplyChange,handleSendReply}: Props) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSendReply();
    }
  };

  return (
    <div className="flex flex-col gap-0 rounded-xl border border-[#E5E7EB] bg-white overflow-hidden">
      {/* Textarea */}
      <textarea
        rows={3}
        value={reply}
        onChange={handleReplyChange}
        onKeyDown={handleKeyDown}
        placeholder="Write your reply..."
        className="w-full resize-none border-none bg-transparent px-4 pt-4 pb-2 font-cormorant text-sm text-[#374151] placeholder:text-[#9CA3AF] outline-none"
      />

      {/* Bottom toolbar */}
      <div className="flex items-center justify-between border-t border-[#F4F4F4] px-3 py-2.5">
        {/* Left: attachment + emoji icons */}
        <div className="flex items-center gap-1">
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
            title="Attach file"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[#9CA3AF] transition-colors hover:bg-[#F3F4F6] hover:text-[#374151]"
          >
            <Paperclip className="h-4 w-4" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
            title="Emoji"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[#9CA3AF] transition-colors hover:bg-[#F3F4F6] hover:text-[#374151]"
          >
            <Smile className="h-4 w-4" />
          </motion.button>
        </div>

        {/* Right: send button */}
        <motion.button
          type="button"
          onClick={handleSendReply}
          disabled={saving || !reply.trim()}
          whileHover={{ scale: saving || !reply.trim() ? 1 : 1.02, y: saving || !reply.trim() ? 0 : -1 }}
          whileTap={{ scale: saving || !reply.trim() ? 1 : 0.96 }}
          transition={{ type: "spring", stiffness: 450, damping: 18 }}
          className="inline-flex items-center gap-2 rounded-lg bg-[#013220] px-4 py-2 font-cormorant text-sm font-semibold text-white transition-colors hover:bg-[#002214] disabled:cursor-not-allowed disabled:opacity-50 shadow-xs"
        >
          <SendHorizonal className="h-3.5 w-3.5" />
          {saving ? "Sending..." : "Send reply"}
        </motion.button>
      </div>
    </div>
  );
}
