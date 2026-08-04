import React from "react";
import { MOCK_INVOICE, type InvoiceMock } from "../../data/mockHelpSupport";

interface InvoiceProps {
  invoice?: InvoiceMock;
}

export const Invoice: React.FC<InvoiceProps> = ({ invoice = MOCK_INVOICE }) => {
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
