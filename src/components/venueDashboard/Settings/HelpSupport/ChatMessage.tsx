import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Loader2 } from "lucide-react";
import { cn } from "../../../../lib/cn";
import { toast } from "sonner";
import type { SupportMessage } from "../../../../data/mockHelpSupport";
import { useAppSelector } from "../../../../redux/hook";
import { config } from "../../../../config/env";

interface Props {
  message: SupportMessage;
  index: number;
}

export default function ChatMessage({ message, index }: Props) {
  const isMe = message.sender === "me";
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    const fileUrl = message.file?.fileUrl;
    if (!fileUrl) {
      toast.error("This file is not available for download.");
      return;
    }
    if (downloading) return;

    try {
      setDownloading(true);
      let targetUrl = fileUrl;
      if (!/^https?:\/\//i.test(fileUrl)) {
        const backendBase = config.apiBaseUrl.replace(/\/api\/v1\/?$/, "");
        const cleanPath = fileUrl.startsWith("/") ? fileUrl : `/${fileUrl}`;
        targetUrl = `${backendBase}${cleanPath}`;
      }

      const response = await fetch(targetUrl, {
        headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error(`Download failed: ${response.status}`);
      }
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = message.file?.name || "attachment";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      toast.error("Could not download this file. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, delay: index * 0.05 }}
      className={cn("flex", isMe ? "justify-end" : "justify-start")}
    >
      <div className={cn("flex max-w-[78%] gap-2.5", isMe && "flex-row-reverse")}>
        {/* Support avatar */}
        {!isMe && (
          <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#013220] font-cormorant text-xs font-semibold text-white">
            {message.avatar ?? "S"}
          </div>
        )}

        <div className="flex flex-col gap-1">
          {/* ── Text bubble ── */}
          {message.type === "text" && (
            <div
              className={cn(
                "rounded-2xl px-4 py-3 font-cormorant text-sm leading-relaxed",
                isMe
                  ? "rounded-tr-sm bg-[#013220] text-white"
                  : "rounded-tl-sm bg-[#F3F4F6] text-[#111827]"
              )}
            >
              {message.message}
            </div>
          )}

          {/* ── File / attachment bubble ── */}
          {message.type === "file" && (
            <div className="flex flex-col gap-2">
              {/* Text part above the file card */}
              {message.message && (
                <div
                  className={cn(
                    "rounded-2xl px-4 py-3 font-cormorant text-sm leading-relaxed",
                    isMe
                      ? "rounded-tr-sm bg-[#013220] text-white"
                      : "rounded-tl-sm bg-[#F3F4F6] text-[#111827]"
                  )}
                >
                  {message.message}
                </div>
              )}

              {/* File card */}
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 shadow-xs">
                {/* PDF icon */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FEE2E2]">
                  <FileText className="h-4 w-4 text-[#DC2626]" />
                </div>

                {/* File info */}
                <div className="flex-1 min-w-0">
                  <p className="truncate font-cormorant text-sm font-semibold text-[#111827]">
                    {message.file?.name}
                  </p>
                  <p className="font-cormorant text-xs text-[#9CA3AF]">
                    {message.file?.size}
                  </p>
                </div>

                {/* Download button — triggers invoice PDF */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                  onClick={handleDownload}
                  disabled={downloading}
                  title="Download file"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#6B7280] transition-colors hover:border-[#013220]/30 hover:bg-[#F0F7F3] hover:text-[#013220] disabled:opacity-50"
                >
                  {downloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                </motion.button>
              </div>
            </div>
          )}

          {/* Timestamp */}
          {message.time && (
            <div
              className={cn(
                "flex items-center gap-1 font-cormorant text-[11px] text-[#9CA3AF]",
                isMe ? "justify-end" : "justify-start"
              )}
            >
              <span>{message.time}</span>
              {isMe && message.delivered && (
                <span className="text-[#013220]">✓✓</span>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
