import { useEffect, useMemo, useState } from "react";
import { mockOrders } from "../data/mockOrders";
import { searchOrders, sortOrders } from "../utils/orderHelpers";

export const useOrders = () => {
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("");
    const [tab, setTab] = useState("all");
    const [page, setPage] = useState(1);

    const PER_PAGE = 6;

    // Filter + Search + Sort
    const filteredOrders = useMemo(() => {
        let data = [...mockOrders];

        switch (tab) {
            case "delivered":
                data = data.filter((o) => o.status === "Delivered");
                break;

            case "pending":
                data = data.filter((o) => o.status === "Pending");
                break;

            case "confirm":
                data = data.filter((o) => o.status === "Confirmation_Needed");
                break;

            case "invoice":
                // Invoices section: filter for delivered/completed orders with invoices
                data = data.filter((o) => o.status === "Delivered");
                break;

            case "credit":
                // Credit Notes section: filter orders requiring credit/adjustments
                data = data.filter((o) => o.status === "Confirmation_Needed" || o.status === "Pending");
                break;

            case "disputes":
                data = data.filter((o) => o.status === "Pending");
                break;

            case "all":
            default:
                break;
        }

        data = searchOrders(data, search);
        data = sortOrders(data, sortBy);

        return data;
    }, [search, sortBy, tab]);

    const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PER_PAGE));
    const orders = useMemo(() => {
        return filteredOrders.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    }, [filteredOrders, page]);

    useEffect(() => {
        setPage(1);
    }, [search, sortBy, tab]);

    return { orders, search, setSearch, sortBy, setSortBy, tab, setTab, page, setPage, totalPages, };
};