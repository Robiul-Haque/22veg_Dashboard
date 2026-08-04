import React from "react";
import { MOCK_INVOICE, type InvoiceMock } from "../../data/mockHelpSupport";

interface InvoiceProps {
  invoice?: InvoiceMock;
  isSupplier?: boolean;
}

export const Invoice: React.FC<InvoiceProps> = ({ invoice = MOCK_INVOICE, isSupplier = false }) => {
  const fmt = (n: number) =>
    `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const safeItems =
    invoice.items && invoice.items.length > 0
      ? invoice.items
      : MOCK_INVOICE.items;
  const safeSubtotal =
    invoice.subtotal || safeItems.reduce((acc, item) => acc + item.amount, 0);
  const safeDelivery = invoice.delivery ?? 600;
  const safeDiscount = invoice.discount ?? 0;
  const safeNetSubtotal = Math.max(0, safeSubtotal - safeDiscount);
  const safeVatRate = invoice.vatRate ?? 0.1;
  const safeVatAmount = Math.round(safeNetSubtotal * safeVatRate * 100) / 100;
  const safeTotal = safeNetSubtotal + safeDelivery + safeVatAmount;

  if (isSupplier) {
    return (
      <div className="w-[595px] min-h-[842px] p-[32px] bg-white font-['Inter',sans-serif] text-[#111827] flex flex-col justify-between box-border rounded-lg shadow-sm border border-gray-100 mx-auto relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#013220]" />

        <div className="flex flex-col gap-5 w-full">
          {/* Header Row */}
          <div className="flex justify-between items-start w-full pb-3 border-b border-gray-100">
            <img src="/Icon/Logo.png" alt="22 Veg Logo" className="w-[150px] h-[50px] object-contain" />
            <div className="flex flex-col items-end">
              <span className="bg-[#013220] text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wide uppercase mb-1">
                Supplier Invoice Record
              </span>
              <span className="font-bold text-[#111827] text-sm">
                {invoice.invoiceNumber || "123456"}
              </span>
            </div>
          </div>

          {/* Meta Information */}
          {(invoice.orderNumber || invoice.date || invoice.deliveryDate || invoice.status) && (
            <div className="flex flex-wrap items-center gap-4 w-full text-xs font-medium text-[#4B5563] bg-[#F9FAFB] p-2.5 rounded-lg border border-gray-100">
              {invoice.orderNumber && (
                <span>Order: <strong className="text-[#111827]">{invoice.orderNumber}</strong></span>
              )}
              {invoice.date && (
                <span>Date: <strong className="text-[#111827]">{invoice.date}</strong></span>
              )}
              {invoice.deliveryDate && (
                <span>Delivery: <strong className="text-[#111827]">{invoice.deliveryDate}</strong></span>
              )}
              {invoice.status && (
                <span>Status: <strong className="text-[#013220]">{invoice.status}</strong></span>
              )}
            </div>
          )}

          {/* Addresses */}
          <div className="grid grid-cols-2 gap-4 w-full">
            <div className="flex flex-col gap-1 text-xs bg-[#FAFAFA] p-3 rounded-lg border border-gray-100">
              <span className="font-bold text-[#013220] text-[11px] uppercase tracking-wider">Supplier (From)</span>
              <span className="font-bold text-[#111827] text-sm">{invoice.from?.company || "T&J Wholesale"}</span>
              <span className="font-normal text-[#6B7280]">{invoice.from?.address1 || "Unit 8"} {invoice.from?.address2 || ""}</span>
            </div>
            <div className="flex flex-col gap-1 text-xs bg-[#FAFAFA] p-3 rounded-lg border border-gray-100">
              <span className="font-bold text-[#013220] text-[11px] uppercase tracking-wider">Venue (Deliver To)</span>
              <span className="font-bold text-[#111827] text-sm">{invoice.to?.name || "Customer Venue"}</span>
              <span className="font-normal text-[#6B7280]">{invoice.to?.address1 || ""} {invoice.to?.address2 || ""}</span>
            </div>
          </div>

          {/* Items Table */}
          <div className="w-full">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#F3F4F6] text-[11px] font-bold text-[#374151] uppercase">
                  <th className="py-2 px-2 text-left">Product</th>
                  <th className="py-2 px-2 text-left">Unit</th>
                  <th className="py-2 px-2 text-right">Price</th>
                  <th className="py-2 px-2 text-center">Qty</th>
                  <th className="py-2 px-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {safeItems.map((item, idx) => (
                  <tr key={idx} className="text-xs">
                    <td className="py-2.5 px-2 font-semibold text-[#111827] text-left">{item.product}</td>
                    <td className="py-2.5 px-2 font-normal text-[#4B5563] text-left">{item.unit}</td>
                    <td className="py-2.5 px-2 font-semibold text-[#111827] text-right">{fmt(item.price)}</td>
                    <td className="py-2.5 px-2 font-normal text-[#111827] text-center">{item.qty}</td>
                    <td className="py-2.5 px-2 font-bold text-[#013220] text-right">{fmt(item.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals Box */}
          <div className="flex flex-col gap-1.5 w-60 ml-auto bg-[#FAFAFA] p-3 rounded-lg border border-gray-100 text-xs">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-[#6B7280]">Subtotal</span>
              <span className="font-semibold text-[#111827]">{fmt(safeSubtotal)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-semibold text-[#6B7280]">Delivery</span>
              <span className="font-semibold text-[#111827]">{fmt(safeDelivery)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-semibold text-[#6B7280]">VAT ({safeVatRate * 100}%)</span>
              <span className="font-semibold text-[#111827]">{fmt(safeVatAmount)}</span>
            </div>
            <div className="flex justify-between items-center bg-[#013220] text-white p-2 rounded mt-1 font-bold">
              <span>Total Amount</span>
              <span className="text-sm">{fmt(safeTotal)}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="w-full text-center pt-4 border-t border-gray-100 text-[11px] font-medium text-[#9CA3AF]">
          22 Veg — Official Supplier Dispatch Record
        </div>
      </div>
    );
  }

  return (
    <div className="w-[595px] min-h-[842px] p-[32px] bg-white font-['Inter',sans-serif] text-[#111827] flex flex-col justify-between box-border rounded-lg shadow-sm border border-gray-100 mx-auto">
      {/* ── Top Main Content Wrapper ── */}
      <div className="flex flex-col gap-8 w-full">
        {/* ── Header Row ── */}
        <div className="flex justify-between items-center w-full pb-2">
          {/* Logo */}
          <img
            src="/Icon/Logo.png"
            alt="22 Veg Logo"
            className="w-[171px] h-[58px] object-contain"
          />

          {/* Invoice Title & Meta */}
          <div className="flex items-center gap-1.5 text-base">
            <span className="font-bold text-[#013220] tracking-wide uppercase">
              INVOICE
            </span>
            <span className="font-semibold text-[#4B5563]">
              - {invoice.invoiceNumber || "123456"} -{" "}
              {invoice.date || "20/02/2026"}
            </span>
          </div>
        </div>

        {/* ── Order Meta (order number / delivery date / status) ── */}
        {(invoice.orderNumber || invoice.deliveryDate || invoice.status) && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 w-full pt-1 text-xs font-semibold text-[#4B5563]">
            {invoice.orderNumber && (
              <span>
                Order:{" "}
                <span className="text-[#111827]">{invoice.orderNumber}</span>
              </span>
            )}
            {invoice.deliveryDate && (
              <span>
                Delivery:{" "}
                <span className="text-[#111827]">{invoice.deliveryDate}</span>
              </span>
            )}
            {invoice.status && (
              <span>
                Status:{" "}
                <span className="font-bold text-[#013220]">
                  {invoice.status}
                </span>
              </span>
            )}
          </div>
        )}

        {/* ── Address Block (From / To) ── */}
        <div className="grid grid-cols-2 gap-12 w-full pt-2">
          {/* From */}
          <div className="flex flex-col gap-1 text-xs">
            <span className="font-bold text-[#111827]">From:</span>
            <span className="font-semibold text-[#4B5563] pt-0.5">
              {invoice.from?.company || "T&J Wholesale"}
            </span>
            <span className="font-normal text-[#6B7280]">
              {invoice.from?.address1 || "Unit 8"}
            </span>
            <span className="font-normal text-[#6B7280]">
              {invoice.from?.address2 || "New Covent Garden London SW2"}
            </span>
          </div>

          {/* To */}
          <div className="flex flex-col gap-1 text-xs">
            <span className="font-bold text-[#111827]">To:</span>
            <span className="font-semibold text-[#4B5563] pt-0.5">
              {invoice.to?.name || ""}
            </span>
            <span className="font-normal text-[#6B7280]">
              {invoice.to?.address1 || ""}
            </span>
            <span className="font-normal text-[#6B7280]">
              {invoice.to?.address2 || ""}
            </span>
          </div>
        </div>

        {/* ── Table Section ── */}
        <div className="w-full pt-4">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-[10px] font-semibold text-[#6B7280]">
                <th className="py-2 text-left font-semibold">Product</th>
                <th className="py-2 text-left font-semibold">Category</th>
                <th className="py-2 text-left font-semibold">Unit</th>
                <th className="py-2 text-right font-semibold">Price</th>
                <th className="py-2 text-center font-semibold">Qty</th>
                <th className="py-2 text-right font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {safeItems.map((item, idx) => (
                <tr key={idx} className="text-xs">
                  <td className="py-3 font-semibold text-[#111827] text-left">
                    {item.product}
                  </td>
                  <td className="py-3 font-normal text-[#374151] text-left">
                    {item.category}
                  </td>
                  <td className="py-3 font-normal text-[#374151] text-left">
                    {item.unit}
                  </td>
                  <td className="py-3 font-semibold text-[#111827] text-right">
                    {fmt(item.price)}
                  </td>
                  <td className="py-3 font-normal text-[#111827] text-center">
                    {item.qty}
                  </td>
                  <td className="py-3 font-semibold text-[#111827] text-right">
                    {fmt(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Faint Divider under table */}
          <div className="w-full border-b border-gray-200 mt-1" />
        </div>

        {/* ── Totals Section ── */}
        <div className="flex flex-col gap-2.5 w-full pt-2 text-xs">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-[#6B7280]">Subtotal</span>
            <span className="font-semibold text-[#111827]">
              {fmt(safeSubtotal)}
            </span>
          </div>

          {invoice.discount !== undefined && (
            <div className="flex justify-between items-center">
              <span className="font-semibold text-[#6B7280]">Discount</span>
              <span className="font-semibold text-[#111827]">
                {fmt(safeDiscount)}
              </span>
            </div>
          )}

          <div className="flex justify-between items-center">
            <span className="font-semibold text-[#6B7280]">Delivery</span>
            <span className="font-semibold text-[#111827]">
              {fmt(safeDelivery)}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-semibold text-[#6B7280]">
              VAT ({safeVatRate * 100}%)
            </span>
            <span className="font-semibold text-[#111827]">
              {fmt(safeVatAmount)}
            </span>
          </div>

          {/* Divider before Total */}
          <div className="w-full border-b border-gray-200 my-1" />

          {/* Final Total */}
          <div className="flex justify-between items-center text-sm pt-1">
            <div className="flex items-center gap-1">
              <span className="font-bold text-[#111827]">Total</span>
              <span className="font-bold text-[#6B7280]">(GBP)</span>
            </div>
            <span className="font-bold text-[#013220] text-base">
              {fmt(safeTotal)}
            </span>
          </div>
        </div>
      </div>

      {/* ── Footer Section (Pinned to absolute bottom, no bottom border) ── */}
      <div className="w-full text-center pt-8 pb-2 text-[10px] sm:text-xs font-semibold text-[#6B7280]">
        {invoice.bankDetails ||
          "TU Wholesale Ltd Bank Account 1234 5678 Sort Code 20 20 20"}
      </div>
    </div>
  );
};

export default Invoice;

