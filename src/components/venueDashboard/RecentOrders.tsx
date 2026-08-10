import { useState, useMemo } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { OrderRow, type Order } from './OrderRow';
import { motion, AnimatePresence } from 'framer-motion';

interface RecentOrdersProps {
  orders: Order[];
  onConfirmOrder: (id: string) => void;
  onOrderClick?: (id: string) => void;
  sortSupplierLabel?: string;
}

export const RecentOrders: React.FC<RecentOrdersProps> = ({ orders, onConfirmOrder, onOrderClick, sortSupplierLabel = "Sort By: Supplier" }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'price' | 'supplier'>('date');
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
    <div className="bg-white rounded-3xl p-6 sm:p-6 flex flex-col gap-6">
      {/* Header controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h3 className="text-[24px] font-medium leading-4 text-[#0A0A0A] font-cormorant">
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
              className="pl-10 pr-4 py-2 border border-[#F4F4F4] rounded-xl text-sm outline-none focus:border-forest-green focus:ring-1 focus:ring-forest-green w-full sm:w-55 transition bg-[#F9FAFB] placeholder:text-[#9CA3AF] text-neutral-dark"
            />
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={handleSortChange}
              className="appearance-none pl-4 pr-10 py-2 border border-[#F4F4F4] rounded-xl text-[14px] font-normal leading-5 text-[#171515] font-cormorant text-center outline-none focus:border-forest-green focus:ring-1 focus:ring-forest-green bg-[#F9FAFB] cursor-pointer transition"
            >
              <option value="date">Sort By: Date</option>
              <option value="price">Sort By: Price</option>
              <option value="supplier">{sortSupplierLabel}</option>
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280] pointer-events-none" />
          </div>

          {/* View All */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 600, damping: 15 }}
            className="border border-forest-green text-forest-green hover:bg-[#F6F7F4] px-4 py-2 rounded-xl text-[14px] font-semibold leading-5 font-cormorant text-center transition cursor-pointer"
          >
            View all orders
          </motion.button>
        </div>
      </div>

      {/* Orders List */}
      <div className="flex flex-col gap-4 min-h-75">
        <AnimatePresence mode="popLayout">
          {filteredAndSortedOrders.length > 0 ? (
            filteredAndSortedOrders.map((order, index) => (
              <OrderRow 
                key={`${order.id}-${index}`} 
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


    </div>
  );
};
