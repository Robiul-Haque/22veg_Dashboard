import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, AlertCircle } from "lucide-react";
import type { SupplierOrder, TabType } from "../../types/supplierOrder";
import { OrderHeader } from "./OrderHeader";
import { OrderTabsBar } from "./OrderTabsBar";
import { SupplierOrdersTable } from "./SupplierOrdersTable";
import { SupplierOrderDetail } from "./SupplierOrderDetail";
import { SupplierOrderInvoices } from "./SupplierOrderInvoices";
import { SupplierOrderCreditNotes } from "./SupplierOrderCreditNotes";
import { Pagination } from "../ui/Pagination";
import { InvoicePreviewModal } from "../ui/InvoicePreviewModal";
import { generateInvoicePDF, printInvoicePDF } from "../../lib/generateInvoicePDF";
import { toSupplierOrderInvoiceMock } from "../../lib/orderPdf";
import { useGetSupplierOrdersQuery } from "../../redux/features/order/orderApi";
import { mapBackendOrderToSupplierOrder } from "../../types/order";

const TABS: TabType[] = ["All Order History", "Placed in the last 24hrs", "Delivered", "Credit Requested", "Invoices", "Credit Notes"];

const PAGE_SIZE = 5;

export const SupplierOrders: React.FC = () => {
  // Query live orders from backend
  const { data: ordersResponse, isLoading, error, refetch } = useGetSupplierOrdersQuery({ limit: 100 });

  const orders: SupplierOrder[] = useMemo(() => {
    if (!ordersResponse?.data) return [];
    return ordersResponse.data.map(mapBackendOrderToSupplierOrder);
  }, [ordersResponse]);

  const [activeTab, setActiveTab] = useState<TabType>("All Order History");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "price_high" | "price_low">("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<SupplierOrder | null>(null);
  const [selectedPdfOrder, setSelectedPdfOrder] = useState<SupplierOrder | null>(null);

  const handleViewPdf = (order: SupplierOrder) => setSelectedPdfOrder(order);
  const handleDownloadPdf = (order: SupplierOrder) => generateInvoicePDF(toSupplierOrderInvoiceMock(order), { isSupplier: true });
  const handlePrintPdf = (order: SupplierOrder) => printInvoicePDF(toSupplierOrderInvoiceMock(order), { isSupplier: true });

  const parseOrderDate = (order: SupplierOrder) => {
    if (order.placedTime) {
      const parts = order.placedTime.split(' on ');
      if (parts.length === 2 && parts[1]) {
        const [day, month, year] = parts[1].split('/');
        if (day && month && year) return new Date(`${year}-${month}-${day}`).getTime();
      }
    }
    const time = order.placedDate ? new Date(order.placedDate).getTime() : 0;
    return isNaN(time) ? 0 : time;
  };

  // Filter orders based on active tab and search query
  const filteredOrders = useMemo(() => {
    let result = [...orders];

    // Order Invoices and Credit Notes tabs are rendered separately
    if (activeTab === "Invoices" || activeTab === "Credit Notes") return [];

    // Filter by Tab
    if (activeTab === "Placed in the last 24hrs") {
      result = result.filter((o) => o.status === "Placed in the last 24hrs");
    } else if (activeTab === "Delivered") {
      result = result.filter((o) => o.status === "Delivered");
    } else if (activeTab === "Credit Requested") {
      result = result.filter((o) => o.status === "Credit Requested");
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (o) =>
          (o.orderNumber && o.orderNumber.toLowerCase().includes(q)) ||
          (o.client?.name && o.client.name.toLowerCase().includes(q)) ||
          (o.placedDate && o.placedDate.toLowerCase().includes(q)) ||
          (o.items && o.items.some((it) => it.name && it.name.toLowerCase().includes(q)))
      );
    }

    result.sort((a, b) => {
      if (sortBy === "price_high") return b.totalPrice - a.totalPrice;
      if (sortBy === "price_low") return a.totalPrice - b.totalPrice;
      if (sortBy === "oldest") return parseOrderDate(a) - parseOrderDate(b);
      return parseOrderDate(b) - parseOrderDate(a);
    });

    return result;
  }, [orders, activeTab, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));
  const displayedOrders = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredOrders.slice(start, start + PAGE_SIZE);
  }, [filteredOrders, currentPage]);

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  return (
    <>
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
            <section className="bg-white rounded-3xl p-4 sm:p-6 flex flex-col gap-6 border border-[#F4F4F4] shadow-xs">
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
                showControls={activeTab !== "Invoices" && activeTab !== "Credit Notes"}
              />

              {/* Loading State */}
              {isLoading && (
                <div className="py-20 flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 text-forest-green animate-spin" />
                  <p className="font-cormorant text-sm text-[#64748B]">Loading orders...</p>
                </div>
              )}

              {/* Error State */}
              {!isLoading && error && (
                <div className="py-12 flex flex-col items-center justify-center gap-3">
                  <AlertCircle className="w-8 h-8 text-red-500" />
                  <p className="font-cormorant text-sm text-red-600">Failed to load orders from the server.</p>
                  <button
                    onClick={() => refetch()}
                    className="px-4 py-2 bg-forest-green text-white text-xs font-semibold rounded-xl hover:bg-forest-green-hover transition"
                  >
                    Try Again
                  </button>
                </div>
              )}

              {/* Orders Table (hidden on Invoices and Credit Notes tabs) */}
              {!isLoading && !error && activeTab !== "Invoices" && activeTab !== "Credit Notes" && (
                <SupplierOrdersTable
                  orders={displayedOrders}
                  onSelectOrder={setSelectedOrder}
                  onViewPdf={handleViewPdf}
                  onDownloadPdf={handleDownloadPdf}
                />
              )}

              {/* Order Invoices tab */}
              {!isLoading && activeTab === "Invoices" && <SupplierOrderInvoices />}

              {/* Credit Notes tab */}
              {!isLoading && activeTab === "Credit Notes" && <SupplierOrderCreditNotes />}

              {/* Pagination Controls */}
              {!isLoading && !error && activeTab !== "Invoices" && activeTab !== "Credit Notes" && totalPages > 1 && (
                <div className="pt-4">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onChange={setCurrentPage}
                  />
                </div>
              )}
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PDF Preview Modal */}
      {selectedPdfOrder && (
        <InvoicePreviewModal
          title={`Order PDF Preview — ${selectedPdfOrder.orderNumber}`}
          invoice={toSupplierOrderInvoiceMock(selectedPdfOrder)}
          isSupplier={true}
          onDownload={() => handleDownloadPdf(selectedPdfOrder)}
          onPrint={() => handlePrintPdf(selectedPdfOrder)}
          onClose={() => setSelectedPdfOrder(null)}
        />
      )}
    </>
  );
};

export default SupplierOrders;