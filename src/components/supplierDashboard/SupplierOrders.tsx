"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, ShoppingCart, AlertCircle, Bell, ChevronLeft, ChevronRight, X, Calendar, User, Package, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/cn';

export type SupplierOrderStatus = | 'Placed in the last 24hrs' | 'Delivery soon' | 'Delivered' | 'Credit Requested';

export interface OrderItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
}

export interface SupplierOrder {
  id: string;
  orderNumber: string;
  date: string;
  itemsCount: number;
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  price: number;
  status: SupplierOrderStatus;
  is24hr?: boolean;
  itemsList?: OrderItem[];
}

// Initial mock dataset strictly aligned with Figma screenshots order-1.png to order-5.png
const INITIAL_ORDERS: SupplierOrder[] = [
  {
    id: '1',
    orderNumber: '#72648252',
    date: '05 Feb, 2025',
    itemsCount: 12,
    clientName: 'David Johnson',
    clientEmail: 'david.j@gourmetbistro.com',
    clientPhone: '+44 7700 900123',
    price: 22.00,
    status: 'Placed in the last 24hrs',
    is24hr: true,
    itemsList: [
      { id: 'i1', name: 'Potatoes (Mars Piper)', category: 'Onions & Potatoes', quantity: 10, unit: 'Kg', unitPrice: 1.50, totalPrice: 15.00 },
      { id: 'i2', name: 'Carrots (Washed)', category: 'Root Veg', quantity: 5, unit: 'Kg', unitPrice: 1.40, totalPrice: 7.00 },
    ]
  },
  {
    id: '2',
    orderNumber: '#72648252',
    date: '05 Feb, 2025',
    itemsCount: 12,
    clientName: 'David Johnson',
    clientEmail: 'david.j@gourmetbistro.com',
    clientPhone: '+44 7700 900123',
    price: 22.00,
    status: 'Placed in the last 24hrs',
    is24hr: true,
    itemsList: [
      { id: 'i1', name: 'Potatoes (Mars Piper)', category: 'Onions & Potatoes', quantity: 10, unit: 'Kg', unitPrice: 1.50, totalPrice: 15.00 },
      { id: 'i2', name: 'Carrots (Washed)', category: 'Root Veg', quantity: 5, unit: 'Kg', unitPrice: 1.40, totalPrice: 7.00 },
    ]
  },
  {
    id: '3',
    orderNumber: '#72648253',
    date: '06 Feb, 2025',
    itemsCount: 8,
    clientName: 'Emily Clark',
    clientEmail: 'emily.c@greenhousecafe.co.uk',
    clientPhone: '+44 7700 900456',
    price: 15.50,
    status: 'Credit Requested',
    itemsList: [
      { id: 'i3', name: 'Organic Spinach', category: 'Greens', quantity: 3, unit: 'Kg', unitPrice: 3.50, totalPrice: 10.50 },
      { id: 'i4', name: 'Cucumbers (Sliced)', category: 'Salad', quantity: 5, unit: 'Units', unitPrice: 1.00, totalPrice: 5.00 },
    ]
  },
  {
    id: '4',
    orderNumber: '#72648254',
    date: '07 Feb, 2025',
    itemsCount: 20,
    clientName: 'Michael Smith',
    clientEmail: 'm.smith@cityeats.com',
    clientPhone: '+44 7700 900789',
    price: 45.00,
    status: 'Delivery soon',
    itemsList: [
      { id: 'i5', name: 'Ripe Tomatoes', category: 'Salad', quantity: 15, unit: 'Kg', unitPrice: 2.00, totalPrice: 30.00 },
      { id: 'i6', name: 'Bell Peppers (Mixed)', category: 'Peppers', quantity: 5, unit: 'Kg', unitPrice: 3.00, totalPrice: 15.00 },
    ]
  },
  {
    id: '5',
    orderNumber: '#72648254',
    date: '07 Feb, 2025',
    itemsCount: 20,
    clientName: 'Michael Smith',
    clientEmail: 'm.smith@cityeats.com',
    clientPhone: '+44 7700 900789',
    price: 45.00,
    status: 'Delivery soon',
    itemsList: [
      { id: 'i5', name: 'Ripe Tomatoes', category: 'Salad', quantity: 15, unit: 'Kg', unitPrice: 2.00, totalPrice: 30.00 },
      { id: 'i6', name: 'Bell Peppers (Mixed)', category: 'Peppers', quantity: 5, unit: 'Kg', unitPrice: 3.00, totalPrice: 15.00 },
    ]
  },
  {
    id: '6',
    orderNumber: '#72648255',
    date: '08 Feb, 2025',
    itemsCount: 30,
    clientName: 'Sarah Brown',
    clientEmail: 'sarah@thefarmhouse.org',
    clientPhone: '+44 7700 900321',
    price: 75.00,
    status: 'Delivered',
    itemsList: [
      { id: 'i7', name: 'Button Mushrooms', category: 'Fungi', quantity: 10, unit: 'Kg', unitPrice: 4.50, totalPrice: 45.00 },
      { id: 'i8', name: 'White Onions (Diced)', category: 'Onions', quantity: 20, unit: 'Kg', unitPrice: 1.50, totalPrice: 30.00 },
    ]
  },
  {
    id: '7',
    orderNumber: '#72648257',
    date: '10 Feb, 2025',
    itemsCount: 26,
    clientName: 'Emma Johnson',
    clientEmail: 'emma@artisankitchen.co.uk',
    clientPhone: '+44 7700 900654',
    price: 90.00,
    status: 'Delivered',
    itemsList: [
      { id: 'i9', name: 'Zucchini (Grated)', category: 'Squash', quantity: 15, unit: 'Kg', unitPrice: 4.00, totalPrice: 60.00 },
      { id: 'i10', name: 'Fresh Broccoli', category: 'Brassicas', quantity: 10, unit: 'Kg', unitPrice: 3.00, totalPrice: 30.00 },
    ]
  },
  {
    id: '8',
    orderNumber: '#72648256',
    date: '09 Feb, 2025',
    itemsCount: 45,
    clientName: 'James Smith',
    clientEmail: 'james@royaltavern.com',
    clientPhone: '+44 7700 900987',
    price: 150.00,
    status: 'Delivered',
    itemsList: [
      { id: 'i11', name: 'Peeled Potatoes', category: 'Onions & Potatoes', quantity: 30, unit: 'Kg', unitPrice: 3.00, totalPrice: 90.00 },
      { id: 'i12', name: 'Washed Carrots', category: 'Root Veg', quantity: 20, unit: 'Kg', unitPrice: 3.00, totalPrice: 60.00 },
    ]
  },
  {
    id: '9',
    orderNumber: '#72648258',
    date: '11 Feb, 2025',
    itemsCount: 15,
    clientName: 'David Wilson',
    clientEmail: 'dwilson@harvesttable.com',
    clientPhone: '+44 7700 900111',
    price: 120.00,
    status: 'Delivered',
    itemsList: [
      { id: 'i13', name: 'Organic Kale', category: 'Greens', quantity: 15, unit: 'Kg', unitPrice: 8.00, totalPrice: 120.00 },
    ]
  },
  {
    id: '10',
    orderNumber: '#82649361',
    date: '07 Feb, 2025',
    itemsCount: 5,
    clientName: 'John Doe',
    clientEmail: 'johndoe@bistrocentral.com',
    clientPhone: '+44 7700 900222',
    price: 20.00,
    status: 'Credit Requested',
    itemsList: [
      { id: 'i14', name: 'Garlic Bulbs', category: 'Allium', quantity: 5, unit: 'Pack', unitPrice: 4.00, totalPrice: 20.00 },
    ]
  },
  {
    id: '11',
    orderNumber: '#92650479',
    date: '08 Feb, 2025',
    itemsCount: 12,
    clientName: 'Sara Lee',
    clientEmail: 'saralee@sweettreats.co.uk',
    clientPhone: '+44 7700 900333',
    price: 30.75,
    status: 'Credit Requested',
    itemsList: [
      { id: 'i15', name: 'Red Onions', category: 'Allium', quantity: 10, unit: 'Kg', unitPrice: 2.50, totalPrice: 25.00 },
      { id: 'i16', name: 'Parsley (Fresh)', category: 'Herbs', quantity: 5, unit: 'Bunch', unitPrice: 1.15, totalPrice: 5.75 },
    ]
  }
];

type TabType = | 'All Order History' | 'Placed in the last 24hrs' | 'Delivery soon' | 'Delivered' | 'Credit Requested';

const TABS: TabType[] = [
  'All Order History',
  'Placed in the last 24hrs',
  'Delivery soon',
  'Delivered',
  'Credit Requested'
];

export const SupplierOrders: React.FC = () => {
  const [orders, setOrders] = useState<SupplierOrder[]>(INITIAL_ORDERS);
  const [activeTab, setActiveTab] = useState<TabType>('All Order History');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'price_high' | 'price_low'>('newest');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<SupplierOrder | null>(null);

  const PAGE_SIZE = 5;

  // Filter orders based on active tab and search query
  const filteredOrders = useMemo(() => {
    let result = [...orders];

    // Filter by Tab
    if (activeTab === 'Placed in the last 24hrs') {
      result = result.filter(o => o.status === 'Placed in the last 24hrs');
    } else if (activeTab === 'Delivery soon') {
      result = result.filter(o => o.status === 'Delivery soon');
    } else if (activeTab === 'Delivered') {
      result = result.filter(o => o.status === 'Delivered');
    } else if (activeTab === 'Credit Requested') {
      result = result.filter(o => o.status === 'Credit Requested');
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        o =>
          o.orderNumber.toLowerCase().includes(q) ||
          o.clientName.toLowerCase().includes(q) ||
          o.date.toLowerCase().includes(q)
      );
    }

    // Sort orders
    result.sort((a, b) => {
      if (sortBy === 'price_high') return b.price - a.price;
      if (sortBy === 'price_low') return a.price - b.price;
      if (sortBy === 'oldest') return a.id.localeCompare(b.id);
      // Default: newest
      return b.id.localeCompare(a.id);
    });

    return result;
  }, [orders, activeTab, searchQuery, sortBy]);

  // Calculate pagination
  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));
  const displayedOrders = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredOrders.slice(start, start + PAGE_SIZE);
  }, [filteredOrders, currentPage]);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const getBadgeStyle = (status: SupplierOrderStatus) => {
    switch (status) {
      case 'Placed in the last 24hrs':
        return 'bg-[#FFF8E7] text-[#D97706] hover:bg-[#FEF3C7] border border-[#FDE68A]/60';
      case 'Credit Requested':
        return 'bg-[#FEF2F2] text-[#EF4444] hover:bg-[#FEE2E2] border border-[#FEE2E2]';
      case 'Delivery soon':
        return 'bg-[#EFF6FF] text-[#2563EB] hover:bg-[#DBEAFE] border border-[#BFDBFE]';
      case 'Delivered':
        return 'bg-[#F0FDF4] text-[#16A34A] hover:bg-[#DCFCE7] border border-[#86EFAC]';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6 font-cormorant text-left">
      {/* ========== SECTION 1: HEADER CARD ========== */}
      <section className="flex items-center justify-between rounded-3xl bg-white p-6 sm:p-7 border border-[#F4F4F4] shadow-xs">
        <div>
          <h1 className="font-cormorant text-[28px] sm:text-[32px] md:text-[36px] font-medium leading-tight text-[#0A0A0A]">
            Orders
          </h1>
          <p className="mt-1 font-cormorant text-base text-[#64748B]">
            Manage orders from your clients
          </p>
        </div>

        {/* Notification Bell Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 600, damping: 15 }}
          className="relative w-10.5 h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-neutral-dark hover:border-gray-300 transition shadow-xs cursor-pointer shrink-0"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5 text-[#334155]" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </motion.button>
      </section>

      {/* ========== SECTION 2: CONTENT CARD (24px VERTICAL GAP) ========== */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col gap-6 border border-[#F4F4F4] shadow-xs">
        {/* Navigation Filter Tabs Bar & Search / Sort Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
        {/* Left Side: Filter Tabs Pills Container */}
        <div className="bg-[#F6F7F4] rounded-full p-1 sm:p-1.5 flex flex-wrap items-center gap-1 sm:gap-1.5 self-start lg:self-auto overflow-x-auto max-w-full">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={cn(
                  "px-4 py-2 rounded-full font-cormorant text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap select-none",
                  isActive
                    ? "bg-white text-[#0A0A0A] shadow-xs"
                    : "text-[#64748B] hover:text-[#0A0A0A] hover:bg-white/40"
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Right Side: Search and Sort Controls */}
        <div className="flex items-center gap-3 w-full lg:w-auto">
          {/* Search Box */}
          <div className="relative flex-1 lg:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search orders..."
              className="w-full bg-[#FAFAFA] border border-[#E5E7EB] rounded-xl pl-9 pr-4 py-2 font-cormorant text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-forest-green focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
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
                      onClick={() => { setSortBy('newest'); setIsSortOpen(false); }}
                      className={cn("w-full text-left px-4 py-2 hover:bg-gray-50 transition cursor-pointer", sortBy === 'newest' && "font-semibold text-forest-green bg-green-50/50")}
                    >
                      Newest First
                    </button>
                    <button
                      onClick={() => { setSortBy('oldest'); setIsSortOpen(false); }}
                      className={cn("w-full text-left px-4 py-2 hover:bg-gray-50 transition cursor-pointer", sortBy === 'oldest' && "font-semibold text-forest-green bg-green-50/50")}
                    >
                      Oldest First
                    </button>
                    <button
                      onClick={() => { setSortBy('price_high'); setIsSortOpen(false); }}
                      className={cn("w-full text-left px-4 py-2 hover:bg-gray-50 transition cursor-pointer", sortBy === 'price_high' && "font-semibold text-forest-green bg-green-50/50")}
                    >
                      Price: High to Low
                    </button>
                    <button
                      onClick={() => { setSortBy('price_low'); setIsSortOpen(false); }}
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
      </div>

      {/* Orders List Container */}
      <div className="flex flex-col gap-4 min-h-90 mt-2">
        <AnimatePresence mode="wait">
          {displayedOrders.length > 0 ? (
            displayedOrders.map((order, idx) => {
              const is24hr = order.status === 'Placed in the last 24hrs';

              return (
                <motion.div
                  key={`${order.id}-${idx}`}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2, delay: idx * 0.04 }}
                  onClick={() => setSelectedOrder(order)}
                  className={cn(
                    "flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 md:p-6 rounded-2xl md:rounded-3xl border transition-all duration-200 gap-4 sm:gap-6 cursor-pointer group",
                    is24hr
                      ? "bg-[#FFFDF3] hover:bg-[#FFFBEB] border-[#FDE68A] shadow-2xs hover:shadow-xs"
                      : "bg-white border-[#E5E7EB] hover:border-gray-300 hover:shadow-xs"
                  )}
                >
                  {/* Left Side: Icon & Details */}
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    {/* Circle Icon */}
                    <div className="shrink-0">
                      {is24hr ? (
                        <div className="w-12 h-12 md:w-13 md:h-13 rounded-full bg-[#FEF3C7] flex items-center justify-center text-[#D97706]">
                          <AlertCircle className="w-6 h-6" />
                        </div>
                      ) : (
                        <div className="w-12 h-12 md:w-13 md:h-13 rounded-full bg-[#013220] flex items-center justify-center text-white group-hover:bg-[#002214] transition">
                          <ShoppingCart className="w-5.5 h-5.5" />
                        </div>
                      )}
                    </div>

                    {/* Order Details Column */}
                    <div className="flex flex-col gap-1 text-left">
                      <h3 className="font-cormorant text-xl sm:text-2xl md:text-[25px] font-medium leading-tight text-[#111827] group-hover:text-forest-green transition">
                        {order.orderNumber}
                      </h3>
                      <div className="flex flex-wrap items-center gap-1.5 font-cormorant text-sm sm:text-base text-[#6B7280]">
                        <span>{order.date}</span>
                        <span className="text-gray-300">•</span>
                        <span>{order.itemsCount} items</span>
                        <span className="text-gray-300">•</span>
                        <span>{order.clientName}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Price & Status Badge */}
                  <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                    <span className="font-cormorant text-base sm:text-lg font-normal text-[#374151]">
                      £{order.price.toFixed(2)}
                    </span>

                    {/* Status Badge */}
                    <span
                      className={cn(
                        "px-4 py-2 rounded-md font-cormorant text-sm sm:text-base font-normal transition text-center select-none shrink-0",
                        getBadgeStyle(order.status)
                      )}
                    >
                      {order.status}
                    </span>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center p-12 text-center bg-gray-50/50 rounded-3xl border border-dashed border-gray-200"
            >
              <Package className="w-12 h-12 text-gray-300 mb-3" />
              <p className="font-cormorant text-xl font-medium text-gray-700">No orders found</p>
              <p className="font-cormorant text-sm text-gray-500 mt-1">
                There are no orders matching your current filter or search criteria.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pagination Bar (Centered at bottom, exact match to Figma screenshot) */}
      {totalPages > 0 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          {/* Previous Page Button */}
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className={cn(
              "w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center text-gray-600 transition cursor-pointer",
              currentPage === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-200"
            )}
            aria-label="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Page Numbers */}
          {Array.from({ length: Math.min(4, totalPages) }, (_, i) => i + 1).map((pageNum) => {
            const isActive = currentPage === pageNum;
            return (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={cn(
                  "w-9 h-9 rounded-full font-cormorant text-sm font-medium transition flex items-center justify-center cursor-pointer select-none",
                  isActive
                    ? "bg-forest-green text-white shadow-xs"
                    : "bg-[#F3F4F6] text-gray-700 hover:bg-gray-200"
                )}
              >
                {pageNum}
              </button>
            );
          })}

          {/* Next Page Button */}
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={cn(
              "w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center text-gray-600 transition cursor-pointer",
              currentPage === totalPages ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-200"
            )}
            aria-label="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
      </section>

      {/* Interactive Order Detail Modal / Slide-over */}
      <AnimatePresence>
        {selectedOrder && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl z-50 max-h-[90vh] overflow-y-auto font-cormorant text-left border border-gray-100"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between border-b border-gray-100 pb-5 mb-5">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="font-cormorant text-2xl sm:text-3xl font-semibold text-[#0A0A0A]">
                      Order {selectedOrder.orderNumber}
                    </h2>
                    <span className={cn("px-3 py-1 rounded-md text-xs font-normal", getBadgeStyle(selectedOrder.status))}>
                      {selectedOrder.status}
                    </span>
                  </div>
                  <p className="font-cormorant text-sm text-gray-500 mt-1 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>Placed on {selectedOrder.date}</span>
                  </p>
                </div>

                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Client Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAFAFA] p-4 rounded-2xl border border-gray-100 mb-6">
                <div>
                  <span className="text-xs text-gray-400 font-medium uppercase tracking-wider block mb-1">Client Name</span>
                  <div className="flex items-center gap-2 text-gray-800 font-medium text-base">
                    <User className="w-4 h-4 text-forest-green" />
                    <span>{selectedOrder.clientName}</span>
                  </div>
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-medium uppercase tracking-wider block mb-1">Contact Email</span>
                  <span className="text-gray-700 text-sm">{selectedOrder.clientEmail || 'client@example.com'}</span>
                </div>
              </div>

              {/* Items List Breakdown */}
              <div className="mb-6">
                <h4 className="font-cormorant text-lg font-semibold text-[#0A0A0A] mb-3 flex items-center gap-2">
                  <Package className="w-4.5 h-4.5 text-forest-green" />
                  <span>Itemized Order Details ({selectedOrder.itemsCount} items)</span>
                </h4>

                <div className="border border-gray-100 rounded-2xl overflow-hidden divide-y divide-gray-100">
                  {selectedOrder.itemsList && selectedOrder.itemsList.length > 0 ? (
                    selectedOrder.itemsList.map((item) => (
                      <div key={item.id} className="p-4 flex items-center justify-between bg-white hover:bg-gray-50/50 transition">
                        <div>
                          <p className="font-medium text-gray-900 text-base">{item.name}</p>
                          <p className="text-xs text-gray-500">{item.category} • {item.quantity} {item.unit} @ £{item.unitPrice.toFixed(2)}/{item.unit}</p>
                        </div>
                        <span className="font-semibold text-gray-900 text-base">£{item.totalPrice.toFixed(2)}</span>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-sm text-gray-500">Standard itemized breakdown included for this order.</div>
                  )}
                </div>
              </div>

              {/* Summary Total & Action Controls */}
              <div className="flex items-center justify-between border-t border-gray-100 pt-5">
                <div>
                  <span className="text-xs text-gray-500 block">Total Amount</span>
                  <span className="font-cormorant text-2xl font-bold text-forest-green">£{selectedOrder.price.toFixed(2)}</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-medium text-sm hover:bg-gray-50 transition cursor-pointer"
                  >
                    Close
                  </button>
                  {selectedOrder.status === 'Placed in the last 24hrs' && (
                    <button
                      onClick={() => {
                        setOrders(prev => prev.map(o => o.id === selectedOrder.id ? { ...o, status: 'Delivery soon', is24hr: false } : o));
                        setSelectedOrder(null);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-forest-green text-white font-medium text-sm hover:bg-forest-green-hover transition shadow-xs cursor-pointer flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Confirm Order</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SupplierOrders;
