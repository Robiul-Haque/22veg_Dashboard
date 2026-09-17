import { useMemo, useState } from "react";
import mockInvoices, { type InvoiceRecord } from "../data/mockInvoices";
import { useGetInvoicesQuery } from "../redux/features/invoice/invoiceApi";
import type { BackendInvoice } from "../types/invoice";

export interface InvoiceStat {
  title: string;
  value: string | number;
}

export const VENUE_TABS = [
  { id: "subscription", label: "Subscription" },
  { id: "credit_account", label: "Credit Account" },
];

export const SUPPLIER_TABS = [
  { id: "all", label: "All 22 Veg Invoices" },
  { id: "subscription", label: "Subscription" },
  { id: "commission", label: "Commission" },
  { id: "credit_account", label: "Credit Account" },
  { id: "credit_notes", label: "Credit Notes" },
];

const PER_PAGE = 9;

interface UseInvoiceOptions {
  role?: "venue" | "supplier";
  initialTab?: string;
  fromMonth?: string;
  toMonth?: string;
}

function normalizeType(rawType: string): string {
  const upper = (rawType || "").toUpperCase();
  if (upper === "SUBSCRIPTION") return "Subscription";
  if (upper === "COMMISSION") return "Commission";
  if (upper === "CREDIT_ACCOUNT") return "Credit Account";
  if (upper === "CREDIT_NOTES") return "Credit Notes";
  return rawType;
}

function formatInvoiceDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function useInvoice(options: UseInvoiceOptions = {}) {
  const { role = "supplier", initialTab } = options;

  const tabs = role === "venue" ? VENUE_TABS : SUPPLIER_TABS;
  const defaultTab = initialTab || (role === "venue" ? "subscription" : "all");

  const [activeTab, setActiveTabState] = useState(defaultTab);
  const [page, setPage] = useState(1);

  // Fetch real invoices from backend
  const { data: response, isLoading, isFetching, refetch } = useGetInvoicesQuery({ limit: 100 });
  const backendInvoices: BackendInvoice[] = response?.data || [];

  // Map backend invoices to standard InvoiceRecord
  const liveInvoices: InvoiceRecord[] = useMemo(() => {
    if (!backendInvoices.length) return [];
    return backendInvoices.map((inv, idx) => {
      const formattedType = normalizeType(inv.type);
      const isCredit = formattedType === "Credit Account" || formattedType === "Credit Notes";
      const numAmt = Number(inv.amount) || 0;
      const amountStr = isCredit ? `-£${Math.abs(numAmt).toFixed(2)}` : `£${numAmt.toFixed(2)}`;

      return {
        id: inv.id || idx,
        invoiceId: inv.invoiceNumber || inv.invoiceId || `#${inv.id.slice(-6)}`,
        invoiceNumber: inv.invoiceNumber || inv.invoiceId,
        orderNumber: inv.orderNumber || "—",
        refInvoice: "—",
        type: formattedType,
        date: formatInvoiceDate(inv.date || inv.createdAt),
        amount: amountStr,
      };
    });
  }, [backendInvoices]);

  // Use live data if available; fallback smoothly to mock data
  const baseInvoices: InvoiceRecord[] = liveInvoices.length > 0 ? liveInvoices : mockInvoices;

  // Compute live dynamic statistics
  const stats: InvoiceStat[] = useMemo(() => {
    let subSum = 0;
    let commSum = 0;

    baseInvoices.forEach((inv) => {
      const rawNum = parseFloat(inv.amount.replace(/[^0-9.]/g, "")) || 0;
      if (inv.type === "Subscription") subSum += rawNum;
      if (inv.type === "Commission") commSum += rawNum;
    });

    return [
      { title: "Total Invoice", value: baseInvoices.length },
      { title: "Subscription Charges", value: `£${subSum.toFixed(2)}` },
      { title: "Commission Charges", value: `£${commSum.toFixed(2)}` },
    ];
  }, [baseInvoices]);

  // Filter invoices by tab
  const filteredInvoices = useMemo(() => {
    switch (activeTab) {
      case "subscription":
        return baseInvoices.filter((item) => item.type === "Subscription");
      case "commission":
        return baseInvoices.filter((item) => item.type === "Commission");
      case "credit_account":
        return baseInvoices.filter((item) => item.type === "Credit Account");
      case "credit_notes":
        return baseInvoices.filter((item) => item.type === "Credit Notes");
      case "all":
      default:
        return baseInvoices;
    }
  }, [activeTab, baseInvoices]);

  const totalPages = Math.max(1, Math.ceil(filteredInvoices.length / PER_PAGE));

  const invoices = useMemo(() => {
    return filteredInvoices.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  }, [filteredInvoices, page]);

  const handleTabChange = (tab: string) => {
    setActiveTabState(tab);
    setPage(1);
  };

  return {
    stats,
    tabs,
    activeTab,
    setActiveTab: handleTabChange,
    invoices,
    allInvoices: filteredInvoices,
    page,
    setPage,
    totalPages,
    isLoading: isLoading || isFetching,
    refetch,
  };
}
