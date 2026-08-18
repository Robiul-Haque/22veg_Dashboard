import { useState } from "react";
import { useOrders } from "../../hooks/useOrders";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import Header from "../../components/venueDashboard/orders/Header";
import OrdersTable from "../../components/venueDashboard/orders/OrdersTable";
import Pagination from "../../components/ui/Pagination";
import { InvoicePreviewModal } from "../../components/ui/InvoicePreviewModal";
import { generateInvoicePDF, printInvoicePDF } from "../../lib/generateInvoicePDF";
import { toOrderInvoiceMock } from "../../lib/orderPdf";
import type { Order } from "../../types/order";

// Sections that expose PDF actions in the Action column (All Orders, Invoices, Credit Notes, etc.)
const PDF_TABS = ["all", "invoice", "credit", "confirm", "disputes"];

export const OrdersPage = () => {
    const { orders, search, setSearch, sortBy, setSortBy, tab, setTab, page, setPage, totalPages } = useOrders();
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    const showPdfActions = PDF_TABS.includes(tab);

    const handleConfirm = (id: string) => {
        console.log("Confirm order:", id);
    };

    const handleViewPdf = (order: Order) => {
        setSelectedOrder(order);
    };

    const handleDownloadPdf = (order: Order) => {
        generateInvoicePDF(toOrderInvoiceMock(order));
    };

    const handlePrintPdf = (order: Order) => {
        printInvoicePDF(toOrderInvoiceMock(order));
    };

    return (
        <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
            <WelcomeHeader
                userName="Sarah"
                onNotification={() => console.log("Notification")}
            />

            <Header
                search={search}
                onSearch={setSearch}
                sortBy={sortBy}
                onSort={setSortBy}
                tab={tab}
                onTab={setTab}
            />

            <OrdersTable
                orders={orders}
                onConfirm={handleConfirm}
                onViewPdf={handleViewPdf}
                onDownloadPdf={handleDownloadPdf}
                showPdfActions={showPdfActions}
                pagination={
                  totalPages > 1 && (
                    <div className="pt-4">
                      <Pagination
                        currentPage={page}
                        totalPages={totalPages}
                        onChange={setPage}
                      />
                    </div>
                  )
                }
            />

            {selectedOrder && (
                <InvoicePreviewModal
                    title={`Invoice Preview — ${selectedOrder.orderNumber}`}
                    invoice={toOrderInvoiceMock(selectedOrder)}
                    onDownload={() => handleDownloadPdf(selectedOrder)}
                    onPrint={() => handlePrintPdf(selectedOrder)}
                    onClose={() => setSelectedOrder(null)}
                />
            )}
        </div>
    );
};

export default OrdersPage;