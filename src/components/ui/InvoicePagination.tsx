import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export const InvoicePagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onChange,
}) => {
  const getPages = (): (number | "...")[] => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }
    if (currentPage >= totalPages - 3) {
      return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  };

  const btnSpring: Transition = { type: "spring", stiffness: 500, damping: 20 };

  return (
    <nav className="flex items-center justify-center gap-1.5 sm:gap-2" aria-label="Invoice pagination">
      {/* Prev */}
      <motion.button
        whileHover={{ scale: currentPage > 1 ? 1.08 : 1 }}
        whileTap={{ scale: currentPage > 1 ? 0.94 : 1 }}
        transition={btnSpring}
        onClick={() => onChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className={cn(
          "w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border transition-all duration-200",
          currentPage === 1
            ? "border-[#E5E7EB] bg-white text-[#9CA3AF] opacity-50 cursor-not-allowed"
            : "border-[#E5E7EB] bg-white text-[#363B54] hover:border-[#013220] hover:bg-[#F0F7F4] cursor-pointer"
        )}
      >
        <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </motion.button>

      {/* Page Numbers */}
      {getPages().map((p, idx) =>
        p === "..." ? (
          <span
            key={`ellipsis-${idx}`}
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center font-cormorant text-sm text-[#9CA3AF]"
          >
            ...
          </span>
        ) : (
          <motion.button
            key={p}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={btnSpring}
            onClick={() => onChange(Number(p))}
            aria-current={p === currentPage ? "page" : undefined}
            className={cn(
              "w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-cormorant text-sm font-medium border transition-all duration-200 cursor-pointer select-none",
              p === currentPage
                ? "bg-[#013220] border-[#013220] text-white shadow-sm"
                : "border-[#E5E7EB] bg-white text-[#363B54] hover:border-[#013220] hover:bg-[#F0F7F4]"
            )}
          >
            {p}
          </motion.button>
        )
      )}

      {/* Next */}
      <motion.button
        whileHover={{ scale: currentPage < totalPages ? 1.08 : 1 }}
        whileTap={{ scale: currentPage < totalPages ? 0.94 : 1 }}
        transition={btnSpring}
        onClick={() => onChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className={cn(
          "w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border transition-all duration-200",
          currentPage === totalPages
            ? "border-[#E5E7EB] bg-white text-[#9CA3AF] opacity-50 cursor-not-allowed"
            : "border-[#E5E7EB] bg-white text-[#363B54] hover:border-[#013220] hover:bg-[#F0F7F4] cursor-pointer"
        )}
      >
        <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </motion.button>
    </nav>
  );
};

export default InvoicePagination;
