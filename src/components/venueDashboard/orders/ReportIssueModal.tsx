import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, Check, FileText, Send, DollarSign } from 'lucide-react';

interface ReportIssueModalProps {
  isOpen: boolean;
  orderId: string;
  supplierName: string;
  items?: Array<{ name: string; qty: number; unitPrice: number; total: number }>;
  onClose: () => void;
  onSubmit: (issueType: string, actionRequested: string, affectedItems: string[], description: string) => void;
}

const ISSUE_TYPES = [
  "Damaged Produce / Quality Issue",
  "Missing Items from Order",
  "Incorrect Items Delivered",
  "Late Delivery",
  "Billing / Price Discrepancy",
  "Other",
];

const ACTION_REQUESTED = [
  "Request Credit Note",
  "Request Replacement",
  "Refund / Account Credit",
];

export const ReportIssueModal: React.FC<ReportIssueModalProps> = ({ isOpen, orderId, supplierName, items = [], onClose, onSubmit,
}) => {
  const [issueType, setIssueType] = useState(ISSUE_TYPES[0]);
  const [actionRequested, setActionRequested] = useState(ACTION_REQUESTED[0]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [description, setDescription] = useState("");

  const toggleItem = (itemName: string) => {
    setSelectedItems(prev =>
      prev.includes(itemName) ? prev.filter(i => i !== itemName) : [...prev, itemName]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(issueType, actionRequested, selectedItems, description);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 font-cormorant overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-[#ECECEC] text-left relative overflow-hidden my-6"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 transition p-1.5 rounded-full hover:bg-gray-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-start gap-3.5 mb-6 pr-6">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] font-cormorant">
                  Report Issue with Order
                </h3>
                <p className="text-sm text-[#64748B] font-medium">
                  Order <span className="font-semibold text-[#0A0A0A]">{orderId}</span> — <span className="font-semibold text-[#013220]">{supplierName}</span>
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Issue Type Selector */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#374151]">
                  What issue did you experience?
                </label>
                <select
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                  className="w-full rounded-xl border border-[#E5E7EB] bg-white p-3 text-sm text-[#0A0A0A] outline-none focus:border-[#013220] focus:ring-1 focus:ring-[#013220] font-cormorant transition cursor-pointer"
                >
                  {ISSUE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Affected Items Checklist */}
              {items.length > 0 && (
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#374151]">
                    Select Affected Items (Optional)
                  </label>
                  <div className="max-h-36 overflow-y-auto border border-[#E5E7EB] rounded-xl p-2.5 flex flex-col gap-1.5 bg-[#F9FAFB]">
                    {items.map((item) => {
                      const isChecked = selectedItems.includes(item.name);
                      return (
                        <div
                          key={item.name}
                          onClick={() => toggleItem(item.name)}
                          className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition text-xs font-medium ${isChecked ? "bg-[#013220]/10 border border-[#013220]/30 text-[#013220]" : "hover:bg-white text-[#374151]"
                            }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded border flex items-center justify-center ${isChecked ? "bg-[#013220] border-[#013220] text-white" : "border-gray-300"}`}>
                              {isChecked && <Check className="w-3 h-3" />}
                            </div>
                            <span>{item.name} ({item.qty} pcs)</span>
                          </div>
                          <span className="font-semibold">£{item.total.toFixed(2)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Action Requested */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#374151] flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-[#64748B]" />
                  <span>Action Requested</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {ACTION_REQUESTED.map((action) => {
                    const isSelected = actionRequested === action;
                    return (
                      <button
                        key={action}
                        type="button"
                        onClick={() => setActionRequested(action)}
                        className={`p-2.5 rounded-xl text-xs font-semibold transition border text-center cursor-pointer ${isSelected
                            ? "bg-[#013220] text-white border-[#013220] shadow-2xs"
                            : "bg-white text-[#4B5563] border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                          }`}
                      >
                        {action}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detailed Description */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#374151] flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#64748B]" />
                  <span>Issue Description & Details</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue in detail (e.g. 2 boxes of tomatoes arrived bruised, missing 1 box of lettuce)..."
                  rows={3}
                  required
                  className="w-full rounded-xl border border-[#E5E7EB] bg-white p-3 text-sm text-[#0A0A0A] placeholder-[#9CA3AF] outline-none focus:border-[#013220] focus:ring-1 focus:ring-[#013220] font-cormorant transition"
                />
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold shadow-sm transition cursor-pointer flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Issue & Request Credit</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ReportIssueModal;
