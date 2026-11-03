import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Minus, Plus, ShoppingBasket, ArrowRight } from "lucide-react";

interface BasketItem {
  id: string;
  product?: {
    id?: string;
    name?: string;
    pack?: string;
    unit?: string;
    price?: number;
    category?: string;
    favourite?: boolean;
    type?: string;
  };
  name?: string;
  pack?: string;
  unit?: string;
  price?: number;
  unitPrice?: number;
  quantity: number;
}

interface MobileBasketDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BasketItem[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onCompare: () => void;
  totalCount: number;
  totalPrice?: number;
  showPrice?: boolean;
}

export const MobileBasketDrawer: React.FC<MobileBasketDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onIncrease,
  onDecrease,
  onRemoveItem,
  onCompare,
  totalCount,
  totalPrice = 0,
  showPrice = false,
}) => {
  // Prevent background scrolling while drawer is open without jumping position
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  const validItems = (items || []).filter((item) => {
    if (!item || typeof item !== "object") return false;
    const name =
      item.product?.name ||
      (typeof item.product === "string" ? item.product : "") ||
      item.name;
    return Boolean(name) && Number(item.quantity) > 0;
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
            aria-hidden="true"
          />

          {/* Slide-up Bottom Sheet Panel */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{
              type: "spring",
              damping: 28,
              stiffness: 300,
            }}
            className="fixed inset-x-0 bottom-0 z-50 md:hidden max-h-[88vh] bg-white rounded-t-[32px] shadow-[0_-12px_40px_rgba(0,0,0,0.25)] flex flex-col font-cormorant border-t border-gray-100"
            role="dialog"
            aria-modal="true"
            aria-label="Your Basket"
          >
            {/* Grab Handle */}
            <div className="pt-3 pb-1 flex justify-center shrink-0">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </div>

            {/* Header */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100 shrink-0">
              <div>
                <h2 className="text-2xl font-bold text-[#013220] leading-none">
                  Your Basket
                </h2>
                <p className="text-sm text-gray-500 font-medium mt-1">
                  {totalCount} {totalCount === 1 ? "product" : "products"}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close basket"
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition cursor-pointer active:scale-95"
              >
                <X size={22} />
              </button>
            </div>

            {/* Scrollable Item List */}
            <div className="flex-1 overflow-y-auto px-6 divide-y divide-gray-100 min-h-0">
              {validItems.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="size-16 rounded-full bg-emerald-50 text-emerald-800 mx-auto flex items-center justify-center mb-4">
                    <ShoppingBasket size={32} />
                  </div>
                  <p className="text-lg font-semibold text-neutral-800">
                    Your basket is empty
                  </p>
                  <p className="text-sm text-neutral-500 mt-1 max-w-xs mx-auto">
                    Select products from the catalogue to start your order.
                  </p>
                </div>
              ) : (
                validItems.map((item, idx) => {
                  const name =
                    item.product?.name ||
                    (typeof item.product === "string" ? item.product : "") ||
                    item.name ||
                    "Produce Item";

                  const unit =
                    item.product?.unit ||
                    item.product?.pack ||
                    item.unit ||
                    item.pack ||
                    "Unit";

                  const pack = item.product?.pack || item.pack || "";

                  const price = Number(
                    item.product?.price || item.price || item.unitPrice || 0
                  );

                  const itemId = String(item.product?.id || item.id || idx);

                  return (
                    <div
                      key={itemId}
                      className="py-4 flex items-center justify-between gap-3"
                    >
                      {/* Product Name & Details */}
                      <div className="min-w-0 flex-1">
                        <h4 className="font-semibold text-base sm:text-lg text-neutral-900 leading-snug truncate">
                          {name}
                        </h4>
                        <div className="flex items-center gap-2 mt-0.5 text-xs text-neutral-500">
                          {pack && <span>{pack}</span>}
                          {pack && unit && <span>•</span>}
                          <span>{unit}</span>
                        </div>
                        {showPrice && price > 0 && (
                          <p className="text-xs font-semibold text-[#013220] mt-1">
                            £{(price * item.quantity).toFixed(2)}
                            {item.quantity > 1 && (
                              <span className="text-neutral-400 font-normal ml-1">
                                (£{price.toFixed(2)} each)
                              </span>
                            )}
                          </p>
                        )}
                      </div>

                      {/* Quantity Stepper & Remove */}
                      <div className="flex items-center gap-2.5 shrink-0">
                        {/* Remove Trash Button */}
                        <button
                          type="button"
                          onClick={() => onRemoveItem(itemId)}
                          title="Remove product"
                          aria-label={`Remove ${name} from basket`}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition active:scale-95 cursor-pointer"
                        >
                          <Trash2 size={17} />
                        </button>

                        {/* Quantity Controls */}
                        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl p-0.5">
                          <button
                            type="button"
                            onClick={() => onDecrease(itemId)}
                            aria-label={`Decrease ${name} quantity`}
                            className="size-7 rounded-lg bg-white shadow-xs border border-gray-200 flex items-center justify-center text-neutral-700 hover:bg-gray-100 active:scale-95 transition cursor-pointer"
                          >
                            <Minus size={13} />
                          </button>

                          <span className="min-w-7 text-center font-bold text-sm text-neutral-900 tabular-nums">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() => onIncrease(itemId)}
                            aria-label={`Increase ${name} quantity`}
                            className="size-7 rounded-lg bg-white shadow-xs border border-gray-200 flex items-center justify-center text-neutral-700 hover:bg-gray-100 active:scale-95 transition cursor-pointer"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer with Compare Suppliers button */}
            <div className="p-5 sm:p-6 border-t border-gray-100 bg-[#FBFBFA] space-y-3 shrink-0">
              {showPrice && totalPrice > 0 && (
                <div className="flex items-center justify-between text-neutral-900">
                  <span className="text-sm font-semibold text-neutral-600">
                    Order Total (inc. VAT)
                  </span>
                  <span className="text-lg font-bold text-[#013220]">
                    £{totalPrice.toFixed(2)}
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={onCompare}
                disabled={validItems.length === 0}
                className="w-full py-3.5 px-5 bg-[#013220] hover:bg-[#02432b] disabled:bg-gray-300 disabled:cursor-not-allowed active:scale-[0.99] text-white font-semibold text-base rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-[#013220]/25 transition cursor-pointer"
              >
                <span>Compare Suppliers</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileBasketDrawer;

