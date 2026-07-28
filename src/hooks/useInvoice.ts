import { useMemo, useState } from "react";
import mockInvoices from "../data/mockInvoices";

export interface InvoiceStat {
  title: string;
  value: string | number;
}

const SUPPLIER_STATS: InvoiceStat[] = [
  { title: "Total Invoice", value: 18 },
  { title: "Subscription Charges", value: "£120.00" },
  { title: "Commission Charges", value: "£340.00" },
];

const TABS = [
  { id: "all", label: "All 22 veg invoices" },
  { id: "subscription", label: "Subscription" },
  { id: "commission", label: "Commission" },
];

const PER_PAGE = 9;

export default function useInvoice() {
  const [activeTab, setActiveTabState] = useState("all");
  const [page, setPage] = useState(1);

  const filteredInvoices = useMemo(() => {
    switch (activeTab) {
      case "subscription":
        return mockInvoices.filter((item) => item.type === "Subscription");
      case "commission":
        return mockInvoices.filter((item) => item.type === "Commission");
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
    stats: SUPPLIER_STATS,
    tabs: TABS,
    activeTab,
    setActiveTab: handleTabChange,
    invoices,
    page,
    setPage,
    totalPages,
  };
}
