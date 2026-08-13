import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MOCK_SUPPLIER_ORDERS } from "../../data/mockSupplierOrders";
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

const TABS: TabType[] = ["All Order History", "Placed in the last 24hrs", "Delivered", "Credit Requested", "Invoices", "Credit Notes"];

const PAGE_SIZE = 5;

export const SupplierOrders: React.FC = () => {
  const [orders] = useState<SupplierOrder[]>(MOCK_SUPPLIER_ORDERS);
  const [activeTab, setActiveTab] = useState<TabType>("All Order History");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVenue, setSelectedVenue] = useState<string>("");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "price_high" | "price_low">("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<SupplierOrder | null>(null);
  const [selectedPdfOrder, setSelectedPdfOrder] = useState<SupplierOrder | null>(null);

  // Extract unique venue names from order list
  const venueNames = useMemo(() => {
    const names = orders.map((o) => o.client.name);
    return Array.from(new Set(names));
  }, [orders]);

  const handleViewPdf = (order: SupplierOrder) => {
    setSelectedPdfOrder(order);
  };

  const handleDownloadPdf = (order: SupplierOrder) => {
    generateInvoicePDF(toSupplierOrderInvoiceMock(order), { isSupplier: true });
  };

  const handlePrintPdf = (order: SupplierOrder) => {
    printInvoicePDF(toSupplierOrderInvoiceMock(order), { isSupplier: true });
  };

  // Filter orders based on active tab, venue selection, and search query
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

    // Filter by Venue Dropdown Selection
    if (selectedVenue) {
      result = result.filter((o) => o.client.name === selectedVenue);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((o) => o.orderNumber.toLowerCase().includes(q) || o.client.name.toLowerCase().includes(q) || o.placedDate.toLowerCase().includes(q));
    }

    // Sort orders
    result.sort((a, b) => {
      if (sortBy === "price_high") return b.totalPrice - a.totalPrice;
      if (sortBy === "price_low") return a.totalPrice - b.totalPrice;
      if (sortBy === "oldest") return a.id.localeCompare(b.id);
      // Default: newest
      return b.id.localeCompare(a.id);
    });

    return result;
  }, [orders, activeTab, selectedVenue, searchQuery, sortBy]);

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
                selectedVenue={selectedVenue}
                onVenueChange={(v) => {
                  setSelectedVenue(v);
                  setCurrentPage(1);
                }}
                venues={venueNames}
                showControls={activeTab !== "Invoices" && activeTab !== "Credit Notes"}
              />

              {/* Orders Table (hidden on Invoices and Credit Notes tabs) */}
              {activeTab !== "Invoices" && activeTab !== "Credit Notes" && (
                <SupplierOrdersTable
                  orders={displayedOrders}
                  onSelectOrder={setSelectedOrder}
                  onViewPdf={handleViewPdf}
                  onDownloadPdf={handleDownloadPdf}
                />
              )}

              {/* Order Invoices tab */}
              {activeTab === "Invoices" && <SupplierOrderInvoices />}

              {/* Credit Notes tab */}
              {activeTab === "Credit Notes" && <SupplierOrderCreditNotes />}

              {/* Pagination Controls */}
              {activeTab !== "Invoices" && activeTab !== "Credit Notes" && totalPages > 1 && (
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