import { useEffect, useMemo, useState } from "react";
import { useGetVenueOrdersQuery } from "../redux/features/order/orderApi";
import { mapBackendOrderToVenueOrder } from "../types/order";
import { searchOrders, sortOrders } from "../utils/orderHelpers";

export const useOrders = () => {
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("");
    const [tab, setTab] = useState("all");
    const [page, setPage] = useState(1);

    const PER_PAGE = 6;

    const { data: response, isLoading, isFetching, refetch } = useGetVenueOrdersQuery({ limit: 100 });
    const backendOrders = useMemo(() => response?.data || [], [response?.data]);

    const liveOrders = useMemo(() => {
        return backendOrders.map(mapBackendOrderToVenueOrder);
    }, [backendOrders]);

    // Filter + Search + Sort
    const filteredOrders = useMemo(() => {
        let data = [...liveOrders];

        switch (tab) {
            case "delivered":
                data = data.filter((o) => o.status === "Delivered" || o.raw?.status === "DELIVERED");
                break;

            case "pending":
                data = data.filter((o) => o.status === "Pending" || o.raw?.status === "PENDING");
                break;

            case "confirm":
                data = data.filter((o) => o.status === "Confirmation_Needed" || o.raw?.status === "CONFIRMED");
                break;

            case "invoice":
                // Invoices section: filter for delivered/paid/completed orders with invoices
                data = data.filter((o) => o.status === "Delivered" || o.status === "Paid" || o.raw?.status === "PAID" || o.raw?.status === "DELIVERED");
                break;

            case "credit":
                // Credit Notes section: filter orders requiring credit/adjustments or with credit status
                data = data.filter((o) => Boolean(o.raw?.creditStatus) || o.status === "Confirmation_Needed");
                break;

            case "disputes":
                data = data.filter((o) => o.raw?.creditStatus === "DISPUTED" || o.status === "Pending");
                break;

            case "all":
            default:
                break;
        }

        data = searchOrders(data, search);
        data = sortOrders(data, sortBy);

        return data;
    }, [liveOrders, search, sortBy, tab]);

    const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PER_PAGE));
    const orders = useMemo(() => {
        return filteredOrders.slice((page - 1) * PER_PAGE, page * PER_PAGE);
    }, [filteredOrders, page]);

    useEffect(() => {
        setPage(1);
    }, [search, sortBy, tab]);

    return {
        orders,
        search,
        setSearch,
        sortBy,
        setSortBy,
        tab,
        setTab,
        page,
        setPage,
        totalPages,
        isLoading: isLoading || isFetching,
        refetch,
    };
};