import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (title: string, description: string) => Promise<boolean | void> | void;
}

const inputCls = "w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 font-cormorant text-sm text-[#374151] placeholder:text-[#9CA3AF] outline-none transition-colors focus:border-[#013220]/50 focus:shadow-[0_0_0_3px_rgba(1,50,32,0.06)]";

export default function SupportModal({ open, onClose, onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || submitting) return;

    try {
      setSubmitting(true);
      await onSubmit(title.trim(), description.trim());
      setTitle("");
      setDescription("");
      onClose();
    } catch {
      // Keep form open on error
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    if (submitting) return;
    setTitle("");
    setDescription("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
            onClick={handleClose}
          />

          {/* Dialog */}
          <motion.div
            key="dialog"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="w-full max-w-110 overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#E5E7EB]"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              {/* Header */}
              <div className="flex items-start justify-between px-6 pt-6 pb-1">
                <div>
                  <h2
                    id="modal-title"
                    className="font-cormorant text-[18px] font-semibold text-[#111827]"
                  >
                    Create new support request
                  </h2>
                  <p className="mt-1 font-cormorant text-sm text-[#6B7280]">
                    Contact us for assistance.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="ml-3 mt-0.5 shrink-0 rounded-lg p-1 text-[#9CA3AF] transition-colors hover:bg-[#F3F4F6] hover:text-[#374151]"
                  aria-label="Close modal"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-4">
                {/* Title field */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="support-title"
                    className="font-cormorant text-sm font-semibold text-[#111827]"
                  >
                    Title
                  </label>
                  <input
                    id="support-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Alex Johnson"
                    className={inputCls}
                    required
                    autoFocus
                  />
                </div>

                {/* Description field */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="support-description"
                    className="font-cormorant text-sm font-semibold text-[#111827]"
                  >
                    Description
                  </label>
                  <textarea
                    id="support-description"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="alex@acme.co.uk"
                    className={`${inputCls} resize-none`}
                  />
                </div>

                {/* Footer buttons */}
                <div className="flex items-center justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleClose}
                    disabled={submitting}
                    className="rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 font-cormorant text-sm font-semibold text-[#374151] transition-colors hover:bg-[#F9FAFB] disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <motion.button
                    type="submit"
                    disabled={submitting || !title.trim()}
                    whileHover={{ scale: submitting || !title.trim() ? 1 : 1.02, y: submitting || !title.trim() ? 0 : -1 }}
                    whileTap={{ scale: submitting || !title.trim() ? 1 : 0.96 }}
                    transition={{ type: "spring", stiffness: 450, damping: 18 }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#013220] px-5 py-2.5 font-cormorant text-sm font-semibold text-white transition-colors hover:bg-[#002214] disabled:cursor-not-allowed disabled:opacity-50 shadow-xs text-center w-full sm:w-auto"
                  >
                    <Plus className="h-4 w-4" />
                    <span>{submitting ? "Submitting..." : "New Support Request"}</span>
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}