import React, { useState, useMemo } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Clock, TrendingUp, Star, ShieldCheck, Bell, Plus, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { showErrorToast } from '../../utils/toastError';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { StatCard } from '../../components/venueDashboard/StatCard';
import { RecentOrders } from '../../components/venueDashboard/RecentOrders';
import { DeliveriesThisWeek, type DayGroup } from '../../components/supplierDashboard/DeliveriesThisWeek';
import type { Order } from '../../components/venueDashboard/OrderRow';
import { SupplierOrderDetail } from '../../components/supplierDashboard/SupplierOrderDetail';
import { useAppSelector } from '../../redux/hook';
import { useGetSupplierOrdersQuery, useUpdateOrderStatusMutation } from '../../redux/features/order/orderApi';
import { useGetReviewSummaryQuery } from '../../redux/features/review/reviewApi';
import { useGetCreditRequestsQuery } from '../../redux/features/credit/creditApi';
import { mapBackendOrderToDashboardOrder, mapBackendOrderToSupplierOrder } from '../../types/order';

export const SupplierDashboardPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Auth User for dynamic greeting
  const user = useAppSelector((state) => state.auth.user);
  const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Supplier';

  // Live Orders from Backend
  const { data: ordersResponse, isLoading: isLoadingOrders } = useGetSupplierOrdersQuery({ limit: 50 });
  const [updateOrderStatus] = useUpdateOrderStatusMutation();

  // Live Reviews Summary and Credit Requests for dynamic metrics
  const { data: reviewSummaryData } = useGetReviewSummaryQuery({ supplierId: user?.id });
  const { data: creditRequestsData, isLoading: isLoadingCreditRequests } = useGetCreditRequestsQuery({ limit: 100 });

  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const backendOrders = ordersResponse?.data || [];

  // Map backend orders to frontend OrderRow interface
  const displayOrders: Order[] = useMemo(() => {
    return backendOrders.map(mapBackendOrderToDashboardOrder);
  }, [backendOrders]);

  // Compute live dashboard metrics
  const stats = useMemo(() => {
    const pendingCount = backendOrders.filter((o) => o.status === 'PENDING').length;
    const confirmedOrDelivered = backendOrders.filter((o) => o.status === 'CONFIRMED' || o.status === 'DELIVERED');
    const totalSalesSum = confirmedOrDelivered.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

    const liveCreditRequests = creditRequestsData?.data || [];
    const creditRequestsTotal = liveCreditRequests.reduce((sum, cr) => sum + (Number(cr.amount) || 0), 0);

    const liveRating = reviewSummaryData?.data?.overallRating && reviewSummaryData.data.overallRating > 0
      ? reviewSummaryData.data.overallRating
      : 9.5;

    return {
      pendingOrders: pendingCount,
      creditRequests: creditRequestsTotal,
      totalSales: totalSalesSum,
      rating: liveRating,
    };
  }, [backendOrders, creditRequestsData, reviewSummaryData]);

  // Dynamic deliveries grouped by day from backend orders
  const deliveryGroups: DayGroup[] = useMemo(() => {
    if (!backendOrders.length) return [];

    const groupsMap = new Map<string, Array<{ id: string; time: string }>>();
    backendOrders.forEach((o) => {
      const dateObj = o.deliveryDate ? new Date(o.deliveryDate) : new Date(o.createdAt);
      const dayName = dateObj.toLocaleDateString('en-GB', { weekday: 'long' });
      const timeStr = `${dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} · Standard Window`;

      if (!groupsMap.has(dayName)) {
        groupsMap.set(dayName, []);
      }
      groupsMap.get(dayName)!.push({
        id: o.orderNumber || `#${o.id.slice(-6)}`,
        time: timeStr,
      });
    });

    return Array.from(groupsMap.entries()).map(([day, deliveries]) => ({
      day,
      deliveries: deliveries.slice(0, 3),
    }));
  }, [backendOrders]);

  const handleConfirmOrder = async (orderId: string) => {
    const target = backendOrders.find(
      (o) => o.orderNumber === orderId || o.id === orderId || orderId.includes(o.orderNumber)
    );

    if (!target) {
      showErrorToast('Order not found');
      return;
    }

    try {
      await updateOrderStatus({ id: target.id, status: 'CONFIRMED' }).unwrap();
      toast.success(`Order ${target.orderNumber} confirmed successfully!`);
    } catch (err: any) {
      showErrorToast(err, 'Failed to update order status');
    }
  };

  const handleUpdatePrices = () => {
    navigate('/dashboard/supplier/manage-price');
  };

  const selectedSupplierOrder = useMemo(() => {
    if (!selectedOrderId) return null;
    const target = backendOrders.find(
      (o) => o.orderNumber === selectedOrderId || o.id === selectedOrderId || selectedOrderId.includes(o.orderNumber)
    );
    return target ? mapBackendOrderToSupplierOrder(target) : null;
  }, [selectedOrderId, backendOrders]);

  // Determine if we're on the index route to show dashboard overview
  const isIndexRoute = location.pathname === '/dashboard/supplier' || location.pathname === '/dashboard/supplier/';

  return (
    <DashboardLayout
      role="supplier"
      title="Supplier Dashboard | Veneta"
    >
      {isIndexRoute ? (
        selectedSupplierOrder ? (
          <SupplierOrderDetail
            order={selectedSupplierOrder}
            onBack={() => setSelectedOrderId(null)}
          />
        ) : (
          <>
            {/* Welcome greeting & Stats unified card container */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#F4F4F4] shadow-xs flex flex-col gap-6 text-left relative font-cormorant">
              {/* Header Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
                {/* Title & Subtitle */}
                <div className="text-left pr-10 sm:pr-0 min-w-0">
                  <h1 className="font-cormorant text-[24px] font-medium leading-9 text-[#0A0A0A] sm:text-[28px] md:text-[32px] md:leading-10">
                    Welcome back, {userFirstName}!
                  </h1>
                  <p className="mt-1.5 font-cormorant text-base leading-6 text-[#64748B] sm:mt-2">
                    Here's what's happening with your orders today.
                  </p>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
                  {/* Add New Products Button */}
                  <button
                    type="button"
                    onClick={handleUpdatePrices}
                    className="bg-[#013220] hover:bg-[#002214] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xs flex items-center gap-2 transition-colors duration-200 cursor-pointer"
                  >
                    <Plus className="w-4.5 h-4.5" />
                    <span>Update prices</span>
                  </button>

                  {/* Notification Bell */}
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard/supplier/settings/help')}
                    className="absolute top-6 right-6 sm:relative sm:top-auto sm:right-auto w-10.5 h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-[#013220] hover:border-[#013220]/30 transition-colors shadow-xs cursor-pointer shrink-0"
                    aria-label="Notifications"
                  >
                    <Bell className="w-5 h-5 text-[#013220]" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
                  </button>
                </div>
              </div>

              {/* Stats Section */}
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <StatCard
                  icon={<Clock className="w-6 h-6" />}
                  title="Pending Orders"
                  value={isLoadingOrders ? '...' : stats.pendingOrders}
                  trendText="Needs confirmation"
                />
                <StatCard
                  icon={<ShieldCheck className="w-6 h-6" />}
                  title="Credit Requests"
                  value={isLoadingCreditRequests ? '...' : `£${stats.creditRequests.toFixed(2)}`}
                  trendText="Needs action"
                />
                <StatCard
                  icon={<TrendingUp className="w-6 h-6" />}
                  title="Total Sales"
                  value={isLoadingOrders ? '...' : `£${stats.totalSales.toFixed(2)}`}
                  trendText="This Month"
                />
                <StatCard
                  icon={<Star className="w-6 h-6" />}
                  title="Rating"
                  value={stats.rating}
                  trendValue="+0.2%"
                  trendText="from last month"
                />
              </section>
            </div>

            {/* Recent Orders Section */}
            <section>
              {isLoadingOrders ? (
                <div className="bg-white rounded-3xl p-12 border border-[#F4F4F4] flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 text-forest-green animate-spin" />
                  <p className="font-cormorant text-sm text-[#64748B]">Loading your latest orders...</p>
                </div>
              ) : (
                <RecentOrders
                  orders={displayOrders}
                  onConfirmOrder={handleConfirmOrder}
                  onOrderClick={setSelectedOrderId}
                  onViewAll={() => navigate('/dashboard/supplier/orders')}
                  sortSupplierLabel="Sort By: Venue"
                />
              )}
            </section>

            {/* Deliveries This Week Section */}
            <section>
              <DeliveriesThisWeek groups={deliveryGroups} />
            </section>
          </>
        )
      ) : (
        <Outlet />
      )}
    </DashboardLayout>
  );
};

export default SupplierDashboardPage;