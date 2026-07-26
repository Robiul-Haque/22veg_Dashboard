import { FileText } from "lucide-react";

export default function ChatMessage({ message }: any) {
  const isMe = message.sender === "me";

  return (
    <div
      className={`flex ${
        isMe ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex max-w-[80%] gap-3 ${
          isMe ? "flex-row-reverse" : ""
        }`}
      >
        {/* Avatar */}
        {!isMe && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 font-semibold text-green-700">
            {message.avatar || "S"}
          </div>
        )}

        <div>
          {/* Text Message */}
          {message.type === "text" && (
            <div
              className={`rounded-2xl px-4 py-3 ${
                isMe
                  ? "rounded-br-md bg-green-600 text-white"
                  : "rounded-bl-md bg-gray-100 text-slate-800"
              }`}
            >
              <p className="text-sm leading-6">
                {message.message}
              </p>
            </div>
          )}

          {/* File Message */}
          {message.type === "file" && (
            <div
              className={`rounded-2xl border p-4 ${
                isMe
                  ? "border-green-200 bg-green-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">
                  <FileText className="h-5 w-5 text-red-600" />
                </div>

                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {message.file?.name}
                  </p>

                  <p className="text-xs text-gray-500">
                    {message.file?.size}
                  </p>
                </div>
              </div>

              {message.message && (
                <p className="mt-3 text-sm text-slate-600">
                  {message.message}
                </p>
              )}
            </div>
          )}

          {/* Time */}
          <div
            className={`mt-2 flex items-center gap-2 text-xs text-gray-400 ${
              isMe ? "justify-end" : ""
            }`}
          >
            <span>{message.time}</span>

            {isMe && message.delivered && (
              <span className="text-green-600">
                ✓✓
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}