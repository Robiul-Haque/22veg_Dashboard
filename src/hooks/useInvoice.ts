import { useMemo, useState } from "react";

import mockInvoices from "../data/mockInvoices";
import { mockStats } from "../data/mockStats";

export default function useInvoice() {
    const [activeTab, setActiveTab] = useState("all");

    const [stats] = useState<any[]>(mockStats);

    const [page, setPage] = useState(1);

    const PER_PAGE = 10;

    const tabs = [
        {
            id: "all",
            label: "All",
        },
        {
            id: "subscription",
            label: "Subscription",
        },
        {
            id: "credit",
            label: "Credit Account",
        },
    ];

    const filteredInvoices = useMemo(() => {
        switch (activeTab) {
            case "subscription":
                return mockInvoices.filter(
                    (item) => item.type === "Subscription"
                );

            case "credit":
                return mockInvoices.filter(
                    (item) => item.type === "Credit Account"
                );

            default:
                return mockInvoices;
        }
    }, [activeTab]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredInvoices.length / PER_PAGE)
    );

    const invoices = useMemo(() => {
        return filteredInvoices.slice(
            (page - 1) * PER_PAGE,
            page * PER_PAGE
        );
    }, [filteredInvoices, page]);

    const handleTabChange = (tab: string) => {
        setActiveTab(tab);
        setPage(1);
    };

    return {
        stats,

        tabs,
        activeTab,
        setActiveTab: handleTabChange,

        invoices,

        page,
        setPage,
        totalPages,
    };
}