import { memo, useMemo } from "react";
import { AlertCircle, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../../lib/cn";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
  /** Disables all controls and shows a lightweight spinner (future API loading). */
  loading?: boolean;
  /** Disables all controls and shows an error indicator (future API failure). */
  error?: boolean;
  /** Extra classes for the nav element (e.g. vertical spacing). */
  className?: string;
  /** Accessible label for the nav landmark. */
  ariaLabel?: string;
}

const MAX_VISIBLE_PAGES = 5;

const btnSpring = { type: "spring", stiffness: 500, damping: 20 } as const;

/**
 * Builds the page list with a maximum of five visible page buttons:
 * always includes the first and last page, plus a window around the
 * current page, with ellipsis markers for skipped ranges.
 */
const getPageItems = (currentPage: number, totalPages: number): Array<number | "..."> => {
  if (totalPages <= MAX_VISIBLE_PAGES) return Array.from({ length: totalPages }, (_, i) => i + 1);

  const items = new Set<number>([1, totalPages]);
  for (let p = currentPage - 1; p <= currentPage + 1; p++) if (p > 1 && p < totalPages) items.add(p);

  const sorted = [...items].sort((a, b) => a - b);
  const result: Array<number | "..."> = [];
  let prev = 0;
  for (const p of sorted) {
    if (p - prev > 1) result.push("...");
    result.push(p);
    prev = p;
  }
  return result;
};

const Pagination = ({ currentPage, totalPages, onChange, loading = false, error = false, className, ariaLabel = "Pagination", }: PaginationProps) => {
  const safeTotal = Math.max(1, totalPages);
  const safePage = Math.min(Math.max(1, currentPage), safeTotal);

  const pageItems = useMemo(() => getPageItems(safePage, safeTotal), [safePage, safeTotal]);

  if (safeTotal <= 1 && !error) return null;

  const goTo = (page: number) => {
    if (loading || error) return;
    if (page >= 1 && page <= safeTotal && page !== safePage) onChange(page);
  };

  return (
    <nav
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      className={cn("flex items-center justify-center gap-1.5 sm:gap-2 select-none", className)}
    >
      {/* Previous */}
      <motion.button
        type="button"
        aria-label="Previous page"
        disabled={loading || error || safePage === 1}
        whileHover={safePage > 1 && !loading && !error ? { scale: 1.08 } : undefined}
        whileTap={safePage > 1 && !loading && !error ? { scale: 0.92 } : undefined}
        transition={btnSpring}
        onClick={() => goTo(safePage - 1)}
        className={cn(
          "flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition-colors duration-200",
          safePage === 1 || loading || error
            ? "cursor-not-allowed border-[#E5E7EB] bg-white text-[#9CA3AF] opacity-50"
            : "cursor-pointer border-gray-200 bg-white text-[#363B54] hover:border-[#013220] hover:bg-[#E8F5EE] hover:text-[#013220]"
        )}
      >
        <ChevronLeft className="h-4 w-4" />
      </motion.button>

      {/* Page numbers / loading / error state */}
      {loading ? (
        <div
          role="status"
          aria-label="Loading pages"
          className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center"
        >
          <Loader2 className="h-4 w-4 animate-spin text-[#013220]" />
        </div>
      ) : error ? (
        <div
          role="alert"
          aria-label="Error loading pages"
          className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center"
        >
          <AlertCircle className="h-4 w-4 text-[#E03137]" />
        </div>
      ) : (
        pageItems.map((item, idx) =>
          item === "..." ? (
            <span
              key={`ellipsis-${idx}`}
              className="flex h-9 w-9 sm:h-10 sm:w-10 select-none items-center justify-center text-sm font-medium text-[#9CA3AF]"
            >
              ...
            </span>
          ) : (
            <motion.button
              key={item}
              type="button"
              aria-current={item === safePage ? "page" : undefined}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={btnSpring}
              onClick={() => goTo(item)}
              className={cn("flex h-9 w-9 sm:h-10 sm:w-10 select-none items-center justify-center rounded-full border font-cormorant text-sm font-semibold transition-colors duration-200", item === safePage ? "cursor-default border-[#013220] bg-[#013220] text-white shadow-xs font-bold" : "cursor-pointer border-transparent bg-[#F4F4F4]/80 text-[#374151] hover:border-[#013220] hover:bg-[#E8F5EE] hover:text-[#013220]")}
            >
              {item}
            </motion.button>
          )
        )
      )}

      {/* Next */}
      <motion.button
        type="button"
        aria-label="Next page"
        disabled={loading || error || safePage === safeTotal}
        whileHover={safePage < safeTotal && !loading && !error ? { scale: 1.08 } : undefined}
        whileTap={safePage < safeTotal && !loading && !error ? { scale: 0.92 } : undefined}
        transition={btnSpring}
        onClick={() => goTo(safePage + 1)}
        className={cn("flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition-colors duration-200", safePage === safeTotal || loading || error ? "cursor-not-allowed border-[#E5E7EB] bg-white text-[#9CA3AF] opacity-50" : "cursor-pointer border-gray-200 bg-white text-[#363B54] hover:border-[#013220] hover:bg-[#E8F5EE] hover:text-[#013220]")}
      >
        <ChevronRight className="h-4 w-4" />
      </motion.button>
    </nav>
  );
};


const PaginationMemoized = memo(Pagination);

export default PaginationMemoized;
export { PaginationMemoized as Pagination };