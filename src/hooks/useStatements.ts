import { useEffect, useMemo, useState } from "react";
import { mockStatement } from "../data/mockStatement";
import { mockStats } from "../data/mockStats";

export const useStatements = () => {
  const [fromMonth, setFromMonth] = useState("May 2026");
  const [toMonth, setToMonth] = useState("June 2026");

  const [stats, setStats] = useState<any[]>([]);
  const [allRecords, setAllRecords] = useState<any[]>([]);

  const [page, setPage] = useState(1);

  const PER_PAGE = 10;

  const [loading, setLoading] = useState(false);

  const fetchStats = async () => {
    try {
      setLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 800));

      setStats(mockStats);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStatements = async () => {
    try {
      setLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 800));

      // API হলে এখানে পুরো data আসবে
      setAllRecords(mockStatement);

      // API example
      // setAllRecords(res.data.records);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.max(
    1,
    Math.ceil(allRecords.length / PER_PAGE)
  );

  const records = useMemo(() => {
    return allRecords.slice(
      (page - 1) * PER_PAGE,
      page * PER_PAGE
    );
  }, [allRecords, page]);

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    fetchStatements();
  }, []);

  const handleSearch = () => {
    setPage(1);

    fetchStats();
    fetchStatements();
  };

  return {
    loading,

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
  };
};