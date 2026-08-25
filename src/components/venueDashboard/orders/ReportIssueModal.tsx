import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, X, Check, FileText, Send, DollarSign, Upload, Image as ImageIcon } from 'lucide-react';

interface ReportIssueModalProps {
  isOpen: boolean;
  orderId: string;
  supplierName: string;
  items?: Array<{ name: string; qty: number; unitPrice: number; total: number }>;
  onClose: () => void;
  onSubmit: (issueType: string, actionRequested: string, affectedItems: string[], description: string, files?: File[]) => void;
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

export const ReportIssueModal: React.FC<ReportIssueModalProps> = ({
  isOpen,
  orderId,
  supplierName,
  items = [],
  onClose,
  onSubmit,
}) => {
  const [issueType, setIssueType] = useState(ISSUE_TYPES[0]);
  const [actionRequested, setActionRequested] = useState(ACTION_REQUESTED[0]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [description, setDescription] = useState("");
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);

  const toggleItem = (itemName: string) => {
    setSelectedItems(prev =>
      prev.includes(itemName) ? prev.filter(i => i !== itemName) : [...prev, itemName]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setAttachedFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(issueType, actionRequested, selectedItems, description, attachedFiles);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 font-cormorant overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-[#ECECEC] text-left relative overflow-hidden my-6 font-cormorant"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              type="button"
              className="absolute top-5 right-5 text-gray-400 hover:text-[#013220] transition p-1.5 rounded-full hover:bg-[#F6F7F4] cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-start gap-3.5 mb-6 pr-6">
              <div className="w-12 h-12 rounded-2xl bg-[#F0F5F2] border border-[#D1E2D7] flex items-center justify-center text-[#013220] shrink-0">
                <AlertCircle className="w-6 h-6 text-[#013220]" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#013220] font-cormorant tracking-tight">
                  Report Issue with Order
                </h3>
                <p className="text-sm text-[#475569] font-medium font-cormorant">
                  Order <span className="font-semibold text-[#013220]">{orderId}</span> • <span className="font-semibold text-[#013220]">{supplierName}</span>
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Issue Type Selector */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-[#013220] font-cormorant">
                  What issue did you experience?
                </label>
                <div className="relative">
                  <select
                    value={issueType}
                    onChange={(e) => setIssueType(e.target.value)}
                    className="w-full rounded-xl border border-[#DEE4DF] bg-white p-3 text-sm text-[#013220] font-semibold outline-none focus:border-[#013220] focus:ring-1 focus:ring-[#013220] font-cormorant transition cursor-pointer appearance-none pr-10"
                  >
                    {ISSUE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#013220]">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Affected Items Checklist */}
              {items.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-[#013220] font-cormorant">
                    Select Affected Items (Optional)
                  </label>
                  <div className="max-h-36 overflow-y-auto border border-[#DEE4DF] rounded-xl p-2.5 flex flex-col gap-1.5 bg-[#F6F7F4] scrollbar-thin">
                    {items.map((item) => {
                      const isChecked = selectedItems.includes(item.name);
                      return (
                        <div
                          key={item.name}
                          onClick={() => toggleItem(item.name)}
                          className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition text-xs font-medium font-cormorant ${
                            isChecked
                              ? "bg-[#013220]/10 border border-[#013220]/30 text-[#013220]"
                              : "hover:bg-white text-[#334155] border border-transparent"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${isChecked ? "bg-[#013220] border-[#013220] text-white" : "border-[#CBD5E1] bg-white"}`}>
                              {isChecked && <Check className="w-3 h-3" />}
                            </div>
                            <span>{item.name} ({item.qty} pcs)</span>
                          </div>
                          <span className="font-semibold text-[#013220]">£{item.total.toFixed(2)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Action Requested */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-[#013220] font-cormorant flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-[#013220]" />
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
                        className={`p-2.5 rounded-xl text-xs font-semibold font-cormorant transition border text-center cursor-pointer ${
                          isSelected
                            ? "bg-[#013220] text-white border-[#013220] shadow-xs"
                            : "bg-white text-[#475569] border-[#DEE4DF] hover:border-[#013220]/40 hover:bg-[#F6F7F4]"
                        }`}
                      >
                        {action}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detailed Description */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-[#013220] font-cormorant flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#013220]" />
                  <span>Issue Description & Details</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue in detail (e.g. 2 boxes of tomatoes arrived bruised, missing 1 box of lettuce)..."
                  rows={3}
                  required
                  className="w-full rounded-xl border border-[#DEE4DF] bg-white p-3 text-sm text-[#0F172A] placeholder-[#9CA3AF] outline-none focus:border-[#013220] focus:ring-1 focus:ring-[#013220] font-cormorant transition resize-none"
                />
              </div>

              {/* Optional Photo Attachment */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-[#013220] font-cormorant flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-[#013220]" />
                  <span>Attach Photos (Optional)</span>
                </label>
                <label className="border border-dashed border-[#DEE4DF] hover:border-[#013220]/50 bg-[#F6F7F4] hover:bg-[#F0F5F2] rounded-xl p-3 flex items-center justify-center gap-2 cursor-pointer transition text-xs text-[#013220] font-medium font-cormorant">
                  <Upload className="w-4 h-4 text-[#013220]" />
                  <span>
                    {attachedFiles.length > 0
                      ? `${attachedFiles.length} file(s) selected`
                      : "Upload photos of damaged produce or delivery slip"}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl border border-[#DEE4DF] text-[#013220] text-sm font-semibold hover:bg-[#F6F7F4] transition cursor-pointer font-cormorant"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#013220] hover:bg-[#002214] text-white text-sm font-semibold shadow-sm transition cursor-pointer flex items-center gap-2 font-cormorant"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Issue</span>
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
