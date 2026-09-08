import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ChevronDown, ChevronUp, ArrowLeft, Trash2, Pencil, Info } from 'lucide-react';

export interface OrderItem {
  name: string;
  qty: number;
  unitPrice: number;
  total: number;
  unit?: string;
  image?: string;
}

export interface ReportedItemIssue {
  itemName: string;
  issueType: 'Missing Quantity' | 'Damaged Quantity' | 'Quality Issue' | 'Bad Quality';
  quantity: number;
  unit: string;
  unitPrice: number;
  estCredit: number;
  image?: string;
}

interface ReportIssueModalProps {
  isOpen: boolean;
  orderId: string;
  supplierName: string;
  orderDate?: string;
  totalPrice?: number;
  items?: OrderItem[];
  onClose: () => void;
  onSubmit?: (data: {
    orderId: string;
    supplierName: string;
    totalCredit: number;
    issues: ReportedItemIssue[];
  }) => void;
}

const PRODUCE_IMAGES: Record<string, string> = {
  Tomatoes: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=150&auto=format&fit=crop&q=80",
  "Cherry Tomatoes": "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=150&auto=format&fit=crop&q=80",
  Lettuce: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=150&auto=format&fit=crop&q=80",
  Carrots: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=150&auto=format&fit=crop&q=80",
  Potatoes: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=150&auto=format&fit=crop&q=80",
  Onions: "https://images.unsplash.com/photo-1508747703725-719777637510?w=150&auto=format&fit=crop&q=80",
  Cucumbers: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=150&auto=format&fit=crop&q=80",
  Garlic: "https://images.unsplash.com/photo-1615477047970-d9c4fb26391d?w=150&auto=format&fit=crop&q=80",
  Peppers: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=150&auto=format&fit=crop&q=80",
  Spinach: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=150&auto=format&fit=crop&q=80",
};

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=150&auto=format&fit=crop&q=80";

const ISSUE_TYPES: Array<'Missing Quantity' | 'Damaged Quantity' | 'Quality Issue' | 'Bad Quality'> = [
  'Missing Quantity',
  'Damaged Quantity',
  'Quality Issue',
  'Bad Quality',
];

export const ReportIssueModal: React.FC<ReportIssueModalProps> = ({
  isOpen,
  orderId,
  supplierName,
  orderDate = "07 Feb, 2025",
  totalPrice,
  items = [],
  onClose,
  onSubmit,
}) => {
  // Step state: 1 = Select & Configure Issues, 2 = Review & Confirm Request
  const [step, setStep] = useState<1 | 2>(1);
  const [showAllItems, setShowAllItems] = useState(false);

  // Selected item tracking
  const [selectedItemNames, setSelectedItemNames] = useState<string[]>([]);
  
  // Per-item issue configuration
  const [itemConfigs, setItemConfigs] = useState<
    Record<
      string,
      {
        issueType: 'Missing Quantity' | 'Damaged Quantity' | 'Quality Issue' | 'Bad Quality';
        quantity: string;
      }
    >
  >({});

  // Ensure default items if none provided
  const normalizedItems: OrderItem[] = useMemo(() => {
    if (items && items.length > 0) {
      return items.map((item) => ({
        ...item,
        unit: item.unit || (item.name.toLowerCase().includes('tomato') ? 'KG' : 'PCS'),
        image: item.image || PRODUCE_IMAGES[item.name] || DEFAULT_IMAGE,
      }));
    }
    return [
      { name: 'Tomatoes', qty: 10, unitPrice: 2.50, total: 25.00, unit: 'KG', image: PRODUCE_IMAGES['Tomatoes'] },
      { name: 'Lettuce', qty: 5, unitPrice: 1.20, total: 6.00, unit: 'PCS', image: PRODUCE_IMAGES['Lettuce'] },
      { name: 'Carrots', qty: 10, unitPrice: 2.50, total: 25.00, unit: 'PCS', image: PRODUCE_IMAGES['Carrots'] },
      { name: 'Potatoes', qty: 8, unitPrice: 1.00, total: 8.00, unit: 'KG', image: PRODUCE_IMAGES['Potatoes'] },
    ];
  }, [items]);

  const calculatedTotalOrderValue = useMemo(() => {
    if (typeof totalPrice === 'number' && totalPrice > 0) return totalPrice;
    return normalizedItems.reduce((acc, curr) => acc + curr.total, 0);
  }, [totalPrice, normalizedItems]);

  // Initial populate / reset when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setStep(1);
      setShowAllItems(false);
      // Preselect first 2 items to match default flow or initialize empty
      if (selectedItemNames.length === 0 && normalizedItems.length >= 2) {
        const initialSelected = [normalizedItems[0].name, normalizedItems[1].name];
        setSelectedItemNames(initialSelected);
        setItemConfigs({
          [normalizedItems[0].name]: {
            issueType: 'Missing Quantity',
            quantity: '4.3',
          },
          [normalizedItems[1].name]: {
            issueType: 'Damaged Quantity',
            quantity: '2',
          },
        });
      }
    }
  }, [isOpen]);

  const toggleSelectItem = (name: string) => {
    if (selectedItemNames.includes(name)) {
      setSelectedItemNames((prev) => prev.filter((n) => n !== name));
    } else {
      setSelectedItemNames((prev) => [...prev, name]);
      if (!itemConfigs[name]) {
        const itemObj = normalizedItems.find((i) => i.name === name);
        setItemConfigs((prev) => ({
          ...prev,
          [name]: {
            issueType: 'Missing Quantity',
            quantity: itemObj ? String(Math.min(itemObj.qty, 1)) : '1',
          },
        }));
      }
    }
  };

  const toggleSelectAll = () => {
    if (selectedItemNames.length === normalizedItems.length) {
      setSelectedItemNames([]);
    } else {
      const allNames = normalizedItems.map((i) => i.name);
      setSelectedItemNames(allNames);
      const newConfigs = { ...itemConfigs };
      normalizedItems.forEach((item) => {
        if (!newConfigs[item.name]) {
          newConfigs[item.name] = {
            issueType: 'Missing Quantity',
            quantity: String(Math.min(item.qty, 1)),
          };
        }
      });
      setItemConfigs(newConfigs);
    }
  };

  const updateItemIssueType = (
    name: string,
    issueType: 'Missing Quantity' | 'Damaged Quantity' | 'Quality Issue' | 'Bad Quality'
  ) => {
    setItemConfigs((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        issueType,
      },
    }));
  };

  const updateItemQuantity = (name: string, quantity: string) => {
    setItemConfigs((prev) => ({
      ...prev,
      [name]: {
        ...prev[name],
        quantity,
      },
    }));
  };

  const removeItemIssue = (name: string) => {
    setSelectedItemNames((prev) => prev.filter((n) => n !== name));
  };

  // Compute reported issues list with calculated credits
  const reportedIssues: ReportedItemIssue[] = useMemo(() => {
    return selectedItemNames
      .map((name) => {
        const item = normalizedItems.find((i) => i.name === name);
        if (!item) return null;
        const config = itemConfigs[name] || {
          issueType: 'Missing Quantity',
          quantity: '1',
        };
        const numericQty = parseFloat(config.quantity) || 0;
        const estCredit = Number((numericQty * item.unitPrice).toFixed(2));
        return {
          itemName: item.name,
          issueType: config.issueType,
          quantity: numericQty,
          unit: item.unit || 'PCS',
          unitPrice: item.unitPrice,
          estCredit,
          image: item.image,
        };
      })
      .filter(Boolean) as ReportedItemIssue[];
  }, [selectedItemNames, itemConfigs, normalizedItems]);

  const totalEstimatedCredit = useMemo(() => {
    return reportedIssues.reduce((acc, curr) => acc + curr.estCredit, 0);
  }, [reportedIssues]);

  const handleContinue = () => {
    if (selectedItemNames.length === 0) {
      alert("Please select at least one item with an issue.");
      return;
    }
    setStep(2);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({
        orderId,
        supplierName,
        totalCredit: totalEstimatedCredit,
        issues: reportedIssues,
      });
    } else {
      alert(`Credit Request submitted for Order ${orderId}. Total estimated credit: £${totalEstimatedCredit.toFixed(2)}`);
      onClose();
    }
  };

  const visibleItems = showAllItems ? normalizedItems : normalizedItems.slice(0, 4);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-2 sm:p-4 md:p-6 overflow-y-auto font-cormorant">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 15 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="bg-white rounded-2xl sm:rounded-3xl max-w-5xl w-full shadow-2xl border border-[#ECECEC] text-left relative overflow-hidden my-auto flex flex-col max-h-[92vh]"
          >
            {/* Modal Top Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#ECECEC]">
              <h2 className="text-2xl sm:text-[28px] font-bold text-[#013220] tracking-tight">
                Report Issue
              </h2>
              <button
                onClick={onClose}
                type="button"
                className="text-gray-400 hover:text-[#013220] transition p-1.5 rounded-full hover:bg-[#F6F7F4] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Modal Content */}
            <div className="p-4 sm:p-6 md:p-8 overflow-y-auto space-y-6 flex-1">
              {step === 1 ? (
                /* ── STEP 1: Select & Configure Issues ── */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Column: Select Items */}
                  <div className="lg:col-span-5 flex flex-col gap-4">
                    <div className="bg-[#FAFAFA] border border-[#ECECEC] rounded-2xl p-4 sm:p-5 flex flex-col gap-3">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-[#013220] tracking-tight">
                          Select items that have issues
                        </h3>
                        <p className="text-xs sm:text-sm text-[#64748B] font-medium mt-0.5">
                          Choose one or more items from this order.
                        </p>
                      </div>

                      {/* Select All Checkbox */}
                      <label className="flex items-center gap-2.5 pt-2 cursor-pointer select-none text-xs sm:text-sm font-medium text-[#334155]">
                        <input
                          type="checkbox"
                          checked={
                            normalizedItems.length > 0 &&
                            selectedItemNames.length === normalizedItems.length
                          }
                          onChange={toggleSelectAll}
                          className="w-4 h-4 rounded border-[#CBD5E1] text-[#013220] focus:ring-[#013220] cursor-pointer"
                        />
                        <span>Select all items</span>
                      </label>

                      {/* Items List */}
                      <div className="flex flex-col gap-2.5 pt-1">
                        {visibleItems.map((item) => {
                          const isSelected = selectedItemNames.includes(item.name);
                          return (
                            <div
                              key={item.name}
                              onClick={() => toggleSelectItem(item.name)}
                              className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                                isSelected
                                  ? "bg-[#F0FDF4] border-[#86EFAC] shadow-xs"
                                  : "bg-white border-[#E2E8F0] hover:border-[#CBD5E1]"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <input
                                  type="checkbox"
                                  checked={isSelected}
                                  onChange={() => {}} // Controlled via parent row click
                                  className="w-4 h-4 rounded border-[#CBD5E1] text-[#013220] focus:ring-[#013220] pointer-events-none"
                                />
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-10 h-10 rounded-lg object-cover border border-[#E2E8F0] shrink-0"
                                />
                                <div className="flex flex-col">
                                  <span className="font-bold text-[#013220] text-sm sm:text-base">
                                    {item.name}
                                  </span>
                                  <span className="text-xs text-[#64748B] font-medium">
                                    Qty: {item.qty} {item.unit} • £{item.unitPrice.toFixed(2)} / {item.unit}
                                  </span>
                                </div>
                              </div>
                              <span className="font-bold text-[#013220] text-sm sm:text-base shrink-0">
                                £{item.total.toFixed(2)}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Expand / Collapse Button */}
                      {normalizedItems.length > 4 && (
                        <button
                          type="button"
                          onClick={() => setShowAllItems(!showAllItems)}
                          className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#013220] hover:text-[#002214] pt-2 cursor-pointer transition"
                        >
                          <span>
                            {showAllItems
                              ? "Show fewer items"
                              : `Show all items (${normalizedItems.length})`}
                          </span>
                          {showAllItems ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Configuration per Selected Item */}
                  <div className="lg:col-span-7 flex flex-col gap-4">
                    {/* Information Banner */}
                    <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl p-4 sm:p-5 flex flex-col gap-2.5">
                      <h4 className="text-sm sm:text-base font-bold text-[#1E40AF] flex items-center gap-1.5">
                        <Info className="w-4 h-4" />
                        <span>What can I claim credit for?</span>
                      </h4>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#1E3A8A] font-semibold">
                        <span>• Missing items</span>
                        <span>• Damaged or spoiled products</span>
                        <span>• Quality issues</span>
                      </div>
                      <p className="text-xs text-[#3B82F6] leading-relaxed">
                        Credit requests are reviewed by the supplier. If approved, a credit note will be issued. If there&apos;s a dispute, we&apos;ll help resolve it via email.
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[#475569] font-medium">
                      Select items with issues and provide details about what happened.
                    </p>

                    {/* Selected Item Issue Cards */}
                    {selectedItemNames.length === 0 ? (
                      <div className="bg-white border border-dashed border-[#CBD5E1] rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-2">
                        <span className="text-sm font-semibold text-[#64748B]">
                          No items selected
                        </span>
                        <p className="text-xs text-[#94A3B8]">
                          Check the box next to any item in the left list to configure its issue details.
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4">
                        {selectedItemNames.map((name) => {
                          const item = normalizedItems.find((i) => i.name === name);
                          if (!item) return null;
                          const currentConfig = itemConfigs[name] || {
                            issueType: 'Missing Quantity',
                            quantity: '1',
                          };
                          const numQty = parseFloat(currentConfig.quantity) || 0;
                          const calculatedCredit = (numQty * item.unitPrice).toFixed(2);

                          return (
                            <div
                              key={name}
                              className="bg-white border border-[#DEE4DF] rounded-2xl p-4 sm:p-5 flex flex-col gap-4 shadow-xs"
                            >
                              {/* Header */}
                              <div className="flex items-center justify-between">
                                <div className="flex flex-col">
                                  <h4 className="text-base sm:text-lg font-bold text-[#013220]">
                                    {item.name}
                                  </h4>
                                  <span className="text-xs text-[#64748B] font-medium">
                                    Qty: {item.qty} × £{item.unitPrice.toFixed(2)} = £{item.total.toFixed(2)}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeItemIssue(item.name)}
                                  className="text-gray-400 hover:text-red-500 transition p-1 cursor-pointer"
                                  title="Remove item"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              {/* Radio group for Issue Type */}
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {ISSUE_TYPES.map((type) => {
                                  const isChecked = currentConfig.issueType === type;
                                  return (
                                    <label
                                      key={type}
                                      className={`flex items-center gap-2 p-2 rounded-xl border text-xs font-semibold cursor-pointer transition select-none ${
                                        isChecked
                                          ? "bg-[#013220]/5 border-[#013220] text-[#013220]"
                                          : "bg-white border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]"
                                      }`}
                                    >
                                      <input
                                        type="radio"
                                        name={`issueType-${item.name}`}
                                        checked={isChecked}
                                        onChange={() => updateItemIssueType(item.name, type)}
                                        className="w-3.5 h-3.5 text-[#013220] focus:ring-[#013220] cursor-pointer"
                                      />
                                      <span className="truncate">{type}</span>
                                    </label>
                                  );
                                })}
                              </div>

                              {/* Quantity Input Field */}
                              <div className="flex flex-col gap-1">
                                <label className="text-xs sm:text-sm font-semibold text-[#013220]">
                                  {currentConfig.issueType}
                                </label>
                                <div className="relative flex items-center">
                                  <input
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    max={item.qty}
                                    value={currentConfig.quantity}
                                    onChange={(e) => updateItemQuantity(item.name, e.target.value)}
                                    placeholder="Enter affected quantity"
                                    className="w-full rounded-xl border border-[#DEE4DF] bg-white px-3.5 py-2.5 text-sm sm:text-base font-semibold text-[#013220] outline-none focus:border-[#013220] focus:ring-1 focus:ring-[#013220] transition pr-14"
                                  />
                                  <span className="absolute right-4 text-xs sm:text-sm font-bold text-[#64748B] pointer-events-none uppercase">
                                    {item.unit}
                                  </span>
                                </div>
                              </div>

                              {/* Credit Calculation Box */}
                              <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-3 sm:p-3.5 flex items-center justify-between gap-3">
                                <div className="flex flex-col">
                                  <span className="text-xs font-semibold text-[#166534]">
                                    Credit Calculation
                                  </span>
                                  <span className="text-xs sm:text-sm text-[#15803D] font-medium">
                                    {currentConfig.quantity || "0"} {item.unit} × £{item.unitPrice.toFixed(2)}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#166534]">
                                  <CheckCircle2 className="w-4 h-4 text-[#16a34a] shrink-0" />
                                  <span>Estimated Credit: £{calculatedCredit}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* ── STEP 2: Review & Submit Credit Request ── */
                <div className="flex flex-col gap-6">
                  {/* Top Subheader Banner */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-[#ECECEC]">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#013220] tracking-tight">
                        Request Credit
                      </h3>
                      <p className="text-xs sm:text-sm text-[#64748B] font-medium mt-0.5">
                        Review all issue details and total credit before submitting your request.
                      </p>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-0.5">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#013220] text-[#013220] text-xs sm:text-sm font-bold hover:bg-[#F0FDF4] transition cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Edit Items</span>
                      </button>
                      <span className="text-[11px] text-[#64748B]">
                        Go back to edit selected items or issue details.
                      </span>
                    </div>
                  </div>

                  {/* 2-Column Review Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Left Column: Table of Reported Items */}
                    <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-xs">
                      <div className="overflow-x-auto">
                        <table className="table-fixed w-full min-w-125 text-left border-collapse">
                          <colgroup>
                            <col className="w-[36%]" />
                            <col className="w-[20%]" />
                            <col className="w-[16%]" />
                            <col className="w-[16%]" />
                            <col className="w-[12%]" />
                          </colgroup>
                          <thead>
                            <tr className="border-b border-[#E2E8F0] bg-[#FAFAFA] text-xs font-bold text-[#475569] uppercase tracking-wider">
                              <th className="py-3 px-4 whitespace-nowrap">Item</th>
                              <th className="py-3 px-4 whitespace-nowrap">Issue Type</th>
                              <th className="py-3 px-4 whitespace-nowrap">Quantity</th>
                              <th className="py-3 px-4 whitespace-nowrap">Est. Credit</th>
                              <th className="py-3 px-4 text-right whitespace-nowrap">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E2E8F0] text-xs sm:text-sm">
                            {reportedIssues.map((issue) => (
                              <tr key={issue.itemName} className="hover:bg-[#F8FAFC] transition">
                                <td className="py-3 px-4">
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <img
                                      src={issue.image}
                                      alt={issue.itemName}
                                      className="w-8 h-8 rounded-md object-cover border border-[#E2E8F0] shrink-0"
                                    />
                                    <span className="font-bold text-[#013220] truncate" title={issue.itemName}>
                                      {issue.itemName}
                                    </span>
                                  </div>
                                </td>
                                <td className="py-3 px-4 text-[#475569] font-medium whitespace-nowrap">
                                  {issue.issueType}
                                </td>
                                <td className="py-3 px-4 font-semibold text-[#334155] whitespace-nowrap">
                                  {issue.quantity} {issue.unit}
                                </td>
                                <td className="py-3 px-4 font-bold text-[#166534] whitespace-nowrap">
                                  £{issue.estCredit.toFixed(2)}
                                </td>
                                <td className="py-3 px-4 text-right whitespace-nowrap">
                                  <div className="flex items-center justify-end gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setStep(1)}
                                      className="text-gray-400 hover:text-[#013220] transition p-1 cursor-pointer"
                                      title="Edit"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => removeItemIssue(issue.itemName)}
                                      className="text-gray-400 hover:text-red-500 transition p-1 cursor-pointer"
                                      title="Delete"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Total Estimated Credit Banner in Table */}
                      <div className="border-t border-[#E2E8F0] bg-[#F9FAFB] p-4 flex items-center justify-between">
                        <span className="text-sm sm:text-base font-bold text-[#013220]">
                          Total Estimated Credit
                        </span>
                        <span className="text-lg sm:text-xl font-bold text-[#166534]">
                          £{totalEstimatedCredit.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Right Column: Order Summary Card */}
                    <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-5 flex flex-col gap-4 shadow-xs">
                      <h4 className="text-base sm:text-lg font-bold text-[#013220] tracking-tight">
                        Order Summary
                      </h4>

                      <div className="flex flex-col gap-2 text-xs sm:text-sm text-[#64748B]">
                        <div className="flex items-center justify-between">
                          <span>Order ID</span>
                          <span className="font-bold text-[#013220]">{orderId}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Supplier</span>
                          <span className="font-bold text-[#013220]">{supplierName}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Order Date</span>
                          <span className="font-bold text-[#013220]">{orderDate}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Total Order Value</span>
                          <span className="font-bold text-[#013220]">
                            £{calculatedTotalOrderValue.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      <hr className="border-gray-200" />

                      {/* Items with issues list */}
                      <div className="flex flex-col gap-2">
                        <span className="text-xs sm:text-sm font-bold text-[#013220]">
                          Items with issues
                        </span>
                        <div className="flex flex-col gap-2">
                          {reportedIssues.map((issue) => {
                            const badgeType = issue.issueType.includes('Missing')
                              ? 'Missing'
                              : 'Damaged';
                            return (
                              <div
                                key={issue.itemName}
                                className="flex items-center justify-between text-xs sm:text-sm"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-[#334155]">
                                    {issue.itemName}
                                  </span>
                                  <span className="bg-[#DCFCE7] text-[#166534] border border-[#BBF7D0] text-[11px] font-semibold px-2 py-0.5 rounded-full">
                                    {badgeType}
                                  </span>
                                </div>
                                <span className="font-bold text-[#013220]">
                                  £{issue.estCredit.toFixed(2)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <hr className="border-gray-200" />

                      {/* Total Estimated Credit */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#013220]">
                          Total Estimated Credit
                        </span>
                        <span className="text-xl sm:text-2xl font-bold text-[#166534]">
                          £{totalEstimatedCredit.toFixed(2)}
                        </span>
                      </div>

                      {/* Callout Notice */}
                      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 text-[11px] sm:text-xs text-[#64748B] leading-relaxed">
                        This is an estimate. Final credit amount will be confirmed by the supplier.
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Footer Actions */}
            <div className="flex items-center justify-end gap-3 px-6 sm:px-8 py-4 border-t border-[#ECECEC] bg-[#FAFAFA]">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl border border-[#013220] text-[#013220] text-sm font-bold hover:bg-[#F0FDF4] transition cursor-pointer"
              >
                Cancel
              </button>

              {step === 1 ? (
                <button
                  type="button"
                  onClick={handleContinue}
                  className="px-7 py-2.5 rounded-xl bg-[#013220] hover:bg-[#002214] text-white text-sm font-bold shadow-sm transition cursor-pointer"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinalSubmit}
                  className="px-7 py-2.5 rounded-xl bg-[#013220] hover:bg-[#002214] text-white text-sm font-bold shadow-sm transition cursor-pointer"
                >
                  Request Credit
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ReportIssueModal;
