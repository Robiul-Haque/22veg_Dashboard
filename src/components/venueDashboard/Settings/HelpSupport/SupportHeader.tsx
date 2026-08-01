import { Plus } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  onNewRequest: () => void;
}

export default function SupportHeader({ onNewRequest }: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h2 className="font-cormorant text-[22px] font-semibold leading-tight text-[#111827]">
          Help &amp; Support
        </h2>
        <p className="mt-1 font-cormorant text-sm text-[#6B7280]">
          Manage your subscription, invoices, payment methods, and billing preferences.
        </p>
      </div>

      <motion.button
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 500, damping: 20 }}
        onClick={onNewRequest}
        className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#013220] px-4 py-2.5 font-cormorant text-sm font-semibold text-white transition-colors hover:bg-[#002214] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#013220]/50"
      >
        <Plus className="h-4 w-4" />
        New Support Request
      </motion.button>
    </div>
  );
}
