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
import { useAppSelector } from "../../redux/hook";
import {
  useConfirmVenueOrderMutation,
  useCreateOrderCreditRequestMutation,
} from "../../redux/features/order/orderApi";
import { toast } from "sonner";
import { showErrorToast } from "../../utils/toastError";

// Sections that expose PDF actions in the Action column (All Orders, Invoices, Credit Notes, etc.)
const PDF_TABS = ["all", "invoice", "credit", "confirm", "disputes"];

export const OrdersPage = () => {
    const user = useAppSelector((state) => state.auth.user);
    const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';
    const [confirmVenueOrder] = useConfirmVenueOrderMutation();
    const [createOrderCreditRequest] = useCreateOrderCreditRequestMutation();

    const {
      orders,
      search,
      setSearch,
      sortBy,
      setSortBy,
      tab,
      setTab,
      page,
      setPage,
      totalPages,
      isLoading,
    } = useOrders();
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [detailOrder, setDetailOrder] = useState<Order | null>(null);

    const showPdfActions = PDF_TABS.includes(tab);

    const handleConfirm = (id: string) => {
        const found = orders.find(o => o.id === id || o.orderNumber === id);
        if (found) {
            const raw = found.raw;
            const rawItems = Array.isArray(raw?.items) ? raw.items : [];
            const itemisedItems = rawItems.map((it: any) => ({
                name: it.name || it.product?.name || it.productName || 'Produce Item',
                qty: Number(it.quantity || 1),
                unitPrice: Number(it.unitPrice || (it.totalPrice && it.quantity ? it.totalPrice / it.quantity : 0)),
                total: Number(it.totalPrice || Number(it.unitPrice || 0) * Number(it.quantity || 1)),
                unit: it.quantityDescription || it.product?.unit || it.unit || 'Kg',
            }));
            const formattedDate = found.createdAt ? new Date(found.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
            setDetailOrder({
                ...found,
                id: found.orderNumber || found.id,
                orderNumber: found.orderNumber || found.id,
                date: formattedDate,
                supplierName: found.supplier,
                price: Number(found.total || 0),
                itemsCount: rawItems.length || found.items,
                items: itemisedItems,
            } as any);
        }
    };

    const handleConfirmAction = async (id: string) => {
        try {
            await confirmVenueOrder(id).unwrap();
            toast.success("Order confirmed successfully!");
            setDetailOrder(null);
        } catch (err: any) {
            showErrorToast(err, "Failed to confirm order");
        }
    };

    const handleReportIssue = async (data: { orderId: string; supplierName: string; totalCredit: number; issues: any[] }) => {
        try {
            await createOrderCreditRequest({
                orderId: detailOrder?.id || data.orderId,
                itemsCount: data.issues.length,
                amount: data.totalCredit,
                lineItems: data.issues,
            }).unwrap();
            toast.success("Credit request submitted successfully!");
            setDetailOrder(null);
        } catch (err: any) {
            showErrorToast(err, "Failed to submit credit request");
        }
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
                    userName={userFirstName}
                />
                <OrderDetailView
                    order={{
                        id: detailOrder.id,
                        orderNumber: detailOrder.orderNumber,
                        date: formatDate(detailOrder.createdAt),
                        itemsCount: detailOrder.items,
                        supplierName: detailOrder.supplier,
                        price: detailOrder.total,
                        status: detailOrder.status === "Confirmation_Needed" ? "confirm" : detailOrder.status === "Delivered" ? "confirmed" : "pending",
                        raw: detailOrder.raw,
                    }}
                    onBack={() => setDetailOrder(null)}
                    onConfirm={() => handleConfirmAction(detailOrder.id)}
                    onReportIssue={handleReportIssue}
                />
            </div>
        );
    }

    return (
        <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
            <WelcomeHeader
                userName={userFirstName}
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
                isLoading={isLoading}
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