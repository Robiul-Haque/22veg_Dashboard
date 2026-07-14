import { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { OrderRow, type Order } from './OrderRow';
import { motion, AnimatePresence } from 'framer-motion';

interface RecentOrdersProps {
  orders: Order[];
  onConfirmOrder: (id: string) => void;
  onOrderClick?: (id: string) => void;
}

export const RecentOrders: React.FC<RecentOrdersProps> = ({ orders, onConfirmOrder, onOrderClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'price' | 'supplier'>('date');
  const [currentPage, setCurrentPage] = useState(3); // Start on page 3 to match screenshot

  // Filter and sort orders
  const filteredAndSortedOrders = useMemo(() => {
    let result = [...orders];

    // Filter by search term
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (order) =>
          order.id.toLowerCase().includes(term) ||
          order.supplierName.toLowerCase().includes(term)
      );
    }

    // Sort by selection
    result.sort((a, b) => {
      if (sortBy === 'price') {
        return b.price - a.price; // High to low
      }
      if (sortBy === 'supplier') {
        return a.supplierName.localeCompare(b.supplierName);
      }
      // Default: date (newest first, parsing rough string date or using array order)
      return b.date.localeCompare(a.date);
    });

    return result;
  }, [orders, searchTerm, sortBy]);

  // Simple handlers
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value as 'date' | 'price' | 'supplier');
  };

  return (
    <div className="bg-white rounded-[24px] p-6 sm:p-8 flex flex-col gap-6">
      {/* Header controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h3 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
          Recent Orders
        </h3>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-gray" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="pl-10 pr-4 py-2 border border-[#F4F4F4] rounded-xl text-sm outline-none focus:border-forest-green focus:ring-1 focus:ring-forest-green w-full sm:w-[220px] transition bg-[#F9FAFB] placeholder:text-[#9CA3AF] text-neutral-dark"
            />
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={handleSortChange}
              className="appearance-none pl-4 pr-10 py-2 border border-[#F4F4F4] rounded-xl text-sm outline-none focus:border-forest-green focus:ring-1 focus:ring-forest-green bg-[#F9FAFB] text-[#4B5563] font-medium cursor-pointer transition"
            >
              <option value="date">Sort By: Date</option>
              <option value="price">Sort By: Price</option>
              <option value="supplier">Sort By: Supplier</option>
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280] pointer-events-none" />
          </div>

          {/* View All */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 600, damping: 15 }}
            className="border border-forest-green text-forest-green hover:bg-[#F6F7F4] px-4 py-2 rounded-[12px] text-sm font-semibold transition cursor-pointer"
          >
            View all orders
          </motion.button>
        </div>
      </div>

      {/* Orders List */}
      <div className="flex flex-col gap-4 min-h-[300px]">
        <AnimatePresence mode="popLayout">
          {filteredAndSortedOrders.length > 0 ? (
            filteredAndSortedOrders.map((order) => (
              <OrderRow 
                key={order.id} 
                order={order} 
                onConfirm={onConfirmOrder} 
                onClick={onOrderClick}
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-100 rounded-2xl text-center"
            >
              <p className="text-neutral-gray font-medium">No orders found matching your criteria.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mt-4">
        {/* Prev Arrow */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 600, damping: 15 }}
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          className="w-10 h-10 rounded-full border border-gray-100 bg-[#F9FAFB] hover:bg-gray-50 flex items-center justify-center text-[#4B5563] transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </motion.button>

        {/* Pages */}
        {[1, 2, 3, 4].map((page) => {
          const isActive = currentPage === page;
          return (
            <motion.button
              key={page}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 600, damping: 15 }}
              onClick={() => setCurrentPage(page)}
              className={`w-10 h-10 rounded-full text-sm font-semibold transition cursor-pointer ${
                isActive
                  ? 'bg-forest-green text-white shadow-sm shadow-forest-green/20'
                  : 'border border-gray-100 bg-[#F9FAFB] hover:bg-gray-50 text-[#4B5563]'
              }`}
            >
              {page}
            </motion.button>
          );
        })}

        {/* Next Arrow */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 600, damping: 15 }}
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, 4))}
          className="w-10 h-10 rounded-full border border-gray-100 bg-[#F9FAFB] hover:bg-gray-50 flex items-center justify-center text-[#4B5563] transition cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
};
