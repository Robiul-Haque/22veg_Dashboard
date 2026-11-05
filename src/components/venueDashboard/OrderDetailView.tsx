import React, { useState, useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { RateOrderModal } from './orders/RateOrderModal';
import { ReportIssueModal } from './orders/ReportIssueModal';
import { toast } from 'sonner';
import { useCreateReviewMutation } from '../../redux/features/review/reviewApi';

export interface OrderDetailItem {
  name: string;
  qty: number;
  unitPrice: number;
  total: number;
  unit?: string;
}

export interface OrderDetailViewProps {
  order: {
    id: string;
    orderNumber?: string;
    date: string;
    itemsCount: number;
    supplierName: string;
    price: number;
    status: 'confirm' | 'pending' | 'confirmed' | 'awaiting_confirmation' | 'cancelled' | 'delivery_done' | string;
    raw?: any;
    items?: OrderDetailItem[];
  };
  onBack: () => void;
  onConfirm: (id: string) => void;
  onReportIssue?: (data: { orderId: string; supplierName: string; totalCredit: number; issues: any[] }) => Promise<void> | void;
}

export const OrderDetailView: React.FC<OrderDetailViewProps> = ({ order, onBack, onConfirm, onReportIssue }) => {
  const id = order.id || order.orderNumber || (order as any).raw?.id || "";
  const orderNumber = order.orderNumber || id;
  const supplierName =
    order.supplierName ||
    (order as any).supplier ||
    order.raw?.supplier?.company?.tradingName ||
    order.raw?.supplier?.company?.companyName ||
    order.raw?.supplier?.fullName ||
    'Supplier';
  const price = typeof order.price === 'number' && !isNaN(order.price)
    ? order.price
    : Number((order as any).total || order.raw?.total || 0);

  const rawDate = order.date || (order as any).createdAt || order.raw?.createdAt;
  const date = rawDate
    ? (rawDate.includes('T') ? new Date(rawDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : rawDate)
    : 'Recent';

  const [isRateModalOpen, setIsRateModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [createReview] = useCreateReviewMutation();

  const rawStatus = (order.status || (order as any).raw?.status || 'pending').toLowerCase();
  const isConfirm = rawStatus === 'confirm' || rawStatus === 'confirmation_needed';
  const isPending = rawStatus === 'pending';
  const isAwaiting = rawStatus === 'awaiting_confirmation';
  const isCancelled = rawStatus === 'cancelled';
  const isDeliveryDone = rawStatus === 'delivery_done' || rawStatus === 'delivered';

  const handleReviewAndConfirm = async (ratings: any, comment: string) => {
    setIsRateModalOpen(false);
    const targetSupplierId = String(
      order.raw?.supplierId ||
      order.raw?.supplier?.id ||
      order.raw?.supplier?._id ||
      (order as any).supplierId ||
      ""
    );
    if (targetSupplierId) {
      try {
        await createReview({
          supplierId: targetSupplierId,
          deliveryStatus: "On Time",
          deliveryScore: Number(ratings.deliveryOnTime || 10),
          qualityScore: Number(ratings.qualityOfProducts || 10),
          experienceScore: Number(ratings.overallExperience || 10),
          comment: comment.trim() || "Delivery confirmed in good order.",
        }).unwrap();
        toast.success("Thank you! Order rating submitted successfully.");
      } catch (err: any) {
        console.warn("Failed to persist order review:", err);
      }
    }
    onConfirm(id);
  };

  // Real itemised items from backend or order items
  const items: OrderDetailItem[] = useMemo(() => {
    if (Array.isArray(order.items) && order.items.length > 0 && typeof order.items[0] === 'object') {
      return order.items;
    }
    const rawItems = order.raw?.items || (order as any).lineItems;
    if (Array.isArray(rawItems) && rawItems.length > 0) {
      return rawItems.map((it: any) => ({
        name: it.name || it.product?.name || it.productName || 'Produce Item',
        qty: Number(it.quantity || 1),
        unitPrice: Number(it.unitPrice || (it.totalPrice && it.quantity ? it.totalPrice / it.quantity : 0)),
        total: Number(it.totalPrice || Number(it.unitPrice || 0) * Number(it.quantity || 1)),
        unit: it.quantityDescription || it.product?.unit || it.unit || 'Kg',
      }));
    }
    return [
      {
        name: `${supplierName} Produce Order`,
        qty: order.itemsCount || (typeof (order as any).items === 'number' ? (order as any).items : 1),
        unitPrice: Number((price / Math.max(1, order.itemsCount || 1)).toFixed(2)),
        total: price,
        unit: 'Pack',
      },
    ];
  }, [order, price, supplierName]);

  const displayTotal = order.raw?.total ? Number(order.raw.total) : price;

  const supplierAddress =
    order.raw?.supplier?.company?.address ||
    (order.raw?.supplier?.company?.tradingName ? `${order.raw.supplier.company.tradingName} Hub` : null) ||
    'Wholesale Distribution Hub';
  const supplierCity = order.raw?.supplier?.company?.city || 'London, UK';

  const deliveryAddress =
    order.raw?.deliveryAddr ||
    order.raw?.venue?.company?.address ||
    'Primary Venue Delivery Address';

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Back Button */}
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-neutral-gray hover:text-neutral-dark transition font-semibold text-sm self-start cursor-pointer group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        <span>Back to Orders</span>
      </button>

      {/* Main Order Details Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-6 flex flex-col gap-6">

        {/* Header section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
                Order {orderNumber}
              </h2>
              {/* Badge */}
              {isConfirm ? (
                <span className="bg-[#FEF3C7] text-[#D97706] border border-[#FDE047] text-xs font-semibold px-3 py-1 rounded-full select-none">
                  Confirmation Needed
                </span>
              ) : isPending ? (
                <span className="bg-[#FEF9C3] text-[#854D0E] border border-[#FEF08A] text-xs font-semibold px-3 py-1 rounded-full select-none capitalize">
                  Pending
                </span>
              ) : isAwaiting ? (
                <span className="bg-[#FEF3C7] text-[#D97706] border border-[#FDE047] text-xs font-semibold px-3 py-1 rounded-full select-none">
                  Awaiting Confirmation
                </span>
              ) : isCancelled ? (
                <span className="bg-[#FEF2F2] text-[#EF4444] border border-[#FEE2E2] text-xs font-semibold px-3 py-1 rounded-full select-none">
                  Cancelled
                </span>
              ) : isDeliveryDone ? (
                <span className="bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] text-xs font-semibold px-3 py-1 rounded-full select-none">
                  Delivery Done
                </span>
              ) : (
                <span className="bg-[#EFF6FF] text-[#1E40AF] border border-[#DBEAFE] text-xs font-semibold px-3 py-1 rounded-full select-none capitalize">
                  Confirmed
                </span>
              )}
            </div>
            <p className="text-sm text-neutral-gray font-medium">
              Placed on {date} - {supplierName}
            </p>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="text-xl font-bold text-neutral-dark font-cormorant tracking-tight border-b border-gray-50 pb-2">
              Items ({items.length})
            </h3>
            <div className="flex flex-col gap-3">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#F9FAFB] border border-[#F4F4F4] rounded-xl p-4 sm:p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-neutral-dark text-sm sm:text-base">
                      {item.name}
                    </span>
                    <span className="text-xs text-neutral-gray font-medium">
                      {item.qty} × £{item.unitPrice.toFixed(2)} {item.unit ? `(${item.unit})` : ''}
                    </span>
                  </div>
                  <span className="font-bold text-neutral-dark text-sm sm:text-base">
                    £{item.total.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Supplier and Delivery */}
          <div className="flex flex-col gap-6">
            {/* Supplier details */}
            <div className="flex flex-col gap-3">
              <h3 className="text-xl font-bold text-neutral-dark font-cormorant tracking-tight border-b border-gray-50 pb-2">
                Supplier
              </h3>
              <div className="bg-[#F9FAFB] border border-[#F4F4F4] rounded-xl p-5 flex flex-col gap-1.5">
                <span className="font-bold text-neutral-dark text-sm sm:text-base">
                  {supplierName}
                </span>
                <span className="text-xs text-neutral-gray font-medium leading-relaxed">
                  {supplierAddress}<br />
                  {supplierCity}
                </span>
              </div>
            </div>

            {/* Delivery details */}
            <div className="flex flex-col gap-3">
              <h3 className="text-xl font-bold text-neutral-dark font-cormorant tracking-tight border-b border-gray-50 pb-2">
                Delivery
              </h3>
              <div className="bg-[#F9FAFB] border border-[#F4F4F4] rounded-xl p-5 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-neutral-gray font-semibold uppercase tracking-wider">
                    Date & Time
                  </span>
                  <span className="font-bold text-neutral-dark text-sm">
                    {date} {order.raw?.deliveryTime ? `— ${order.raw.deliveryTime}` : ''}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-neutral-gray font-semibold uppercase tracking-wider">
                    Address
                  </span>
                  <span className="font-bold text-neutral-dark text-sm">
                    {deliveryAddress}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cost Summary Section */}
        {order.raw && (
          <div className="border-t border-gray-100 pt-4 flex flex-col gap-2 max-w-sm ml-auto text-sm text-neutral-dark font-medium">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Subtotal</span>
              <span>£{Number(order.raw.subtotal || price).toFixed(2)}</span>
            </div>
            {Number(order.raw.deliveryFee || 0) > 0 && (
              <div className="flex justify-between">
                <span className="text-[#64748B]">Delivery Fee</span>
                <span>£{Number(order.raw.deliveryFee).toFixed(2)}</span>
              </div>
            )}
            {Number(order.raw.vat || 0) > 0 && (
              <div className="flex justify-between">
                <span className="text-[#64748B]">VAT</span>
                <span>£{Number(order.raw.vat).toFixed(2)}</span>
              </div>
            )}
          </div>
        )}

        {/* Total Section */}
        <div className="border-t border-gray-100 pt-6 flex items-center justify-between">
          <span className="text-xl font-bold text-neutral-dark font-cormorant tracking-tight">
            Total
          </span>
          <span className="text-3xl font-bold text-neutral-dark">
            £{displayTotal.toFixed(2)}
          </span>
        </div>

        {/* Action Buttons */}
        {(isConfirm || isAwaiting) && (
          <div className="flex items-center justify-end gap-3.5 mt-5">
            {isConfirm && (
              <button
                type="button"
                className="border border-forest-green text-forest-green hover:bg-[#F6F7F4] px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer bg-white"
                onClick={() => setIsReportModalOpen(true)}
              >
                Report issue with order
              </button>
            )}
            <button
              type="button"
              className="bg-forest-green hover:bg-forest-green-hover text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              onClick={() => {
                if (isConfirm) {
                  setIsRateModalOpen(true);
                } else {
                  onConfirm(id);
                }
              }}
            >
              {isConfirm ? "Confirm & Rate" : "Confirm Order"}
            </button>
          </div>
        )}

        <RateOrderModal
          isOpen={isRateModalOpen}
          orderId={id}
          supplierName={supplierName}
          onClose={() => setIsRateModalOpen(false)}
          onSubmit={handleReviewAndConfirm}
        />

        <ReportIssueModal
          isOpen={isReportModalOpen}
          orderId={id}
          supplierName={supplierName}
          orderDate={date}
          totalPrice={displayTotal}
          items={items}
          onClose={() => setIsReportModalOpen(false)}
          onSubmit={async (data) => {
            setIsReportModalOpen(false);
            if (onReportIssue) {
              await onReportIssue(data);
            } else {
              toast.success(`Credit request submitted for Order ${data.orderId}`);
            }
          }}
        />
      </div>
    </div>
  );
};