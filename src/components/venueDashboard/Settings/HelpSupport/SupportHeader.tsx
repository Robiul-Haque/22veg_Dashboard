import { Plus } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  onNewRequest: () => void;
}

export default function SupportHeader({ onNewRequest }: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h2 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
          Help &amp; Support
        </h2>
        <p className="text-[#64748B] text-[16px] font-normal leading-6 font-cormorant mt-1.5">
          Manage your subscription, invoices, payment methods, and billing preferences.
        </p>
      </div>

      <motion.button
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 450, damping: 18 }}
        onClick={onNewRequest}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#013220] px-4 py-2.5 font-cormorant text-sm font-semibold text-white transition-colors hover:bg-[#002214] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#013220]/50 shadow-xs text-center w-full sm:w-auto"
      >
        <Plus className="h-4 w-4" />
        <span>New Support Request</span>
      </motion.button>
    </div>
  );
}