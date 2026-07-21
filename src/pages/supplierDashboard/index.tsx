import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Clock, TrendingUp, Star, ShieldCheck, Bell, Plus } from 'lucide-react';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { StatCard } from '../../components/venueDashboard/StatCard';
import { RecentOrders } from '../../components/venueDashboard/RecentOrders';
import { DeliveriesThisWeek } from '../../components/supplierDashboard/DeliveriesThisWeek';
import type { Order } from '../../components/venueDashboard/OrderRow';
import { motion } from 'framer-motion';
import { OrderDetailView } from '../../components/venueDashboard/OrderDetailView';

const initialOrders: Order[] = [
  { id: '#72648252', date: '15 Feb, 2025', itemsCount: 12, supplierName: 'David Johnson', price: 220.00, status: 'awaiting_confirmation' },
  { id: '#72648252-2', date: '15 Feb, 2025', itemsCount: 12, supplierName: 'David Johnson', price: 220.00, status: 'awaiting_confirmation' },
  { id: '#72648253', date: '16 Feb, 2025', itemsCount: 8, supplierName: 'Emily Clark', price: 15.90, status: 'cancelled' },
  { id: '#72648254', date: '15 Feb, 2025', itemsCount: 10, supplierName: 'Michael Smith', price: 45.00, status: 'delivery_done' },
  { id: '#72648255', date: '16 Feb, 2025', itemsCount: 10, supplierName: 'Sarah Brown', price: 75.00, status: 'delivery_done' }
];

// Map from URL path to sidebar tab id for active highlighting
const pathToTab: Record<string, string> = {
  '/dashboard/supplier': 'dashboard',
  '/dashboard/supplier/manage-price': 'manage-prices',
  '/dashboard/supplier/orders': 'orders',
  '/dashboard/supplier/reviews': 'reviews',
  '/dashboard/supplier/invoices': 'invoices',
  '/dashboard/supplier/credit-requests': 'credits',
  '/dashboard/supplier/settings': 'settings',
};

export const SupplierDashboardPage: React.FC = () => {
  const location = useLocation();
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // Derive activeTab from current path for sidebar highlighting
  const activeTab = pathToTab[location.pathname] || 'dashboard';

  // Dashboard stats state
  const [stats, setStats] = useState({
    pendingOrders: 18,
    creditRequests: 210,
    totalSales: 65,
    rating: 2.34
  });

  const handleConfirmOrder = (orderId: string) => {
    const targetOrder = orders.find(o => o.id === orderId || o.id.replace(/-2$/, '') === orderId);
    if (!targetOrder) return;

    // Update status to delivery_done
    setOrders(prevOrders =>
      prevOrders.map(order =>
        (order.id === orderId || order.id.replace(/-2$/, '') === orderId)
          ? { ...order, status: 'delivery_done' }
          : order
      )
    );

    // Update stats
    setStats(prevStats => ({
      ...prevStats,
      pendingOrders: Math.max(prevStats.pendingOrders - 1, 0),
      totalSales: prevStats.totalSales + targetOrder.price
    }));
  };

  const handleAddProduct = () => {
    // Add a new mock awaiting confirmation order for interactivity
    const newId = `#72648${Math.floor(100 + Math.random() * 900)}`;
    const newOrder: Order = {
      id: newId,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      itemsCount: Math.floor(5 + Math.random() * 25),
      supplierName: ['David Johnson', 'Emily Clark', 'Michael Smith', 'Sarah Brown'][Math.floor(Math.random() * 4)],
      price: Math.floor(20 + Math.random() * 200),
      status: 'awaiting_confirmation',
    };

    setOrders(prev => [newOrder, ...prev]);
    setStats(prev => ({
      ...prev,
      pendingOrders: prev.pendingOrders + 1,
    }));
  };

  // Suffix strip helper for duplicate display IDs
  const displayOrders = orders.map(o => ({
    ...o,
    id: o.id.replace(/-2$/, ''),
  }));

  const selectedOrder = displayOrders.find(o => o.id === selectedOrderId);

  // Determine if we're on the index route to show dashboard overview
  const isIndexRoute = location.pathname === '/dashboard/supplier';

  return (
    <DashboardLayout
      role="supplier"
      title="Supplier Dashboard | Veneta"
      activeTab={activeTab}
      setActiveTab={() => { }} // Sidebar handles navigation directly for supplier
    >
      {isIndexRoute ? (
        selectedOrder ? (
          <OrderDetailView
            order={selectedOrder}
            onBack={() => setSelectedOrderId(null)}
            onConfirm={handleConfirmOrder}
          />
        ) : (
          <>
            {/* Welcome greeting & Stats unified card container */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col gap-6 text-left">
              {/* Header Row */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="text-left">
                  <h1 className="text-[24px] font-medium leading-9 text-[#0A0A0A] font-cormorant sm:text-[28px] md:text-[32px] md:leading-10">
                    Welcome back, Sarah!
                  </h1>
                  <p className="text-[#64748B] text-[16px] font-normal leading-6 font-cormorant mt-1.5 sm:mt-2">
                    Here's what's happening with your orders today.
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end md:self-auto">
                  {/* Add New Products Button */}
                  <motion.button
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 600, damping: 15 }}
                    onClick={handleAddProduct}
                    className="bg-forest-green hover:bg-forest-green-hover text-white text-sm font-semibold px-4 py-2.5 rounded-md shadow-sm flex items-center gap-2 transition cursor-pointer"
                  >
                    <Plus className="w-4.5 h-4.5" />
                    <span>Add New Products</span>
                  </motion.button>

                  {/* Notification Bell */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 600, damping: 15 }}
                    className="relative w-10.5 h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-neutral-dark hover:border-gray-300 transition shadow-sm cursor-pointer"
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
                  </motion.button>
                </div>
              </div>

              {/* Stats Section */}
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  icon={<Clock className="w-6 h-6" />}
                  title="Pending Orders"
                  value={stats.pendingOrders}
                  trendText="Needs confirmation"
                />
                <StatCard
                  icon={<ShieldCheck className="w-6 h-6" />}
                  title="Credit Requests"
                  value={`£${stats.creditRequests}`}
                  trendText="Needs action"
                />
                <StatCard
                  icon={<TrendingUp className="w-6 h-6" />}
                  title="Total Sales"
                  value={`£${stats.totalSales}`}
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
              <RecentOrders
                orders={displayOrders}
                onConfirmOrder={handleConfirmOrder}
                onOrderClick={setSelectedOrderId}
              />
            </section>

            {/* Deliveries This Week Section */}
            <section>
              <DeliveriesThisWeek />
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
