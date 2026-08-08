import { useMemo, useState } from "react";
import mockInvoices, { type InvoiceRecord } from "../data/mockInvoices";

export interface InvoiceStat {
  title: string;
  value: string | number;
}

const INVOICE_STATS: InvoiceStat[] = [
  { title: "Total Invoice", value: 18 },
  { title: "Subscription Charges", value: "£120.00" },
  { title: "Commission Charges", value: "£340.00" },
];

export const VENUE_TABS = [
  { id: "subscription", label: "Subscription" },
  { id: "credit_account", label: "Credit Account" },
];

export const SUPPLIER_TABS = [
  { id: "all", label: "All 22 veg invoices" },
  { id: "subscription", label: "Subscription" },
  { id: "commission", label: "Commission" },
  { id: "credit_account", label: "Credit Account" },
  { id: "credit_notes", label: "Credit Notes" },
];

const PER_PAGE = 9;

interface UseInvoiceOptions {
  role?: "venue" | "supplier";
  initialTab?: string;
}

export default function useInvoice(options: UseInvoiceOptions = {}) {
  const { role = "supplier", initialTab } = options;

  const tabs = role === "venue" ? VENUE_TABS : SUPPLIER_TABS;
  const defaultTab = initialTab || (role === "venue" ? "subscription" : "all");

  const [activeTab, setActiveTabState] = useState(defaultTab);
  const [page, setPage] = useState(1);

  const filteredInvoices = useMemo(() => {
    switch (activeTab) {
      case "subscription":
        return mockInvoices.filter((item) => item.type === "Subscription");
      case "commission":
        return mockInvoices.filter((item) => item.type === "Commission");
      case "credit_account":
        return mockInvoices.filter((item) => item.type === "Credit Account");
      case "credit_notes":
        return mockInvoices.filter((item) => item.type === "Credit Notes");
      case "all":
      default:
        return mockInvoices;
    }
  }, [activeTab]);

  const totalPages = Math.max(1, Math.ceil(filteredInvoices.length / PER_PAGE));

  const invoices = useMemo(() => {
    return filteredInvoices.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  }, [filteredInvoices, page]);

  const handleTabChange = (tab: string) => {
    setActiveTabState(tab);
    setPage(1);
  };

  return {
    stats: INVOICE_STATS,
    tabs,
    activeTab,
    setActiveTab: handleTabChange,
    invoices,
    allInvoices: filteredInvoices,
    page,
    setPage,
    totalPages,
  };
}

