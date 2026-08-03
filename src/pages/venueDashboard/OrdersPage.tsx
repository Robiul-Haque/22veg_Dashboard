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

// Sections that expose the View PDF / Download PDF actions in the Action column
const PDF_TABS = ["all", "invoice", "credit"];

export const OrdersPage = () => {
    const { orders, search, setSearch, sortBy, setSortBy, tab, setTab, page, setPage, totalPages } = useOrders();
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    const showPdfActions = PDF_TABS.includes(tab);

    const handleView = (id: string) => {
        console.log("View", id);
    };

    const handleConfirm = (id: string) => {
        console.log("Confirm", id);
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
        <div className="space-y-8">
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
                onView={handleView}
                onConfirm={handleConfirm}
                onViewPdf={handleViewPdf}
                onDownloadPdf={handleDownloadPdf}
                showPdfActions={showPdfActions}
            />

            <Pagination
                currentPage={page}
                totalPages={totalPages}
                onChange={setPage}
                className="mt-8"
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