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

function parseDateStrToTimestamp(str: string): number {
  if (!str) return 0;
  const cleaned = str.replace(',', '').trim();
  const direct = Date.parse(cleaned);
  if (!isNaN(direct)) return direct;

  const parts = cleaned.split(/\s+/);
  if (parts.length === 3) {
    const day = parseInt(parts[0], 10);
    const monthStr = parts[1];
    let year = parseInt(parts[2], 10);
    if (year < 100) year += 2000;
    const months: Record<string, number> = {
      jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
      jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11
    };
    const m = months[monthStr.toLowerCase().slice(0, 3)];
    if (!isNaN(day) && m !== undefined && !isNaN(year)) {
      return new Date(year, m, day).getTime();
    }
  }
  return 0;
}

export default function useInvoice(options: UseInvoiceOptions = {}) {
  const { role = "supplier", initialTab, fromMonth, toMonth } = options;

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

  // Apply date range filter if provided
  const dateFilteredInvoices = useMemo(() => {
    let list = baseInvoices;
    if (fromMonth) {
      const fromTime = parseDateStrToTimestamp(fromMonth);
      if (fromTime > 0) {
        list = list.filter((inv) => {
          const invTime = parseDateStrToTimestamp(inv.date);
          return invTime === 0 || invTime >= fromTime;
        });
      }
    }
    if (toMonth) {
      const toTime = parseDateStrToTimestamp(toMonth);
      if (toTime > 0) {
        const endOfDay = toTime + 24 * 60 * 60 * 1000 - 1;
        list = list.filter((inv) => {
          const invTime = parseDateStrToTimestamp(inv.date);
          return invTime === 0 || invTime <= endOfDay;
        });
      }
    }
    return list;
  }, [baseInvoices, fromMonth, toMonth]);

  // Compute live dynamic statistics
  const stats: InvoiceStat[] = useMemo(() => {
    let subSum = 0;
    let commSum = 0;

    dateFilteredInvoices.forEach((inv) => {
      const rawNum = parseFloat(inv.amount.replace(/[^0-9.]/g, "")) || 0;
      if (inv.type === "Subscription") subSum += rawNum;
      if (inv.type === "Commission") commSum += rawNum;
    });

    return [
      { title: "Total Invoice", value: dateFilteredInvoices.length },
      { title: "Subscription Charges", value: `£${subSum.toFixed(2)}` },
      { title: "Commission Charges", value: `£${commSum.toFixed(2)}` },
    ];
  }, [dateFilteredInvoices]);

  // Filter invoices by tab
  const filteredInvoices = useMemo(() => {
    switch (activeTab) {
      case "subscription":
        return dateFilteredInvoices.filter((item) => item.type === "Subscription");
      case "commission":
        return dateFilteredInvoices.filter((item) => item.type === "Commission");
      case "credit_account":
        return dateFilteredInvoices.filter((item) => item.type === "Credit Account");
      case "credit_notes":
        return dateFilteredInvoices.filter((item) => item.type === "Credit Notes");
      case "all":
      default:
        return dateFilteredInvoices;
    }
  }, [activeTab, dateFilteredInvoices]);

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
