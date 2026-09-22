import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, X } from 'lucide-react';
import type { TabType } from '../../types/supplierOrder';
import { cn } from '../../lib/cn';
import Tabs from '../ui/Tabs';

interface OrderTabsBarProps {
  tabs: TabType[];
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: 'newest' | 'oldest' | 'price_high' | 'price_low';
  onSortChange: (sort: 'newest' | 'oldest' | 'price_high' | 'price_low') => void;
  showControls?: boolean;
}

export const OrderTabsBar: React.FC<OrderTabsBarProps> = ({
  tabs,
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  showControls = true,
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);

  const sortLabels: Record<OrderTabsBarProps['sortBy'], string> = {
    newest: 'Newest First',
    oldest: 'Oldest First',
    price_high: 'Price: High to Low',
    price_low: 'Price: Low to High',
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 font-cormorant text-left">
      {/* Left Side: Filter Tabs Pills Container (Horizontally Scrollable on Mobile) */}
      <div className="w-full md:w-auto flex-1 min-w-0 overflow-x-auto scrollbar-none py-0.5 shrink-0">
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onChange={(id) => onTabChange(id as TabType)}
          className="w-full md:w-auto"
        />
      </div>

      {/* Right Side: Search and Sort Controls */}
      {showControls && (
        <div className="flex flex-row items-center gap-2 sm:gap-3 w-full md:w-auto shrink-0">
          {/* Search Box */}
          <div className="relative flex-1 min-w-0 md:w-52 lg:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search orders..."
              className="w-full h-10.5 bg-[#FAFAFA] focus:bg-white border border-[#E5E7EB] rounded-xl pl-9 pr-8 font-cormorant text-sm font-medium text-[#111827] placeholder:text-gray-400 outline-none focus:border-forest-green focus:ring-1 focus:ring-forest-green/20 transition-all [&::-webkit-search-cancel-button]:appearance-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="relative shrink-0 min-w-36 sm:min-w-40">
            <button
              type="button"
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center justify-between gap-2 w-full h-10.5 bg-[#FAFAFA] hover:bg-gray-100 border border-[#E5E7EB] rounded-xl px-3.5 font-cormorant text-sm text-[#374151] transition cursor-pointer select-none"
            >
              <span className="truncate">{sortLabels[sortBy] || 'Sort By'}</span>
              <ChevronDown className={cn("w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200", isSortOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
              {isSortOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsSortOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-44 bg-white rounded-2xl shadow-lg border border-[#E5E7EB] py-1.5 z-20 overflow-hidden font-cormorant text-sm"
                  >
                    <button
                      onClick={() => { onSortChange('newest'); setIsSortOpen(false); }}
                      className={cn("w-full text-left px-4 py-2 hover:bg-gray-50 transition cursor-pointer", sortBy === 'newest' && "font-semibold text-forest-green bg-green-50/50")}
                    >
                      Newest First
                    </button>
                    <button
                      onClick={() => { onSortChange('oldest'); setIsSortOpen(false); }}
                      className={cn("w-full text-left px-4 py-2 hover:bg-gray-50 transition cursor-pointer", sortBy === 'oldest' && "font-semibold text-forest-green bg-green-50/50")}
                    >
                      Oldest First
                    </button>
                    <button
                      onClick={() => { onSortChange('price_high'); setIsSortOpen(false); }}
                      className={cn("w-full text-left px-4 py-2 hover:bg-gray-50 transition cursor-pointer", sortBy === 'price_high' && "font-semibold text-forest-green bg-green-50/50")}
                    >
                      Price: High to Low
                    </button>
                    <button
                      onClick={() => { onSortChange('price_low'); setIsSortOpen(false); }}
                      className={cn("w-full text-left px-4 py-2 hover:bg-gray-50 transition cursor-pointer", sortBy === 'price_low' && "font-semibold text-forest-green bg-green-50/50")}
                    >
                      Price: Low to High
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderTabsBar;
