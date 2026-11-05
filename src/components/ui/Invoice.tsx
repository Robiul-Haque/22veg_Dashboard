import React from "react";
import { MOCK_INVOICE, type InvoiceMock } from "../../data/mockHelpSupport";

interface InvoiceProps {
  invoice?: InvoiceMock;
  isSupplier?: boolean;
}

export const Invoice: React.FC<InvoiceProps> = ({ invoice = MOCK_INVOICE }) => {
  const fmt = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const isCreditNote = Boolean(
    invoice.isCreditNote ||
    invoice.documentTitle === "CREDIT NOTE" ||
    invoice.status?.toLowerCase().includes("credit note") ||
    invoice.invoiceNumber?.startsWith("CN-")
  );

  const supplierCompany = invoice.from?.company || "T&J Wholesale";
  const supplierEmail =
    invoice.statementData?.contactEmail ||
    `accounts@${supplierCompany.toLowerCase().replace(/[^a-z0-9]/g, "") || "supplier"}.co.uk`;
  const supplierPhone = invoice.statementData?.contactPhone || "020 7123 4567";
  const supplierBank =
    invoice.bankDetails && !invoice.bankDetails.includes("T&J Wholesale")
      ? invoice.bankDetails
      : `${supplierCompany} Ltd Bank Account 1234 5678 Sort Code 20 20 20`;

  if (invoice.isStatement) {
    const rows = invoice.statementData?.rows || [
      { date: "02/01/2026", invoiceNo: "No12345", purchaseOrder: "PO - 56321", total: 125.00 },
      { date: "03/01/2026", invoiceNo: "No12346", purchaseOrder: "PO - 56322", total: 150.00 },
      { date: "04/01/2026", invoiceNo: "No12347", purchaseOrder: "PO - 56323", total: 175.00 },
      { date: "05/01/2026", invoiceNo: "No12348", purchaseOrder: "PO - 56324", total: 125.00 },
      { date: "05/01/2026", invoiceNo: "No12349 CR", purchaseOrder: "PO - 56324", total: -25.00, isCredit: true },
    ];

    const statementTotal = rows.reduce((acc, row) => acc + (Number(row.total) || 0), 0);
    const formattedStatementTotal =
      statementTotal < 0
        ? `-£${Math.abs(statementTotal).toFixed(2)}`
        : `£${statementTotal.toFixed(2)}`;

    return (
      <div className="w-148.75 min-h-210.5 p-11 bg-white font-['Georgia',serif] text-[#111827] flex flex-col justify-between box-border rounded-lg shadow-sm border border-gray-100 mx-auto text-left relative">
        <div className="flex flex-col gap-8 w-full">
          {/* Header Row */}
          <div className="flex justify-between items-start w-full">
            <img src="/Icon/Logo.png" alt="22 Veg Logo" className="w-35 h-12 object-contain" />
            <div className="flex flex-col items-end text-right font-['Georgia',serif] leading-snug">
              <span className="font-bold text-[#111827] text-sm">{supplierCompany}</span>
              <span className="font-bold text-[#111827] text-sm">{invoice.from?.address1 || "Unit 8"}</span>
              <span className="font-bold text-[#111827] text-sm">{invoice.from?.address2 || "New Covent Garden"}</span>
              <span className="font-bold text-[#111827] text-sm">London SW2...</span>
            </div>
          </div>

          {/* Title Section */}
          <div className="flex flex-col items-center justify-center text-center my-2 font-['Georgia',serif]">
            <h1 className="text-xl font-bold tracking-wider text-[#111827] uppercase">STATEMENT</h1>
            <p className="text-base font-normal text-[#111827] mt-1.5">
              {invoice.statementData?.dateRange || "01/01/2026 - 31/01/2026"}
            </p>
          </div>

          {/* Recipient TO: Block */}
          <div className="flex flex-col gap-0.5 text-sm font-['Georgia',serif] leading-snug">
            <span className="font-bold text-[#111827]">TO:</span>
            <span className="font-bold text-[#111827]">{invoice.to?.name || "Alice Chef"}</span>
            <span className="font-bold text-[#111827]">{invoice.to?.address1 || "92-96 De Beauvoire Road"}</span>
            <span className="font-bold text-[#111827]">{invoice.to?.address2 || "London N1 4EN"}</span>
          </div>

          {/* Statement Table */}
          <div className="w-full mt-6 font-['Georgia',serif]">
            <table className="table-fixed w-full border-collapse">
              <colgroup>
                <col className="w-[25%]" />
                <col className="w-[25%]" />
                <col className="w-[30%]" />
                <col className="w-[20%]" />
              </colgroup>
              <thead>
                <tr className="text-sm font-bold text-[#111827]">
                  <th className="py-2.5 text-left font-bold whitespace-nowrap">Date</th>
                  <th className="py-2.5 text-left font-bold whitespace-nowrap">Invoice No</th>
                  <th className="py-2.5 text-left font-bold whitespace-nowrap">Purchase Order</th>
                  <th className="py-2.5 text-right font-bold whitespace-nowrap">Invoice/Credit Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-transparent">
                {rows.map((row, idx) => {
                  const isCR = row.isCredit || row.total < 0 || row.invoiceNo.includes("CR");
                  const textColor = isCR ? "text-[#FF3B30]" : "text-[#111827]";
                  const formattedTotal = row.total < 0 ? `-£${Math.abs(row.total).toFixed(2)}` : `£${row.total.toFixed(2)}`;

                  return (
                    <tr key={idx} className={`text-sm ${textColor}`}>
                      <td className="py-1.5 text-left font-bold whitespace-nowrap">{row.date}</td>
                      <td className="py-1.5 text-left font-normal whitespace-nowrap">{row.invoiceNo}</td>
                      <td className="py-1.5 text-left font-normal truncate" title={row.purchaseOrder}>{row.purchaseOrder}</td>
                      <td className="py-1.5 text-right font-normal whitespace-nowrap">{formattedTotal}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#111827]">
                  <td colSpan={3} className="pt-3 pb-1 text-left font-bold text-sm text-[#111827]">
                    Total
                  </td>
                  <td className="pt-3 pb-1 text-right font-bold text-sm text-[#013220]">
                    {formattedStatementTotal}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Footer Section */}
        <div className="flex flex-col items-center justify-center text-center gap-2 pt-16 pb-2 font-['Georgia',serif] text-xs text-[#374151] leading-relaxed">
          <p className="font-medium text-[#111827]">
            {supplierBank}
          </p>
          <p className="font-medium text-[#111827]">
            Payment terms 30 days or on 15th of each month
          </p>
          <p className="font-medium text-[#111827] mt-2">
            Thank you for your business. For invoice queries please contact:{" "}
            <a href={`mailto:${supplierEmail}`} className="text-[#2563EB] underline font-normal">
              {supplierEmail}
            </a>{" "}
            {supplierPhone}
          </p>
          <p className="font-medium text-[#6B7280] mt-2">
            Generated through the 22Veg platform on behalf of {supplierCompany} Ltd.
          </p>
        </div>
      </div>
    );
  }

  const safeItems =
    invoice.items && invoice.items.length > 0
      ? invoice.items
      : MOCK_INVOICE.items;
  const rawSubtotal = Math.abs(
    invoice.subtotal > 1000
      ? invoice.subtotal / 100
      : (invoice.subtotal || safeItems.reduce((acc, item) => acc + Math.abs(item.amount), 0))
  );
  const safeSubtotal = rawSubtotal;
  const isSubscription = Boolean(
    invoice.isSubscription ||
    invoice.documentTitle?.includes("SUBSCRIPTION") ||
    invoice.status?.toLowerCase().includes("subscription") ||
    invoice.is22VegInvoice
  );
  const safeDelivery = (isCreditNote || isSubscription || invoice.is22VegInvoice)
    ? 0
    : ((invoice.delivery ?? 6) > 50 ? invoice.delivery / 100 : (invoice.delivery ?? 6));
  const safeDiscount = isCreditNote ? 0 : (invoice.discount ?? 0);
  const safeNetSubtotal = Math.max(0, safeSubtotal - safeDiscount);
  const safeVatRate = isCreditNote ? 0 : (invoice.vatRate ?? 0.1);
  const safeVatAmount = Math.round(safeNetSubtotal * safeVatRate * 100) / 100;
  const safeTotal = safeNetSubtotal + safeDelivery + safeVatAmount;

  const docHeaderTitle = isCreditNote ? "CREDIT NOTE" : (invoice.documentTitle || "INVOICE");

  // ── Standard Document Rendering (Product, Unit, Price, Qty, Amount) ──
  return (
    <div className="w-148.75 min-h-210.5 p-11 bg-white font-['Georgia',serif] text-[#111827] flex flex-col justify-between box-border rounded-lg shadow-sm border border-gray-100 mx-auto text-left relative">
      <div className="flex flex-col gap-8 w-full">
        {/* Header Row */}
        <div className="flex justify-between items-start w-full">
          <img src="/Icon/Logo.png" alt="22 Veg Logo" className="w-35 h-12 object-contain" />
          <div className="flex flex-col items-end text-right font-['Georgia',serif] leading-snug">
            <span className="font-bold text-[#111827] text-sm">{supplierCompany}</span>
            <span className="font-bold text-[#111827] text-sm">{invoice.from?.address1 || "Unit 8"}</span>
            <span className="font-bold text-[#111827] text-sm">{invoice.from?.address2 || "New Covent Garden"}</span>
            <span className="font-bold text-[#111827] text-sm">London SW2...</span>
          </div>
        </div>

        {/* Title Section */}
        <div className="flex flex-col items-center justify-center text-center my-2 font-['Georgia',serif]">
          <h1 className="text-xl font-bold tracking-wider text-[#111827] uppercase">{docHeaderTitle}</h1>
          <p className="text-base font-normal italic text-[#111827] mt-1.5">
            {invoice.invoiceNumber ? `No: ${invoice.invoiceNumber}` : ""} {invoice.date ? `• Date: ${invoice.date}` : ""} {invoice.orderNumber ? `• Order: ${invoice.orderNumber}` : ""}
          </p>
        </div>

        {/* Recipient TO: Block */}
        <div className="flex flex-col gap-0.5 text-sm font-['Georgia',serif] leading-snug">
          <span className="font-bold text-[#111827]">TO:</span>
          <span className="font-bold text-[#111827]">{invoice.to?.name || "Customer Venue"}</span>
          <span className="font-bold text-[#111827]">{invoice.to?.address1 || "92-96 De Beauvoire Road"}</span>
          {invoice.to?.address2 && <span className="font-bold text-[#111827]">{invoice.to.address2}</span>}
        </div>

        {/* Items Table */}
        <div className="w-full mt-4 font-['Georgia',serif]">
          {invoice.hasRefInvoice || safeItems.some((item) => Boolean(item.refInvoice && item.refInvoice.trim())) ? (
            /* 3-Column Table: Product - Ref. Invoice - Amount (For Supplier Commission, etc.) */
            <table className="table-fixed w-full border-collapse">
              <colgroup>
                <col className="w-[45%]" />
                <col className="w-[30%]" />
                <col className="w-[25%]" />
              </colgroup>
              <thead>
                <tr className="text-sm font-bold text-[#111827]">
                  <th className="py-2.5 text-left font-bold whitespace-nowrap">Product</th>
                  <th className="py-2.5 text-left font-bold whitespace-nowrap">Ref. Invoice</th>
                  <th className="py-2.5 text-right font-bold whitespace-nowrap">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-transparent">
                {safeItems.map((item, idx) => {
                  const amountVal = Math.abs(item.amount);

                  return (
                    <tr key={idx} className="text-sm text-[#111827]">
                      <td className="py-1.5 text-left font-semibold truncate" title={item.product}>{item.product}</td>
                      <td className="py-1.5 text-left font-normal whitespace-nowrap">{item.refInvoice || "—"}</td>
                      <td className="py-1.5 text-right font-semibold whitespace-nowrap">{fmt(amountVal)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : invoice.isSubscription || invoice.is22VegInvoice ? (
            /* 2-Column Table: Product - Amount (For Subscriptions, removing Category/Unit/Qty repetition) */
            <table className="table-fixed w-full border-collapse">
              <colgroup>
                <col className="w-[75%]" />
                <col className="w-[25%]" />
              </colgroup>
              <thead>
                <tr className="text-sm font-bold text-[#111827]">
                  <th className="py-2.5 text-left font-bold whitespace-nowrap">Product</th>
                  <th className="py-2.5 text-right font-bold whitespace-nowrap">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-transparent">
                {safeItems.map((item, idx) => {
                  const amountVal = Math.abs(item.amount);

                  return (
                    <tr key={idx} className="text-sm text-[#111827]">
                      <td className="py-1.5 text-left font-semibold truncate" title={item.product}>{item.product}</td>
                      <td className="py-1.5 text-right font-semibold whitespace-nowrap">{fmt(amountVal)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            /* Standard 5-Column Table: Product - Unit - Price - Qty - Amount (For Produce Orders) */
            <table className="table-fixed w-full border-collapse">
              <colgroup>
                <col className="w-[40%]" />
                <col className="w-[18%]" />
                <col className="w-[16%]" />
                <col className="w-[10%]" />
                <col className="w-[16%]" />
              </colgroup>
              <thead>
                <tr className="text-sm font-bold text-[#111827]">
                  <th className="py-2.5 text-left font-bold whitespace-nowrap">Product</th>
                  <th className="py-2.5 text-left font-bold whitespace-nowrap">Unit</th>
                  <th className="py-2.5 text-right font-bold whitespace-nowrap">Price</th>
                  <th className="py-2.5 text-center font-bold whitespace-nowrap">Qty</th>
                  <th className="py-2.5 text-right font-bold whitespace-nowrap">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-transparent">
                {safeItems.map((item, idx) => {
                  const priceVal = Math.abs(item.price ?? item.amount);
                  const amountVal = Math.abs(item.amount);

                  return (
                    <tr key={idx} className="text-sm text-[#111827]">
                      <td className="py-1.5 text-left font-semibold truncate" title={item.product}>{item.product}</td>
                      <td className="py-1.5 text-left font-normal whitespace-nowrap">{item.unit || "kg"}</td>
                      <td className="py-1.5 text-right font-normal whitespace-nowrap">{fmt(priceVal)}</td>
                      <td className="py-1.5 text-center font-normal whitespace-nowrap">{item.qty ?? 1}</td>
                      <td className="py-1.5 text-right font-semibold whitespace-nowrap">{fmt(amountVal)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Totals Summary */}
        <div className="flex flex-col gap-1.5 w-64 ml-auto pt-2 font-['Georgia',serif] text-xs">
          {isCreditNote ? (
            <>
              <div className="flex justify-between items-center font-medium">
                <span className="text-[#6B7280]">Credit Subtotal</span>
                <span className="text-[#111827]">{fmt(safeSubtotal)}</span>
              </div>
              {safeVatAmount > 0 && (
                <div className="flex justify-between items-center font-medium">
                  <span className="text-[#6B7280]">VAT ({safeVatRate * 100}%)</span>
                  <span className="text-[#111827]">{fmt(safeVatAmount)}</span>
                </div>
              )}
              <div className="flex justify-between items-center border-t border-[#111827] pt-2 mt-1 text-sm font-bold">
                <span className="text-[#111827]">Total Credit Amount</span>
                <span className="text-[#013220]">{fmt(safeTotal)}</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between items-center font-medium">
                <span className="text-[#6B7280]">Subtotal</span>
                <span className="text-[#111827]">{fmt(safeSubtotal)}</span>
              </div>
              {safeDiscount > 0 && (
                <div className="flex justify-between items-center font-medium">
                  <span className="text-[#6B7280]">Discount</span>
                  <span className="text-[#111827]">{fmt(safeDiscount)}</span>
                </div>
              )}
              {!isSubscription && !invoice.is22VegInvoice && (
                <div className="flex justify-between items-center font-medium">
                  <span className="text-[#6B7280]">Delivery</span>
                  <span className="text-[#111827]">{fmt(safeDelivery)}</span>
                </div>
              )}
              <div className="flex justify-between items-center font-medium">
                <span className="text-[#6B7280]">VAT ({safeVatRate * 100}%)</span>
                <span className="text-[#111827]">{fmt(safeVatAmount)}</span>
              </div>
              <div className="flex justify-between items-center border-t border-[#111827] pt-2 mt-1 text-sm font-bold">
                <span className="text-[#111827]">Total Amount</span>
                <span className="text-[#013220]">{fmt(safeTotal)}</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Footer Section */}
      <div className="flex flex-col items-center justify-center text-center gap-2 pt-16 pb-2 font-['Georgia',serif] text-xs text-[#374151] leading-relaxed">
        <p className="font-medium text-[#111827]">
          {supplierBank}
        </p>
        <p className="font-medium text-[#111827]">
          Payment terms 30 days or on 15th of each month
        </p>
        <p className="font-medium text-[#111827] mt-2">
          Thank you for your business. For queries please contact:{" "}
          <a href={`mailto:${supplierEmail}`} className="text-[#2563EB] underline font-normal">
            {supplierEmail}
          </a>{" "}
          {supplierPhone}
        </p>
        <p className="font-medium text-[#6B7280] mt-2">
          Generated through the 22Veg platform on behalf of {supplierCompany} Ltd.
        </p>
      </div>
    </div>
  );
};

export default Invoice;
