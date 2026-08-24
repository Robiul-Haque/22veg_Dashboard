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
import { OrderDetailView } from "../../components/venueDashboard/OrderDetailView";
import { formatDate } from "../../utils/orderHelpers";

// Sections that expose PDF actions in the Action column (All Orders, Invoices, Credit Notes, etc.)
const PDF_TABS = ["all", "invoice", "credit", "confirm", "disputes"];

export const OrdersPage = () => {
    const { orders, search, setSearch, sortBy, setSortBy, tab, setTab, page, setPage, totalPages } = useOrders();
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [detailOrder, setDetailOrder] = useState<Order | null>(null);

    const showPdfActions = PDF_TABS.includes(tab);

    const handleConfirm = (id: string) => {
        const found = orders.find(o => o.id === id || o.orderNumber === id);
        if (found) setDetailOrder(found);
    };

    const handleViewPdf = (order: Order) => {
        setSelectedOrder(order);
    };

    const handleDownloadPdf = (order: Order) => {
        const isCredit = tab === "credit";
        generateInvoicePDF(toOrderInvoiceMock(order, isCredit), {
            documentTitle: isCredit ? "CREDIT NOTE" : "INVOICE",
        });
    };

    const handlePrintPdf = (order: Order) => {
        const isCredit = tab === "credit";
        printInvoicePDF(toOrderInvoiceMock(order, isCredit), {
            documentTitle: isCredit ? "CREDIT NOTE" : "INVOICE",
        });
    };

    if (detailOrder) {
        return (
            <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
                <WelcomeHeader
                    userName="Sarah"
                />
                <OrderDetailView
                    order={{
                        id: detailOrder.orderNumber,
                        date: formatDate(detailOrder.createdAt),
                        itemsCount: detailOrder.items,
                        supplierName: detailOrder.supplier,
                        price: detailOrder.total,
                        status: detailOrder.status === "Confirmation_Needed" ? "confirm" : detailOrder.status === "Delivered" ? "confirmed" : "pending",
                    }}
                    onBack={() => setDetailOrder(null)}
                    onConfirm={() => {
                        detailOrder.status = "Delivered";
                        setDetailOrder(null);
                    }}
                />
            </div>
        );
    }

    return (
        <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
            <WelcomeHeader
                userName="Sarah"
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
                onClick={(order) => setDetailOrder(order)}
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
                    title={`${tab === "credit" ? "Credit Note" : "Invoice"} Preview — ${selectedOrder.orderNumber}`}
                    invoice={toOrderInvoiceMock(selectedOrder, tab === "credit")}
                    onDownload={() => handleDownloadPdf(selectedOrder)}
                    onPrint={() => handlePrintPdf(selectedOrder)}
                    onClose={() => setSelectedOrder(null)}
                />
            )}
        </div>
    );
};

export default OrdersPage;