/**
 * generateInvoicePDF.ts
 *
 * Generates an invoice PDF directly in the browser using html2canvas-pro (via
 * the vite alias) + jsPDF.  This avoids the html2pdf.js wrapper whose internal
 * html2canvas calls are incompatible with html2canvas-pro v2, which caused
 * blank PDF output.
 *
 * The function creates a temporary wrapper div at full opacity (opacity: 1) with
 * position fixed at (0, 0) so html2canvas captures it correctly.  A full-screen
 * loading overlay is shown to the user during generation so they never see the
 * raw invoice HTML flash on screen.  Both the overlay and the wrapper are
 * cleaned up in the `finally` block.
 */

import html2canvas from "html2canvas"; // vite alias → html2canvas-pro
import { jsPDF } from "jspdf";
import type { InvoiceMock, InvoiceLineItem } from "../data/mockHelpSupport";

// ─── Constants ────────────────────────────────────────────────────────────────

const PAGE_WIDTH = 595;   // A4 width  in points
const PAGE_HEIGHT = 842;  // A4 height in points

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
  label.textContent = "Generating invoice PDF\u2026";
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
  { product: "Carrots", category: "Dirty", unit: "kg", price: 3000, qty: 1, amount: 3000 },
  { product: "Onions",  category: "Red",   unit: "kg", price: 3000, qty: 1, amount: 3000 },
];

// ─── Invoice HTML builder ─────────────────────────────────────────────────────

/**
 * Build the full invoice HTML string with inlined styles so html2canvas can
 * render it identically regardless of the host page's stylesheets.
 */
function buildInvoiceHTML(invoice: InvoiceMock): string {
  const items =
    invoice.items && invoice.items.length > 0 ? invoice.items : FALLBACK_ITEMS;

  const subtotal  = invoice.subtotal > 0 ? invoice.subtotal : items.reduce((s, i) => s + i.amount, 0);
  const delivery  = invoice.delivery >= 0 ? invoice.delivery : 600;
  const discount  = invoice.discount ?? 0;
  const netSubtotal = Math.max(0, subtotal - discount);
  const vatRate   = invoice.vatRate >= 0 ? invoice.vatRate : 0.1;
  const vatAmount = Math.round(netSubtotal * vatRate * 100) / 100;
  const total     = netSubtotal + delivery + vatAmount;

  const fmt = (n: number) =>
    `\u00a3${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const itemRows = items
    .map(
      (item, idx) =>
        `<tr${idx === items.length - 1 ? ' class="inv-last-item"' : ""}>
          <td class="inv-td inv-col-p">${item.product}</td>
          <td class="inv-td inv-col-c">${item.category}</td>
          <td class="inv-td inv-col-u">${item.unit}</td>
          <td class="inv-td inv-col-pr">${fmt(item.price)}</td>
          <td class="inv-td inv-col-q">${item.qty}</td>
          <td class="inv-td inv-col-a">${fmt(item.amount)}</td>
        </tr>`
    )
    .join("");

  return `<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #ffffff; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
  .inv-root {
    width: ${PAGE_WIDTH}px; height: ${PAGE_HEIGHT}px;
    background: #ffffff; display: flex; flex-direction: column; justify-content: space-between;
    padding: 32px; color: #111827;
  }
  .inv-content { display: flex; flex-direction: column; gap: 24px; }
  .inv-header { display: flex; justify-content: space-between; align-items: center; padding-bottom: 8px; }
  .inv-logo { width: 171px; height: 58px; object-fit: contain; }
  .inv-meta { display: flex; align-items: center; gap: 6px; font-size: 15px; }
  .inv-word { font-size: 15px; font-weight: 700; color: #013220; letter-spacing: 0.03em; text-transform: uppercase; }
  .inv-ref { font-size: 15px; font-weight: 600; color: #4B5563; }
  .inv-refs { display: flex; flex-wrap: wrap; gap: 20px; font-size: 12px; font-weight: 600; color: #4B5563; }
  .inv-refs b { color: #111827; font-weight: 700; }
  .inv-addrs { display: flex; justify-content: space-between; padding-top: 8px; }
  .inv-addr { display: flex; flex-direction: column; gap: 3px; line-height: 1.5; width: 48%; }
  .inv-al { font-size: 12px; font-weight: 700; color: #111827; margin-bottom: 2px; }
  .inv-ab { font-size: 12px; font-weight: 600; color: #4B5563; }
  .inv-an { font-size: 12px; font-weight: 400; color: #6B7280; }
  .inv-tw { width: 100%; padding-top: 8px; }
  .inv-tab { width: 100%; border-collapse: collapse; }
  .inv-tab thead th { font-size: 10px; font-weight: 600; color: #6B7280; text-transform: capitalize; padding: 8px 0; border-bottom: 1px solid #E5E7EB; text-align: left; }
  .inv-tab thead th.c { text-align: center; }
  .inv-tab thead th.r { text-align: right; }
  .inv-td { padding: 10px 0; font-size: 12px; border-bottom: 1px solid #F3F4F6; vertical-align: top; }
  .inv-last-item .inv-td { border-bottom: none; }
  .inv-col-p { font-weight: 600; text-align: left; }
  .inv-col-c { font-weight: 400; text-align: left; color: #374151; }
  .inv-col-u { font-weight: 400; text-align: left; color: #374151; }
  .inv-col-pr { font-weight: 600; text-align: right; }
  .inv-col-q { font-weight: 400; text-align: center; }
  .inv-col-a { font-weight: 600; text-align: right; }
  .inv-div { width: 100%; border-top: 1px solid #E5E7EB; margin-top: 4px; }
  .inv-tsec { display: flex; flex-direction: column; gap: 8px; font-size: 12px; }
  .inv-trow { display: flex; justify-content: space-between; align-items: center; }
  .inv-tl { font-size: 12px; font-weight: 600; color: #6B7280; }
  .inv-tv { font-size: 12px; font-weight: 600; color: #111827; }
  .inv-db { width: 100%; border-top: 1px solid #E5E7EB; margin: 4px 0; }
  .inv-tg { display: flex; align-items: center; gap: 4px; }
  .inv-tlb { font-size: 14px; font-weight: 700; color: #111827; }
  .inv-tcu { font-size: 14px; font-weight: 700; color: #6B7280; }
  .inv-tfi { font-size: 16px; font-weight: 700; color: #013220; }
  .inv-foot { width: 100%; text-align: center; font-size: 11px; font-weight: 600; color: #6B7280; padding-top: 24px; padding-bottom: 4px; }
</style>
<div class="inv-root">
  <div class="inv-content">
    <div class="inv-header">
      <img src="{{LOGO}}" alt="22 Veg Logo" class="inv-logo"/>
      <div class="inv-meta">
        <span class="inv-word">INVOICE</span>
        <span class="inv-ref">- ${invoice.invoiceNumber || "123456"} - ${invoice.date || "20/02/2026"}</span>
      </div>
    </div>
    ${
      invoice.orderNumber || invoice.deliveryDate || invoice.status
        ? `<div class="inv-refs">
            ${invoice.orderNumber ? `<span><b>Order:</b> ${invoice.orderNumber}</span>` : ""}
            ${invoice.deliveryDate ? `<span><b>Delivery:</b> ${invoice.deliveryDate}</span>` : ""}
            ${invoice.status ? `<span><b>Status:</b> ${invoice.status}</span>` : ""}
          </div>`
        : ""
    }
    <div class="inv-addrs">
      <div class="inv-addr">
        <div class="inv-al">From:</div>
        <div class="inv-ab">${invoice.from?.company || "T&J Wholesale"}</div>
        <div class="inv-an">${invoice.from?.address1 || "Unit 8"}</div>
        <div class="inv-an">${invoice.from?.address2 || "New Covent Garden London SW2"}</div>
      </div>
      <div class="inv-addr">
        <div class="inv-al">To:</div>
        <div class="inv-ab">${invoice.to?.name || ""}</div>
        <div class="inv-an">${invoice.to?.address1 || ""}</div>
        <div class="inv-an">${invoice.to?.address2 || ""}</div>
      </div>
    </div>
    <div class="inv-tw">
      <table class="inv-tab">
        <thead><tr>
          <th>Product</th><th>Category</th><th>Unit</th><th class="r">Price</th><th class="c">Qty</th><th class="r">Amount</th>
        </tr></thead>
        <tbody>${itemRows}</tbody>
      </table>
      <div class="inv-div"></div>
    </div>
    <div class="inv-tsec">
      <div class="inv-trow"><span class="inv-tl">Subtotal</span><span class="inv-tv">${fmt(subtotal)}</span></div>
      ${invoice.discount !== undefined ? `<div class="inv-trow"><span class="inv-tl">Discount</span><span class="inv-tv">${fmt(discount)}</span></div>` : ""}
      <div class="inv-trow"><span class="inv-tl">Delivery</span><span class="inv-tv">${fmt(delivery)}</span></div>
      <div class="inv-trow"><span class="inv-tl">VAT (${vatRate * 100}%)</span><span class="inv-tv">${fmt(vatAmount)}</span></div>
      <div class="inv-db"></div>
      <div class="inv-trow">
        <div class="inv-tg"><span class="inv-tlb">Total</span><span class="inv-tcu">(GBP)</span></div>
        <span class="inv-tfi">${fmt(total)}</span>
      </div>
    </div>
  </div>
  <div class="inv-foot">${invoice.bankDetails || "TU Wholesale Ltd  Bank Account 1234 5678  Sort Code 20 20 20"}</div>
</div>`;
}

// ─── Main export ──────────────────────────────────────────────────────────────

/**
 * Generate and download an invoice PDF.
 *
 * Flow:
 * 1. Build the invoice HTML with inlined styles
 * 2. Insert a hidden (but visible) wrapper into the DOM
 * 3. Show a loading overlay so the user never sees the raw HTML
 * 4. Wait for images / fonts / paint to settle
 * 5. Capture the wrapper with html2canvas
 * 6. Add the resulting image to a jsPDF document
 * 7. Trigger the browser download
 * 8. Clean up the DOM
 */
/**
 * Open the invoice in a popup window and trigger the browser print dialog.
 *
 * Reuses the same inlined HTML builder as generateInvoicePDF so the printed
 * document matches the downloaded PDF. The popup is closed after printing.
 */
export async function printInvoicePDF(invoice: InvoiceMock): Promise<void> {
  // Open the popup synchronously (within the user gesture) so popup blockers
  // do not reject it before we start any async work.
  const printWindow = window.open("", "_blank", "width=900,height=1000");
  if (!printWindow) return; // popup blocked — nothing to do

  const logoDataUri = await getLogoDataUri();
  const html = buildInvoiceHTML(invoice).replace("{{LOGO}}", logoDataUri);

  printWindow.document.open();
  printWindow.document.write(`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Invoice ${invoice.invoiceNumber || "123456"}</title>
    <style>
      @page { size: A4; margin: 0; }
      body { margin: 0; background: #ffffff; }
      .inv-root { margin: 0 auto; }
    </style>
  </head>
  <body>${html}</body>
</html>`);
  printWindow.document.close();

  // Wait for the logo image and fonts so the print output is complete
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

export async function generateInvoicePDF(invoice: InvoiceMock): Promise<void> {
  // Pre-load the logo as a data URI so html2canvas doesn't need network access
  const logoDataUri = await getLogoDataUri();

  const html = buildInvoiceHTML(invoice).replace("{{LOGO}}", logoDataUri);

  const fileName = `Invoice_${invoice.invoiceNumber || "123456"}.pdf`;

  // ── Loading overlay ──
  const overlay = createLoadingOverlay();
  document.body.appendChild(overlay);
  const overlayTimeoutId = setTimeout(() => removeLoadingOverlay(), 30_000);

  // ── Create visible wrapper (opacity: 1) with a fixed A4 size ──
  const wrapper = document.createElement("div");
  wrapper.id = "inv-pdf-wrapper";
  wrapper.style.position = "fixed";
  wrapper.style.left = "0";
  wrapper.style.top = "0";
  wrapper.style.width = `${PAGE_WIDTH}px`;
  wrapper.style.height = `${PAGE_HEIGHT}px`;
  wrapper.style.backgroundColor = "#ffffff";
  wrapper.style.opacity = "1";
  wrapper.style.pointerEvents = "none";
  wrapper.style.zIndex = "1";
  wrapper.style.overflow = "hidden";
  wrapper.innerHTML = html;

  document.body.appendChild(wrapper);

  // ── Wait for images ──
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

  // ── Wait for paint + fonts ──
  await waitForNextPaint();
  await document.fonts.ready;

  // ── Capture → PDF → download ──
  try {
    const canvas = await html2canvas(wrapper, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: import.meta.env.DEV,
      windowWidth: PAGE_WIDTH,
      windowHeight: PAGE_HEIGHT,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      unit: "pt",
      format: [PAGE_WIDTH, PAGE_HEIGHT],
      orientation: "portrait",
    });

    pdf.addImage(imgData, "PNG", 0, 0, PAGE_WIDTH, PAGE_HEIGHT);
    pdf.save(fileName);
  } finally {
    clearTimeout(overlayTimeoutId);
    removeLoadingOverlay();
    if (document.body.contains(wrapper)) {
      document.body.removeChild(wrapper);
    }
  }
}
