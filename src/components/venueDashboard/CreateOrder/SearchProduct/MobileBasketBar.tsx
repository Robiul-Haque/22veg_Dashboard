import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBasket, ArrowRight } from "lucide-react";

interface MobileBasketBarProps {
  totalCount: number;
  totalPrice?: number;
  onOpenBasket: () => void;
  showPrice?: boolean;
}

export const MobileBasketBar: React.FC<MobileBasketBarProps> = ({
  totalCount,
  totalPrice = 0,
  onOpenBasket,
  showPrice = false,
}) => {
  return (
    <AnimatePresence>
      {totalCount > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 350, damping: 25 }}
          className="fixed bottom-4 left-4 right-4 z-40 md:hidden select-none"
        >
          <div
            onClick={onOpenBasket}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenBasket();
              }
            }}
            className="bg-[#013220] hover:bg-[#023d27] text-white rounded-2xl px-5 py-3.5 shadow-[0_12px_36px_rgba(1,50,32,0.45)] border border-emerald-800/40 flex items-center justify-between gap-3 cursor-pointer active:scale-[0.98] transition-transform"
          >
            {/* Left: Basket Icon & Count */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="size-10 rounded-xl bg-white/10 flex items-center justify-center text-emerald-300 shrink-0">
                <ShoppingBasket size={20} />
              </div>

              <div className="min-w-0">
                <p className="font-cormorant text-base sm:text-lg font-bold text-white truncate leading-none">
                  {totalCount} {totalCount === 1 ? "product" : "products"}
                </p>
                {showPrice && totalPrice > 0 && (
                  <p className="font-cormorant text-xs text-white/70 truncate mt-0.5">
                    Est. £{totalPrice.toFixed(2)}
                  </p>
                )}
              </div>
            </div>

            {/* Right: View Basket Button */}
            <div className="flex items-center gap-1.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 px-3.5 py-2 rounded-xl shrink-0 transition">
              <span>View basket</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileBasketBar;

