import { useMemo, useState } from "react";
import MOCK_CREDIT_REQUESTS from "../data/mockCreditRequests";
import type { CreditRequest, CreditRequestStatus, DisputeStatus } from "../types/creditRequest";
import { useGetCreditRequestsQuery } from "../redux/features/credit/creditApi";
import type { BackendCreditRequest } from "../redux/features/credit/creditApi";

export interface CreditRequestTab {
  id: string;
  label: string;
}

const TABS: CreditRequestTab[] = [
  { id: "all", label: "All Credit Requests" },
  { id: "dispute", label: "Dispute" },
];

const PAGE_SIZE = 9;

function mapBackendCreditRequest(req: BackendCreditRequest): CreditRequest {
  let mappedStatus: CreditRequestStatus = "Review Credit Request";
  if (req.status === "APPROVED") mappedStatus = "Credit Note created";
  else if (req.status === "REJECTED") mappedStatus = "Credit Rejected";

  let mappedDispute: DisputeStatus | undefined = undefined;
  if (req.disputeStatus === "PENDING") mappedDispute = "Pending";
  else if (req.disputeStatus === "SOLVED_BY_ADMIN") mappedDispute = "Solved by Admin";
  else if (req.disputeStatus === "SOLVED") mappedDispute = "Solved";

  return {
    id: req.id,
    orderNumber: req.order?.orderNumber || "#ORD-UNKNOWN",
    date: new Date(req.createdAt).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    itemsCount: req.itemsCount,
    clientName: req.order?.venue?.company?.companyName || req.order?.venue?.fullName || "Venue",
    amount: `£${Number(req.amount).toFixed(2)}`,
    status: mappedStatus,
    disputeStatus: mappedDispute,
  };
}

export default function useCreditRequests() {
  const [activeTab, setActiveTabState] = useState("all");
  const [page, setPage] = useState(1);

  const { data: response, isLoading, isFetching } = useGetCreditRequestsQuery({ limit: 100 });
  const backendRequests = response?.data || [];

  const liveRequests: CreditRequest[] = useMemo(() => {
    if (!backendRequests.length) return [];
    return backendRequests.map(mapBackendCreditRequest);
  }, [backendRequests]);

  const allRequests: CreditRequest[] = liveRequests.length > 0 ? liveRequests : MOCK_CREDIT_REQUESTS;

  const filtered: CreditRequest[] = useMemo(() => {
    if (activeTab === "dispute") {
      return allRequests.filter((r) => r.disputeStatus != null);
    }
    return allRequests;
  }, [activeTab, allRequests]);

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
    isLoading: isLoading || isFetching,
  };
}
