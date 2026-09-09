import { useState, useMemo } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { OrderRow, type Order } from './OrderRow';
import { motion, AnimatePresence } from 'framer-motion';

interface RecentOrdersProps {
  orders: Order[];
  onConfirmOrder: (id: string) => void;
  onOrderClick?: (id: string) => void;
  onViewAll?: () => void;
  sortSupplierLabel?: string;
}

const RecentOrdersSortDropdown: React.FC<{
  sortBy: 'date' | 'price' | 'supplier';
  onSortChange: (val: 'date' | 'price' | 'supplier') => void;
  sortSupplierLabel: string;
}> = ({ sortBy, onSortChange, sortSupplierLabel }) => {
  const [isOpen, setIsOpen] = useState(false);

  const options: { value: 'date' | 'price' | 'supplier'; label: string }[] = [
    { value: 'date', label: 'Sort By: Date' },
    { value: 'price', label: 'Sort By: Price' },
    { value: 'supplier', label: sortSupplierLabel },
  ];

  const currentLabel = options.find((o) => o.value === sortBy)?.label ?? 'Sort By';

  return (
    <div className="relative shrink-0 font-cormorant">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-[#FAFAFA] hover:bg-gray-100 border border-[#E5E7EB] rounded-xl px-3.5 py-2 font-cormorant text-sm text-[#374151] transition cursor-pointer select-none"
      >
        <span>{currentLabel}</span>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2 w-44 bg-white rounded-2xl shadow-lg border border-[#E5E7EB] py-1.5 z-20 overflow-hidden font-cormorant text-sm"
            >
              {options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onSortChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition cursor-pointer ${
                    sortBy === opt.value ? 'font-semibold text-forest-green bg-green-50/50' : ''
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export const RecentOrders: React.FC<RecentOrdersProps> = ({ orders, onConfirmOrder, onOrderClick, onViewAll, sortSupplierLabel = "Sort By: Supplier" }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'price' | 'supplier'>('date');

  const filteredAndSortedOrders = useMemo(() => {
    let result = [...orders];

    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter((order) => order.id.toLowerCase().includes(term) || order.supplierName.toLowerCase().includes(term));
    }

    result.sort((a, b) => {
      if (sortBy === 'price') return b.price - a.price;
      if (sortBy === 'supplier') return a.supplierName.localeCompare(b.supplierName);

      const timeA = new Date(a.date).getTime();
      const timeB = new Date(b.date).getTime();
      if (!isNaN(timeA) && !isNaN(timeB)) {
        return timeB - timeA;
      }
      return b.date.localeCompare(a.date);
    });

    return result;
  }, [orders, searchTerm, sortBy]);

  // Simple handlers
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };


  return (
    <div className="bg-white rounded-3xl p-6 sm:p-6 flex flex-col gap-6">
      {/* Header controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
        <h3 className="text-[24px] font-medium leading-4 text-[#0A0A0A] font-cormorant shrink-0">
          Recent Orders
        </h3>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          {/* Search bar */}
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-gray" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="pl-10 pr-4 py-2 border border-[#F4F4F4] rounded-xl text-sm outline-none focus:border-forest-green focus:ring-1 focus:ring-forest-green w-full sm:w-48 md:w-56 transition bg-[#F9FAFB] placeholder:text-[#9CA3AF] text-neutral-dark"
            />
          </div>

          {/* Sort dropdown */}
          <RecentOrdersSortDropdown
            sortBy={sortBy}
            onSortChange={setSortBy}
            sortSupplierLabel={sortSupplierLabel}
          />

          {/* View All */}
          <button
            type="button"
            onClick={onViewAll}
            className="border border-forest-green text-forest-green hover:bg-[#F6F7F4] px-4 py-2 rounded-xl text-[14px] font-semibold leading-5 font-cormorant text-center transition-colors cursor-pointer w-full sm:w-auto shrink-0"
          >
            View all orders
          </button>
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