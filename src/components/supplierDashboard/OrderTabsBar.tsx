import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, X } from 'lucide-react';
import type { TabType } from '../../types/supplierOrder';
import { cn } from '../../lib/cn';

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

export const OrderTabsBar: React.FC<OrderTabsBarProps> = ({ tabs, activeTab, onTabChange, searchQuery, onSearchChange, sortBy, onSortChange, showControls = true }) => {
  const [isSortOpen, setIsSortOpen] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 font-cormorant text-left">
      {/* Left Side: Filter Tabs Pills Container */}
      <div className="bg-[#F6F7F4] rounded-full p-1 sm:p-1.5 flex flex-wrap items-center gap-1 sm:gap-1.5 self-start lg:self-auto overflow-x-auto max-w-full border border-gray-100">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={cn("px-4 py-2 rounded-full font-cormorant text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap select-none", isActive ? "bg-forest-green text-white shadow-xs font-semibold" : "text-[#64748B] hover:text-forest-green hover:bg-white/60")}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Right Side: Search and Sort Controls */}
      {showControls && (
        <div className="flex items-center gap-3 w-full lg:w-auto">
            {/* Search Box */}
          <div className="relative flex-1 lg:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search orders..."
              className="w-full bg-[#FAFAFA] border border-[#E5E7EB] rounded-xl pl-9 pr-4 py-2 font-cormorant text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-forest-green focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="relative shrink-0">
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-2 bg-[#FAFAFA] hover:bg-gray-100 border border-[#E5E7EB] rounded-xl px-3.5 py-2 font-cormorant text-sm text-[#374151] transition cursor-pointer"
            >
              <span>Sort By</span>
              <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-200", isSortOpen && "rotate-180")} />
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
