import { useMemo, useState } from "react";
import MOCK_CREDIT_REQUESTS from "../data/mockCreditRequests";
import type { CreditRequest } from "../types/creditRequest";

export interface CreditRequestTab {
  id: string;
  label: string;
}

const TABS: CreditRequestTab[] = [
  { id: "all", label: "All Credit Requests" },
  { id: "dispute", label: "Dispute" },
];

const PAGE_SIZE = 6;

export default function useCreditRequests() {
  const [activeTab, setActiveTabState] = useState("all");
  const [page, setPage] = useState(1);

  const filtered: CreditRequest[] = useMemo(() => {
    if (activeTab === "dispute") {
      return MOCK_CREDIT_REQUESTS.filter((r) => r.status === "Credit Rejected");
    }
    return MOCK_CREDIT_REQUESTS;
  }, [activeTab]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const requests: CreditRequest[] = useMemo(
    () => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filtered, page]
  );

  const handleTabChange = (tab: string) => {
    setActiveTabState(tab);
    setPage(1);
  };

  return {
    tabs: TABS,
    activeTab,
    setActiveTab: handleTabChange,
    requests,
    page,
    setPage,
    totalPages,
  };
}
