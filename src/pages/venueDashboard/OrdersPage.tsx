import { useOrders } from "../../hooks/useOrders";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import Header from "../../components/venueDashboard/orders/Header";
import OrdersTable from "../../components/venueDashboard/orders/OrdersTable";
import Pagination from "../../components/venueDashboard/orders/Pagination";

export const OrdersPage = () => {
    const {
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
    } = useOrders();

    const handleView = (id: string) => {
        console.log("View", id);
    };

    const handleConfirm = (id: string) => {
        console.log("Confirm", id);
    };

    return (
        <div className="space-y-8">
            <WelcomeHeader
                userName="Sarah"
                onCreateOrder={() => console.log("Create")}
                onNotification={() => console.log("Notification")}
            />

            <Header
                search={search}
                onSearch={setSearch}
                sortBy={sortBy}
                onSort={setSortBy}
                tab={tab}
                onTab={setTab}
            />

            <OrdersTable
                orders={orders}
                onView={handleView}
                onConfirm={handleConfirm}
            />

            <Pagination
                currentPage={page}
                totalPages={totalPages}
                onChange={setPage}
            />
        </div>
    );
};
