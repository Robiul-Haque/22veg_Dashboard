import React from "react";
import { Download, Printer, X } from "lucide-react";
import { motion } from "framer-motion";
import Invoice from "./Invoice";
import type { InvoiceMock } from "../../data/mockHelpSupport";

interface InvoicePreviewModalProps {
  title: string;
  invoice: InvoiceMock;
  isSupplier?: boolean;
  onDownload: () => void;
  onPrint?: () => void;
  onClose: () => void;
}

export const InvoicePreviewModal: React.FC<InvoicePreviewModalProps> = ({ title, invoice, isSupplier = false, onDownload, onPrint, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto font-cormorant">
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 font-cormorant">
        <div className="flex justify-between items-center gap-4 pb-4 mb-4 border-b border-gray-100">
          <h2 className="text-xl sm:text-2xl font-bold text-[#013220] truncate font-cormorant">
            {title}
          </h2>
          <div className="flex items-center gap-3 shrink-0">
            {onPrint && (
              <button
                onClick={onPrint}
                className="flex items-center gap-2 px-4 py-2 bg-white text-[#013220] border border-[#013220]/20 rounded-lg text-sm font-medium hover:bg-[#013220]/5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Printer size={16} />
                Print
              </button>
            )}
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 450, damping: 18 }}
              onClick={onDownload}
              className="flex items-center gap-2 px-4 py-2 bg-[#013220] text-white rounded-lg text-sm font-semibold hover:bg-[#002214] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs font-cormorant"
            >
              <Download size={16} />
              <span className="whitespace-nowrap">Download PDF</span>
            </motion.button>
            <button
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto flex justify-center bg-gray-50 p-4 rounded-xl">
          <Invoice invoice={invoice} isSupplier={isSupplier} />
        </div>
      </div>
    </div>
  );
};

export default InvoicePreviewModal;