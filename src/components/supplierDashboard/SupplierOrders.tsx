"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, AlertCircle, ChevronLeft, ChevronRight, Package, Truck, CheckCircle2, FileText } from 'lucide-react';
import { MOCK_SUPPLIER_ORDERS } from '../../data/mockSupplierOrders';
import type { SupplierOrder, SupplierOrderStatus, TabType } from '../../types/supplierOrder';
import { OrderHeader } from './OrderHeader';
import { OrderTabsBar } from './OrderTabsBar';
import { SupplierOrderDetail } from './SupplierOrderDetail';
import { SupplierOrderInvoices } from './SupplierOrderInvoices';
import { cn } from '../../lib/cn';

const TABS: TabType[] = ['All Order History', 'Placed in the last 24hrs', 'Delivery soon', 'Delivered', 'Credit Requested', 'Order Invoices'];
const PAGE_SIZE = 5;

export const SupplierOrders: React.FC = () => {
  const [orders] = useState<SupplierOrder[]>(MOCK_SUPPLIER_ORDERS);
  const [activeTab, setActiveTab] = useState<TabType>('All Order History');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'price_high' | 'price_low'>('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<SupplierOrder | null>(null);

  // Filter orders based on active tab and search query
  const filteredOrders = useMemo(() => {
    let result = [...orders];

    // Order Invoices tab is rendered separately (see below)
    if (activeTab === 'Order Invoices') {
      return [];
    }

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
      result = result.filter(o => o.orderNumber.toLowerCase().includes(q) || o.client.name.toLowerCase().includes(q) || o.placedDate.toLowerCase().includes(q));
    }

    // Sort orders
    result.sort((a, b) => {
      if (sortBy === 'price_high') return b.totalPrice - a.totalPrice;
      if (sortBy === 'price_low') return a.totalPrice - b.totalPrice;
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
        return 'bg-[rgba(230,144,43,0.17)] text-[#D97706]';
      case 'Delivery soon':
        return 'bg-[#EAF2FD] text-[#2F78EE] hover:bg-[#EAF2FD] border border-[#ACC9F8] rounded-[6px]';
      case 'Delivered':
        return 'bg-[#F0FDF4] text-[#16A34A] hover:bg-[#DCFCE7] border border-[#86EFAC]';
      case 'Credit Requested':
        return 'bg-[#FCEAEB] text-[#E03137] hover:bg-[#FCEAEB] border border-[#F3ADAF] rounded-[6px]';
      default:
        return 'bg-[#E6F4EA] text-[#013220] border border-[#A7F3D0]';
    }
  };

  const getStatusIcon = (status: SupplierOrderStatus) => {
    switch (status) {
      case 'Placed in the last 24hrs':
        return <AlertCircle className="w-5.5 h-5.5" />;
      case 'Delivery soon':
        return <Truck className="w-5.5 h-5.5" />;
      case 'Delivered':
        return <CheckCircle2 className="w-5.5 h-5.5" />;
      case 'Credit Requested':
        return <FileText className="w-5.5 h-5.5" />;
      default:
        return <ShoppingCart className="w-5.5 h-5.5" />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      {selectedOrder ? (
        <SupplierOrderDetail
          key="order-detail"
          order={selectedOrder}
          currentTab={activeTab}
          onBack={() => setSelectedOrder(null)}
        />
      ) : (
        <motion.div
          key="order-list"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="space-y-6 font-cormorant text-left"
        >
          {/* Top Section Header */}
          <OrderHeader />

          {/* Main Content Section Card */}
          <section className="bg-white rounded-3xl p-6 sm:p-6 flex flex-col gap-6 border border-[#F4F4F4] shadow-xs">
            {/* Filter Tabs Bar + Controls */}
            <OrderTabsBar
              tabs={TABS}
              activeTab={activeTab}
              onTabChange={handleTabChange}
              searchQuery={searchQuery}
              onSearchChange={(q) => {
                setSearchQuery(q);
                setCurrentPage(1);
              }}
              sortBy={sortBy}
              onSortChange={(s) => {
                setSortBy(s);
                setCurrentPage(1);
              }}
              showControls={activeTab !== 'Order Invoices'}
            />

            {/* Orders List (hidden on the Order Invoices tab) */}
            {activeTab !== 'Order Invoices' && (
            <div className="flex flex-col gap-4 min-h-90 mt-2">
              <AnimatePresence mode="wait">
                {displayedOrders.length > 0 ? (
                  displayedOrders.map((order, idx) => {
                    const is24hr = order.status === 'Placed in the last 24hrs';

                    return (
                      <motion.div
                        key={order.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.2, delay: idx * 0.04 }}
                        onClick={() => setSelectedOrder(order)}
                        className={cn(
                          "flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 md:p-6 rounded-2xl md:rounded-3xl border transition-all duration-200 gap-4 sm:gap-6 cursor-pointer group",
                          is24hr
                            ? "bg-[#FFFBEB] hover:bg-[#FFFBEB] border-[#F4F4F4] shadow-2xs hover:shadow-xs"
                            : "border-[#F4F4F4] hover:border-forest-green/40 hover:shadow-xs"
                        )}
                      >
                        {/* Left Side: Icon & Details */}
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                          {/* Circle Icon with Deep Green Styling */}
                          <div className="shrink-0">
                            <div className={cn(
                              "w-12 h-12 md:w-13 md:h-13 rounded-full flex items-center justify-center transition",
                              is24hr
                                ? "bg-[#FEF3C7] text-[#D97706]"
                                : "bg-[#013220] text-white group-hover:bg-[#002214]"
                            )}>
                              {getStatusIcon(order.status)}
                            </div>
                          </div>

                          {/* Order Details Column */}
                          <div className="flex flex-col gap-1 text-left">
                            <h3 className="font-cormorant text-xl sm:text-2xl md:text-[25px] font-medium leading-tight text-[#111827] group-hover:text-forest-green transition">
                              {order.orderNumber}
                            </h3>
                            <div className="flex flex-wrap items-center gap-1.5 font-cormorant text-sm sm:text-base text-[#6B7280]">
                              <span>{order.placedDate}</span>
                              <span className="text-gray-300">•</span>
                              <span>{order.itemsCount} items</span>
                              <span className="text-gray-300">•</span>
                              <span>{order.client.name}</span>
                            </div>
                          </div>
                        </div>

                        {/* Right Side: Price & Status Badge */}
                        <div className="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                          <span className="font-cormorant text-base sm:text-lg font-normal text-[#374151]">
                            £{order.totalPrice.toFixed(2)}
                          </span>

                          {/* Status Badge */}
                          <span className={cn("px-4 py-2 rounded-md font-cormorant text-sm sm:text-base font-normal transition text-center select-none shrink-0", getBadgeStyle(order.status))}>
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
            )}

            {/* Order Invoices tab */}
            {activeTab === 'Order Invoices' && (
              <SupplierOrderInvoices />
            )}

            {/* Pagination Controls */}
            {activeTab !== 'Order Invoices' && totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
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

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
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
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SupplierOrders;