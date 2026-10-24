import { useState } from "react";
import { useGetStatementsQuery } from "../redux/api/statementApi";
import type { StatementRecord } from "../types/statement";

export const useStatements = () => {
  const [fromMonth, setFromMonth] = useState("20 May 26");
  const [toMonth, setToMonth] = useState("20 June 26");
  const [appliedFilters, setAppliedFilters] = useState<{
    fromMonth?: string;
    toMonth?: string;
  }>({});

  const [page, setPage] = useState(1);
  const limit = 10;

  const { data: response, isLoading: loading, isFetching, refetch } = useGetStatementsQuery({
    page,
    limit,
    fromMonth: appliedFilters.fromMonth,
    toMonth: appliedFilters.toMonth,
  });

  const records: StatementRecord[] = response?.data?.records || [];
  const stats = response?.data?.stats || [
    { title: "Total Invoice", value: 0 },
    { title: "Credit Notes", value: 0 },
    { title: "Total Transactions", value: "£0.00" },
  ];
  const totalPages = response?.meta?.totalPages || 1;

  const handleSearch = () => {
    setPage(1);
    setAppliedFilters({
      fromMonth,
      toMonth,
    });
  };

  return {
    loading: loading || isFetching,
    stats,
    records,
    page,
    setPage,
    totalPages,
    fromMonth,
    toMonth,
    setFromMonth,
    setToMonth,
    handleSearch,
    refetch,
  };
};

export default useStatements;