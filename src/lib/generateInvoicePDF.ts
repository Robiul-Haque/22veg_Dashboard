/**
 * generateInvoicePDF.ts
 *
 * Generates an invoice / credit note PDF directly in the browser using html2canvas-pro (via
 * the vite alias) + jsPDF.
 */

import html2canvas from "html2canvas"; // vite alias → html2canvas-pro
import { jsPDF } from "jspdf";
import type { InvoiceMock, InvoiceLineItem } from "../data/mockHelpSupport";

// ─── Constants ────────────────────────────────────────────────────────────────

const PAGE_WIDTH = 595;   // A4 width  in points
const PAGE_HEIGHT = 842;  // A4 height in points

export interface PDFOptions {
  isSupplier?: boolean;
  documentTitle?: string;
}

// ─── Logo helpers ─────────────────────────────────────────────────────────────

/**
 * Load the logo image as a base64 data URI so html2canvas does not need to
 * fetch it over the network (avoids CORS / timing issues).
 */
async function getLogoDataUri(): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL("image/png"));
          return;
        }
      } catch {
        // Fallback to direct path
      }
      resolve("/Icon/Logo.png");
    };
    img.onerror = () => resolve("/Icon/Logo.png");
    img.src = `${window.location.origin}/Icon/Logo.png`;
  });
}

// ─── Loading overlay ──────────────────────────────────────────────────────────

function createLoadingOverlay(): HTMLDivElement {
  const overlay = document.createElement("div");
  overlay.id = "inv-pdf-loading-overlay";

  overlay.style.position = "fixed";
  overlay.style.inset = "0";
  overlay.style.zIndex = "2147483647";
  overlay.style.display = "flex";
  overlay.style.flexDirection = "column";
  overlay.style.alignItems = "center";
  overlay.style.justifyContent = "center";
  overlay.style.gap = "16px";
  overlay.style.backgroundColor = "rgba(255, 255, 255, 0.92)";
  overlay.style.backdropFilter = "blur(4px)";
  (overlay.style as CSSStyleDeclaration & { webkitBackdropFilter: string }).webkitBackdropFilter = "blur(4px)";

  const spinner = document.createElement("div");
  spinner.style.width = "40px";
  spinner.style.height = "40px";
  spinner.style.border = "4px solid #E5E7EB";
  spinner.style.borderTopColor = "#013220";
  spinner.style.borderRadius = "50%";
  spinner.style.animation = "inv-spin 0.8s linear infinite";

  const styleSheet = document.createElement("style");
  styleSheet.textContent = `@keyframes inv-spin { to { transform: rotate(360deg); } }`;
  overlay.appendChild(styleSheet);
  overlay.appendChild(spinner);

  const label = document.createElement("span");
  label.textContent = "Generating PDF\u2026";
  label.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  label.style.fontSize = "15px";
  label.style.fontWeight = "500";
  label.style.color = "#374151";
  overlay.appendChild(label);

  const cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Cancel";
  cancelBtn.style.marginTop = "8px";
  cancelBtn.style.padding = "6px 20px";
  cancelBtn.style.fontSize = "13px";
  cancelBtn.style.fontWeight = "500";
  cancelBtn.style.color = "#6B7280";
  cancelBtn.style.background = "transparent";
  cancelBtn.style.border = "1px solid #D1D5DB";
  cancelBtn.style.borderRadius = "8px";
  cancelBtn.style.cursor = "pointer";
  cancelBtn.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  cancelBtn.style.transition = "all 0.15s ease";
  cancelBtn.onmouseenter = () => { cancelBtn.style.color = "#DC2626"; cancelBtn.style.borderColor = "#DC2626"; };
  cancelBtn.onmouseleave = () => { cancelBtn.style.color = "#6B7280"; cancelBtn.style.borderColor = "#D1D5DB"; };
  cancelBtn.onclick = () => removeLoadingOverlay();
  overlay.appendChild(cancelBtn);

  return overlay;
}

function removeLoadingOverlay(): void {
  const el = document.getElementById("inv-pdf-loading-overlay");
  if (el && document.body.contains(el)) document.body.removeChild(el);
}

// ─── Paint frame guarantee ────────────────────────────────────────────────────

function waitForNextPaint(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}

// ─── Fallback line items ──────────────────────────────────────────────────────

const FALLBACK_ITEMS: InvoiceLineItem[] = [
  { product: "Cherry Tomatoes", unit: "kg", price: 25.00, qty: 1, amount: 25.00 },
  { product: "Potatoes (Maris Piper)", unit: "10kg", price: 20.00, qty: 1, amount: 20.00 },
  { product: "Carrots (Washed)", unit: "kg", price: 15.00, qty: 1, amount: 15.00 },
];

// ─── Statement PDF HTML builder ─────────────────────────────────────────────

function buildStatementHTML(invoice: InvoiceMock, _options: PDFOptions = {}): string {
  const supplierCompany = invoice.from?.company || "T&J Wholesale";
  const supplierEmail =
    invoice.statementData?.contactEmail ||
    `accounts@${supplierCompany.toLowerCase().replace(/[^a-z0-9]/g, "") || "supplier"}.co.uk`;
  const supplierPhone = invoice.statementData?.contactPhone || "020 7123 4567";
  const supplierBank =
    invoice.bankDetails && !invoice.bankDetails.includes("T&J Wholesale")
      ? invoice.bankDetails
      : `${supplierCompany} Ltd Bank Account 1234 5678 Sort Code 20 20 20`;

  const rows = invoice.statementData?.rows || [
    { date: "02/01/2026", invoiceNo: "No12345", purchaseOrder: "PO - 56321", total: 125.00 },
    { date: "03/01/2026", invoiceNo: "No12346", purchaseOrder: "PO - 56322", total: 150.00 },
    { date: "04/01/2026", invoiceNo: "No12347", purchaseOrder: "PO - 56323", total: 175.00 },
    { date: "05/01/2026", invoiceNo: "No12348", purchaseOrder: "PO - 56324", total: 125.00 },
    { date: "05/01/2026", invoiceNo: "No12349 CR", purchaseOrder: "PO - 56324", total: -25.00, isCredit: true },
  ];

  const totalAmountForMonth = rows.reduce((sum, r) => sum + Number(r.total || 0), 0);
  const formattedMonthTotal = totalAmountForMonth < 0 ? `-£${Math.abs(totalAmountForMonth).toFixed(2)}` : `£${totalAmountForMonth.toFixed(2)}`;

  const tableRowsHtml = rows.map((row) => {
    const isCR = row.isCredit || row.total < 0 || row.invoiceNo.includes("CR");
    const formattedTotal = (row.total < 0 ? `-£${Math.abs(row.total).toFixed(2)}` : `£${row.total.toFixed(2)}`);
    const colorStyle = isCR ? "color: #FF3B30;" : "color: #111827;";

    return `<tr style="${colorStyle}">
      <td style="padding: 6px 0; font-weight: 700; text-align: left;">${row.date}</td>
      <td style="padding: 6px 0; font-weight: 400; text-align: left;">${row.invoiceNo}</td>
      <td style="padding: 6px 0; font-weight: 400; text-align: left;">${row.purchaseOrder}</td>
      <td style="padding: 6px 0; font-weight: 400; text-align: right;">${formattedTotal}</td>
    </tr>`;
  }).join("");

  return `<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #ffffff; font-family: 'Georgia', serif; }
  .stmt-root {
    width: ${PAGE_WIDTH}px; min-height: ${PAGE_HEIGHT}px;
    background: #ffffff; display: flex; flex-direction: column; justify-content: space-between;
    padding: 44px 40px 32px 40px; color: #111827; position: relative;
  }
  .stmt-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
  .stmt-logo { width: 140px; height: 48px; object-fit: contain; }
  .stmt-from { text-align: right; font-size: 13px; font-weight: 700; color: #111827; line-height: 1.35; }
  .stmt-title-box { text-align: center; margin: 16px 0 24px 0; }
  .stmt-title { font-size: 20px; font-weight: 700; color: #111827; letter-spacing: 0.08em; text-transform: uppercase; }
  .stmt-subtitle { font-size: 15px; font-weight: 400; color: #111827; margin-top: 6px; }
  .stmt-to { font-size: 13px; font-weight: 700; color: #111827; line-height: 1.4; margin-bottom: 24px; text-align: left; }
  .stmt-tab { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
  .stmt-tab th { font-size: 13px; font-weight: 700; color: #111827; padding: 8px 0; text-align: left; }
  .stmt-tab th.r { text-align: right; }
  .stmt-footer { width: 100%; text-align: center; font-size: 11px; font-weight: 400; color: #374151; line-height: 1.6; margin-top: auto; padding-top: 36px; }
  .stmt-footer a { color: #2563EB; text-decoration: underline; font-weight: 400; }
  .stmt-subfoot { font-size: 11px; font-weight: 400; color: #6B7280; margin-top: 12px; }
</style>
<div class="stmt-root">
  <div>
    <div class="stmt-header">
      <img src="{{LOGO}}" alt="22 Veg Logo" class="stmt-logo"/>
      <div class="stmt-from">
        <div>${supplierCompany}</div>
        <div>${invoice.from?.address1 || "Unit 8"}</div>
        <div>${invoice.from?.address2 || "New Covent Garden"}</div>
        <div>London SW2...</div>
      </div>
    </div>
    <div class="stmt-title-box">
      <div class="stmt-title">STATEMENT</div>
      <div class="stmt-subtitle">${invoice.statementData?.dateRange || "01/01/2026 - 31/01/2026"}</div>
    </div>
    <div class="stmt-to">
      <div><b>TO:</b></div>
      <div>${invoice.to?.name || "Alice Chef"}</div>
      <div>${invoice.to?.address1 || "92-96 De Beauvoire Road"}</div>
      <div>${invoice.to?.address2 || "London N1 4EN"}</div>
    </div>
    <table class="stmt-tab">
      <thead>
        <tr>
          <th style="width:25%">Date</th>
          <th style="width:25%">Invoice No</th>
          <th style="width:30%">Purchase Order</th>
          <th class="r" style="width:20%">Invoice/Credit Total</th>
        </tr>
      </thead>
      <tbody>
        ${tableRowsHtml}
      </tbody>
      <tfoot>
        <tr style="border-top: 2px solid #111827;">
          <td colspan="3" style="padding: 12px 0; font-weight: 700; font-size: 14px; text-align: left;">Total for the Month</td>
          <td style="padding: 12px 0; font-weight: 700; font-size: 14px; text-align: right; color: #013220;">${formattedMonthTotal}</td>
        </tr>
      </tfoot>
    </table>
  </div>
  <div class="stmt-footer">
    <div>${supplierBank}</div>
    <div>Payment terms 30 days or on 15th of each month</div>
    <div style="margin-top: 12px;">Thank you for your business. For invoice queries please contact: <a href="mailto:${supplierEmail}">${supplierEmail}</a> ${supplierPhone}</div>
    <div class="stmt-subfoot">Generated through the 22Veg platform on behalf of ${supplierCompany} Ltd.</div>
  </div>
</div>`;
}

// ─── Standard Invoice / Credit Note HTML builder ──────────────────────────────────

function buildInvoiceHTML(invoice: InvoiceMock, options: PDFOptions = {}): string {
  if (invoice.isStatement) {
    return buildStatementHTML(invoice, options);
  }

  const isCreditNote = Boolean(
    invoice.isCreditNote ||
    options.documentTitle === "CREDIT NOTE" ||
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

  const items =
    invoice.items && invoice.items.length > 0 ? invoice.items : FALLBACK_ITEMS;

  const rawSubtotal = Math.abs(
    invoice.subtotal > 0
      ? (invoice.subtotal > 1000 ? invoice.subtotal / 100 : invoice.subtotal)
      : items.reduce((s, i) => s + Math.abs(i.amount), 0)
  );
  const subtotal = rawSubtotal;

  const hasRefInvoice = Boolean(
    invoice.hasRefInvoice ||
    items.some((i) => Boolean(i.refInvoice && i.refInvoice.trim()))
  );

  const isSubscription = Boolean(
    invoice.isSubscription ||
    invoice.documentTitle?.includes("SUBSCRIPTION") ||
    invoice.status?.toLowerCase().includes("subscription") ||
    (!hasRefInvoice && invoice.is22VegInvoice)
  );

  const delivery = (isCreditNote || isSubscription || invoice.is22VegInvoice)
    ? 0
    : ((invoice.delivery ?? 6) > 50 ? invoice.delivery / 100 : (invoice.delivery ?? 6));
  const discount = isCreditNote ? 0 : (invoice.discount ?? 0);
  const netSubtotal = Math.max(0, subtotal - discount);
  const vatRate = isCreditNote ? 0 : (invoice.vatRate >= 0 ? invoice.vatRate : 0.1);
  const vatAmount = Math.round(netSubtotal * vatRate * 100) / 100;
  const total = netSubtotal + delivery + vatAmount;

  const fmt = (n: number) => `\u00a3${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  let tableHeaderHtml: string;
  let itemRows: string;

  if (hasRefInvoice) {
    tableHeaderHtml = `<tr>
      <th style="width: 45%; text-align: left;">Product</th>
      <th style="width: 30%; text-align: left;">Ref. Invoice</th>
      <th class="r" style="width: 25%; text-align: right;">Amount</th>
    </tr>`;
    itemRows = items
      .map(
        (item) => `<tr style="color: #111827;">
          <td style="padding: 6px 0; font-weight: 700; text-align: left;">${item.product}</td>
          <td style="padding: 6px 0; font-weight: 400; text-align: left;">${item.refInvoice || "—"}</td>
          <td style="padding: 6px 0; font-weight: 700; text-align: right;">${fmt(Math.abs(item.amount))}</td>
        </tr>`
      )
      .join("");
  } else if (isSubscription) {
    tableHeaderHtml = `<tr>
      <th style="width: 75%; text-align: left;">Product</th>
      <th class="r" style="width: 25%; text-align: right;">Amount</th>
    </tr>`;
    itemRows = items
      .map(
        (item) => `<tr style="color: #111827;">
          <td style="padding: 6px 0; font-weight: 700; text-align: left;">${item.product}</td>
          <td style="padding: 6px 0; font-weight: 700; text-align: right;">${fmt(Math.abs(item.amount))}</td>
        </tr>`
      )
      .join("");
  } else {
    tableHeaderHtml = `<tr>
      <th>Product</th>
      <th>Unit</th>
      <th class="r">Price</th>
      <th class="c">Qty</th>
      <th class="r">Amount</th>
    </tr>`;
    itemRows = items
      .map(
        (item) => {
          const priceVal = Math.abs(item.price ?? item.amount);
          const amountVal = Math.abs(item.amount);

          return `<tr style="color: #111827;">
            <td style="padding: 6px 0; font-weight: 700; text-align: left;">${item.product}</td>
            <td style="padding: 6px 0; font-weight: 700; text-align: left;">${item.unit || "kg"}</td>
            <td style="padding: 6px 0; font-weight: 700; text-align: right;">${fmt(priceVal)}</td>
            <td style="padding: 6px 0; font-weight: 700; text-align: center;">${item.qty ?? 1}</td>
            <td style="padding: 6px 0; font-weight: 700; text-align: right;">${fmt(amountVal)}</td>
          </tr>`;
        }
      )
      .join("");
  }

  const docTitle = isCreditNote ? "CREDIT NOTE" : (options.documentTitle || invoice.documentTitle || "INVOICE");
  const metaStr = [
    invoice.invoiceNumber ? `No: ${invoice.invoiceNumber}` : "",
    invoice.date ? `Date: ${invoice.date}` : "",
    invoice.orderNumber ? `Order: ${invoice.orderNumber}` : "",
  ].filter(Boolean).join(" \u2022 ");

  const totalsHtml = isCreditNote
    ? `<div class="inv-trow"><span class="inv-tl">Credit Subtotal</span><span class="inv-tv">${fmt(subtotal)}</span></div>
       ${vatAmount > 0 ? `<div class="inv-trow"><span class="inv-tl">VAT (${vatRate * 100}%)</span><span class="inv-tv">${fmt(vatAmount)}</span></div>` : ""}
       <div class="inv-tbox">
         <span>Total Credit Amount</span>
         <span style="color: #013220;">${fmt(total)}</span>
       </div>`
    : `<div class="inv-trow"><span class="inv-tl">Subtotal</span><span class="inv-tv">${fmt(subtotal)}</span></div>
       ${discount > 0 ? `<div class="inv-trow"><span class="inv-tl">Discount</span><span class="inv-tv">${fmt(discount)}</span></div>` : ""}
       ${!isSubscription && !invoice.is22VegInvoice ? `<div class="inv-trow"><span class="inv-tl">Delivery</span><span class="inv-tv">${fmt(delivery)}</span></div>` : ""}
       <div class="inv-trow"><span class="inv-tl">VAT (${vatRate * 100}%)</span><span class="inv-tv">${fmt(vatAmount)}</span></div>
       <div class="inv-tbox">
         <span>Total Amount</span>
         <span style="color: #013220;">${fmt(total)}</span>
       </div>`;

  return `<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #ffffff; font-family: 'Georgia', serif; }
  .inv-root {
    width: ${PAGE_WIDTH}px; min-height: ${PAGE_HEIGHT}px;
    background: #ffffff; display: flex; flex-direction: column; justify-content: space-between;
    padding: 44px 40px 32px 40px; color: #111827; position: relative;
  }
  .inv-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
  .inv-logo { width: 140px; height: 48px; object-fit: contain; }
  .inv-from { text-align: right; font-size: 13px; font-weight: 700; color: #111827; line-height: 1.35; }
  .inv-title-box { text-align: center; margin: 12px 0 20px 0; }
  .inv-title { font-size: 20px; font-weight: 700; color: #111827; letter-spacing: 0.08em; text-transform: uppercase; }
  .inv-subtitle { font-size: 14px; font-weight: 700; font-style: italic; color: #111827; margin-top: 4px; }
  .inv-to { font-size: 13px; font-weight: 700; color: #111827; line-height: 1.4; margin-bottom: 20px; text-align: left; }
  .inv-tab { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; font-weight: 700; }
  .inv-tab th { font-size: 13px; font-weight: 700; color: #111827; padding: 8px 0; text-align: left; }
  .inv-tab th.r { text-align: right; }
  .inv-tab th.c { text-align: center; }
  .inv-tab td { font-size: 13px; font-weight: 700; color: #111827; padding: 6px 0; }
  .inv-tsec { width: 240px; margin-left: auto; margin-top: 16px; font-size: 12px; font-weight: 700; display: flex; flex-direction: column; gap: 6px; }
  .inv-trow { display: flex; justify-content: space-between; }
  .inv-tl { color: #6B7280; font-weight: 700; }
  .inv-tv { color: #111827; font-weight: 700; }
  .inv-tbox { display: flex; justify-content: space-between; border-top: 1px solid #111827; padding-top: 6px; font-size: 14px; font-weight: 700; }
  .inv-footer { width: 100%; text-align: center; font-size: 11px; font-weight: 700; color: #374151; line-height: 1.6; margin-top: auto; padding-top: 36px; }
  .inv-footer a { color: #2563EB; text-decoration: underline; font-weight: 400; }
  .inv-subfoot { font-size: 11px; font-weight: 700; color: #6B7280; margin-top: 10px; }
</style>
<div class="inv-root">
  <div>
    <div class="inv-header">
      <img src="{{LOGO}}" alt="22 Veg Logo" class="inv-logo"/>
      <div class="inv-from">
        <div>${supplierCompany}</div>
        <div>${invoice.from?.address1 || "Unit 8"}</div>
        <div>${invoice.from?.address2 || "New Covent Garden"}</div>
        <div>London SW2...</div>
      </div>
    </div>
    <div class="inv-title-box">
      <div class="inv-title">${docTitle}</div>
      <div class="inv-subtitle">${metaStr}</div>
    </div>
    <div class="inv-to">
      <div><b>TO:</b></div>
      <div>${invoice.to?.name || "Customer Venue"}</div>
      <div>${invoice.to?.address1 || "92-96 De Beauvoire Road"}</div>
      ${invoice.to?.address2 ? `<div>${invoice.to.address2}</div>` : ""}
    </div>
    <table class="inv-tab">
      <thead>
        ${tableHeaderHtml}
      </thead>
      <tbody>
        ${itemRows}
      </tbody>
    </table>
    <div class="inv-tsec">
      ${totalsHtml}
    </div>
  </div>
  <div class="inv-footer">
    <div>${supplierBank}</div>
    <div>Payment terms 30 days or on 15th of each month</div>
    <div style="margin-top: 10px;">Thank you for your business. For queries please contact: <a href="mailto:${supplierEmail}">${supplierEmail}</a> ${supplierPhone}</div>
    <div class="inv-subfoot">Generated through the 22Veg platform on behalf of ${supplierCompany} Ltd.</div>
  </div>
</div>`;
}

// ─── Main export ──────────────────────────────────────────────────────────────

export async function printInvoicePDF(invoice: InvoiceMock, options: PDFOptions = {}): Promise<void> {
  const printWindow = window.open("", "_blank", "width=900,height=1000");
  if (!printWindow) return;

  const logoDataUri = await getLogoDataUri();
  const html = buildInvoiceHTML(invoice, options).replace("{{LOGO}}", logoDataUri);
  const isCreditNote = Boolean(
    invoice.isCreditNote ||
    options.documentTitle === "CREDIT NOTE" ||
    invoice.documentTitle === "CREDIT NOTE" ||
    invoice.status?.toLowerCase().includes("credit note") ||
    invoice.invoiceNumber?.startsWith("CN-")
  );

  printWindow.document.open();
  printWindow.document.write(`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${isCreditNote ? "Credit Note" : "Invoice"} ${invoice.invoiceNumber || "123456"}</title>
    <style>
      @page { size: A4; margin: 0; }
      body { margin: 0; background: #ffffff; }
      .inv-root { margin: 0 auto; }
    </style>
  </head>
  <body>${html}</body>
</html>`);
  printWindow.document.close();

  const img = printWindow.document.querySelector("img");
  await new Promise<void>((resolve) => {
    if (!img || img.complete) resolve();
    else {
      img.onload = () => resolve();
      img.onerror = () => resolve();
    }
  });
  await (printWindow.document.fonts?.ready ?? Promise.resolve());

  printWindow.onafterprint = () => printWindow.close();
  printWindow.focus();
  printWindow.print();
}

export async function generateInvoicePDF(invoice: InvoiceMock, options: PDFOptions = {}): Promise<void> {
  const isCreditNote = Boolean(
    invoice.isCreditNote ||
    options.documentTitle === "CREDIT NOTE" ||
    invoice.documentTitle === "CREDIT NOTE" ||
    invoice.status?.toLowerCase().includes("credit note") ||
    invoice.invoiceNumber?.startsWith("CN-")
  );

  const logoDataUri = await getLogoDataUri();
  const html = buildInvoiceHTML(invoice, options).replace("{{LOGO}}", logoDataUri);
  const docPrefix = isCreditNote
    ? "Credit_Note"
    : options.documentTitle
      ? options.documentTitle.replace(/\s+/g, "_")
      : options.isSupplier
        ? "Supplier_Invoice"
        : "Invoice";
  const fileName = `${docPrefix}_${invoice.invoiceNumber || "123456"}.pdf`;

  const overlay = createLoadingOverlay();
  document.body.appendChild(overlay);
  const overlayTimeoutId = setTimeout(() => removeLoadingOverlay(), 30_000);

  const wrapper = document.createElement("div");
  wrapper.id = "inv-pdf-wrapper";
  wrapper.style.position = "fixed";
  wrapper.style.left = "0";
  wrapper.style.top = "0";
  wrapper.style.width = `${PAGE_WIDTH}px`;
  wrapper.style.height = "auto";
  wrapper.style.minHeight = `${PAGE_HEIGHT}px`;
  wrapper.style.backgroundColor = "#ffffff";
  wrapper.style.opacity = "1";
  wrapper.style.pointerEvents = "none";
  wrapper.style.zIndex = "1";
  wrapper.style.overflow = "visible";
  wrapper.innerHTML = html;

  document.body.appendChild(wrapper);

  const images = wrapper.querySelectorAll("img");
  await Promise.all(
    Array.from(images).map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete) resolve();
          else { img.onload = () => resolve(); img.onerror = () => resolve(); }
        })
    )
  );

  await waitForNextPaint();
  await document.fonts.ready;

  try {
    const contentHeight = Math.max(PAGE_HEIGHT, wrapper.offsetHeight || PAGE_HEIGHT);
    const canvas = await html2canvas(wrapper, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: import.meta.env.DEV,
      windowWidth: PAGE_WIDTH,
      windowHeight: contentHeight,
    });

    const imgData = canvas.toDataURL("image/png");

    const imgWidth = PAGE_WIDTH;
    const imgHeight = (canvas.height * PAGE_WIDTH) / canvas.width;

    const pdf = new jsPDF({
      unit: "pt",
      format: "a4",
      orientation: "portrait",
    });

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= PAGE_HEIGHT;

    while (heightLeft > 0) {
      position -= PAGE_HEIGHT;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= PAGE_HEIGHT;
    }

    pdf.save(fileName);
  } finally {
    clearTimeout(overlayTimeoutId);
    removeLoadingOverlay();
    if (document.body.contains(wrapper)) {
      document.body.removeChild(wrapper);
    }
  }
}
