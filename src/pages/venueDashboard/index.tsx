import { useState, useMemo } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { DashboardHero } from '../../components/venueDashboard/DashboardHero';
import { RecentOrders } from '../../components/venueDashboard/RecentOrders';
import type { Order } from '../../components/venueDashboard/OrderRow';
import { Clock, TrendingUp, Package, ShoppingCart, Plus, Loader2 } from 'lucide-react';
import { OrderDetailView } from '../../components/venueDashboard/OrderDetailView';
import { OrderTemplatesProvider } from '../../context/OrderTemplatesContext';
import { useAppSelector } from '../../redux/hook';
import { useGetVenueOrdersQuery, useConfirmVenueOrderMutation } from '../../redux/features/order/orderApi';
import { useGetCreditRequestsQuery } from '../../redux/features/credit/creditApi';
import { toast } from 'sonner';
import { showErrorToast } from '../../utils/toastError';

export const VenueDashboardPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Current logged in user
  const user = useAppSelector((state) => state.auth.user);
  const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

  // Live Venue Orders from Backend
  const { data: ordersResponse, isLoading: isLoadingOrders } = useGetVenueOrdersQuery({ limit: 50 });
  const [confirmVenueOrder] = useConfirmVenueOrderMutation();

  // Live Credit Requests for pending credits stat
  const { data: creditRequestsData } = useGetCreditRequestsQuery({ limit: 100 });

  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const backendOrders = ordersResponse?.data || [];

  // Map backend orders to frontend Order interface
  const displayOrders: Order[] = useMemo(() => {
    return backendOrders.map((o) => {
      const created = new Date(o.createdAt);
      const formattedDate = created.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });

      let status: Order['status'] = 'pending';
      if (o.status === 'DELIVERED') {
        status = 'confirmed';
      } else if (o.status === 'CONFIRMED') {
        status = 'confirm';
      } else if (o.status === 'PENDING') {
        status = 'pending';
      }

      const supplierName =
        o.supplier?.company?.tradingName ||
        o.supplier?.company?.companyName ||
        o.supplier?.fullName ||
        'Supplier';

      const rawItems = Array.isArray(o.items) ? o.items : [];
      const itemisedItems = rawItems.map((it: any) => ({
        name: it.name || it.product?.name || it.productName || 'Produce Item',
        qty: Number(it.quantity || 1),
        unitPrice: Number(it.unitPrice || 0),
        total: Number(it.totalPrice || Number(it.unitPrice || 0) * Number(it.quantity || 1)),
        unit: it.quantityDescription || it.product?.unit || it.unit || 'Kg',
      }));

      return {
        id: o.orderNumber || o.id,
        orderNumber: o.orderNumber || o.id,
        date: formattedDate,
        itemsCount: rawItems.length || 0,
        supplierName,
        price: Number(o.total || 0),
        status,
        raw: o,
        items: itemisedItems,
      };
    });
  }, [backendOrders]);

  // Compute live dynamic stats
  const stats = useMemo(() => {
    const activeCount = backendOrders.filter(
      (o) => o.status === 'PENDING' || o.status === 'CONFIRMED'
    ).length;

    const totalSpentSum = backendOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

    const liveCreditRequests = creditRequestsData?.data || [];
    const pendingCreditsTotal = liveCreditRequests.reduce(
      (sum, cr) => sum + (Number(cr.amount) || 0),
      0
    );

    return {
      activeOrders: activeCount,
      monthlySpent: totalSpentSum,
      pendingCredits: pendingCreditsTotal,
      totalOrders: backendOrders.length,
    };
  }, [backendOrders, creditRequestsData]);

  const handleConfirmOrder = async (orderId: string) => {
    const target = backendOrders.find(
      (o) => o.orderNumber === orderId || o.id === orderId || orderId.includes(o.orderNumber)
    );

    if (!target) {
      showErrorToast('Order not found');
      return;
    }

    try {
      await confirmVenueOrder(target.id).unwrap();
      toast.success(`Order ${target.orderNumber} confirmed successfully!`);
      setSelectedOrderId(null);
    } catch (err: any) {
      showErrorToast(err, 'Failed to confirm order');
    }
  };

  const handleCreateOrder = () => {
    navigate('/dashboard/venue/create-order');
  };

  const selectedOrder = displayOrders.find((o) => o.id === selectedOrderId);

  // Determine if we're on the index route to show dashboard overview
  const isIndexRoute =
    location.pathname === '/dashboard/venue' ||
    location.pathname === '/dashboard/venue/' ||
    location.pathname === '/dashboard/venue/overview' ||
    location.pathname === '/dashboard/venue/overview/';

  return (
    <OrderTemplatesProvider>
      <DashboardLayout role="venue" title="Venue Dashboard | Veneta">
        {isIndexRoute ? (
          selectedOrder ? (
            <OrderDetailView
              order={selectedOrder}
              onBack={() => setSelectedOrderId(null)}
              onConfirm={handleConfirmOrder}
            />
          ) : (
            <>
              {/* Welcome + Stats section */}
              <DashboardHero
                title={`Welcome back, ${userFirstName}!`}
                subtitle="Here's what's happening with your orders today."
                actionButton={{
                  label: 'Create New Order',
                  icon: <Plus className="w-4.5 h-4.5" />,
                  onClick: handleCreateOrder,
                }}
                stats={[
                  {
                    icon: <Clock className="w-6 h-6" />,
                    title: 'Active Orders',
                    value: isLoadingOrders ? '...' : stats.activeOrders,
                    trendValue: '+4%',
                    trendText: 'from last month',
                  },
                  {
                    icon: <TrendingUp className="w-6 h-6" />,
                    title: 'Monthly spent',
                    value: isLoadingOrders ? '...' : `£${stats.monthlySpent.toFixed(2)}`,
                    trendText: 'from last month',
                  },
                  {
                    icon: <Package className="w-6 h-6" />,
                    title: 'Pending Credits',
                    value: `£${stats.pendingCredits.toFixed(2)}`,
                    trendText: 'under review',
                  },
                  {
                    icon: <ShoppingCart className="w-6 h-6" />,
                    title: 'Total Orders',
                    value: isLoadingOrders ? '...' : stats.totalOrders,
                    trendValue: '+12%',
                    trendText: 'from last month',
                  },
                ]}
              />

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
                    onConfirmOrder={setSelectedOrderId}
                    onOrderClick={setSelectedOrderId}
                    onViewAll={() => navigate('/dashboard/venue/orders')}
                  />
                )}
              </section>
            </>
          )
        ) : (
          <Outlet />
        )}
      </DashboardLayout>
    </OrderTemplatesProvider>
  );
};

export default VenueDashboardPage;